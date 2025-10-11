import React, { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface Props {
    label?: string;
    onChange: (e: string) => void;
    hideMessage?: boolean;
}

const ImageUploader = ({ label, onChange, hideMessage = false }: Props) => {
    const [uploading, setUploading] = useState(false);
    const [url, setUrl] = useState<string | null>(null);

    const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME;
    const UPLOAD_PRESET = import.meta.env.VITE_UPLOAD_PRESET;

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);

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
                setUrl(data.secure_url);
                onChange(data.secure_url);
            } else {
                alert("Upload failed. Check your preset and Cloudinary name.");
            }
        } catch (error) {
            console.error("Upload failed:", error);
            alert("Failed to upload image.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex flex-col gap-2">
            {label && <Label>{label}</Label>}
            <Input type="file" accept="image/*" onChange={handleFileChange} />
            {uploading && <p className="text-blue-600 text-sm">Uploading...</p>}
            {!hideMessage && url && (
                <p className="text-green-600 text-sm">
                    ✅ Uploaded!{" "}
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                    >
                        View image
                    </a>
                </p>
            )}
        </div>
    );
};

export default ImageUploader;
