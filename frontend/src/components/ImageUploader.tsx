import React, { useRef } from "react";

import { Button } from "./ui/button";
import toast from "react-hot-toast";
import { Delete, RotateCw, Upload } from "lucide-react";

interface Props {
    value?: string;
    label?: string;
    onChange: (e: string) => void;
    onReset?: () => void;
    onDelete?: () => void;
    hideMessage?: boolean;
    placeholder?: string;
    error?: string;
}

const ImageUploader = ({
    label,
    value,
    onChange,
    onReset,
    onDelete,
    placeholder,
    error,
}: Props) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME;
    const UPLOAD_PRESET = import.meta.env.VITE_UPLOAD_PRESET;

    const handleUploadClick = () => {
        inputRef.current?.click();
    };

    const handleReset = () => {
        if (inputRef.current) inputRef.current.value = "";
        onReset?.();
    };

    const handleDelete = () => {
        if (inputRef.current) inputRef.current.value = "";
        onDelete?.();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);

        const toastId = toast.loading("Uploading image to database");
        try {
            const res = await fetch(
                `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
                {
                    method: "POST",
                    body: formData,
                }
            );
            const data = await res.json();
            if (data.secure_url) {
                onChange(data.secure_url);
                toast.success("Image uploaded successfully", { id: toastId });
            } else {
                toast.error("Failed to upload image", { id: toastId });
            }
        } catch (error) {
            toast.error("Failed to upload image", { id: toastId });
            console.error("Upload failed:", error);
            alert("Failed to upload image.");
        }
    };

    return (
        <div className="space-y-2">
            {label && (
                <button
                    type="button"
                    onClick={handleUploadClick}
                    className="text-sm"
                >
                    {label}
                </button>
            )}
            <div className="flex gap-2">
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                />
                <Button
                    type="button"
                    onClick={handleUploadClick}
                    variant={"outline"}
                    className={`${
                        value ? "border-blue-500 text-blue-500" : ""
                    } flex justify-start w-full flex-1`}
                >
                    <Upload />
                    {placeholder || "Upload Image"}
                </Button>
                <Button type="button" size={"icon"} onClick={handleReset}>
                    <RotateCw />
                </Button>
                <Button
                    type="button"
                    size={"icon"}
                    onClick={handleDelete}
                    disabled={!value}
                >
                    <Delete />
                </Button>
            </div>
            {error && <p className="text-destructive text-sm">{error}</p>}
        </div>
    );
};

export default ImageUploader;
