import RichTextEditor from "@/components/RichTextEditor";
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import ImageUploader from "@/components/ImageUploader";
import { useEditVlogMutation } from "@/services/VlogService";
import { useNavigate } from "react-router";
import type { IVlog } from "@/utils/types/vlog.type";
import no_thumbnail from "@/assets/no-thumbnail.svg";
import { useState } from "react";
import toast from "react-hot-toast";
import TextAreaField from "@/components/TextAreaField";

const vlogSchema = z.object({
    id: z.number(),
    title: z
        .string()
        .nonempty("Title is required.")
        .max(250, "Username cannot exceed 250 characters."),
    description: z
        .string()
        .nonempty("Description is required.")
        .max(1000, "Description cannot exceed 1000 characters."),
    thumbnail: z.string().nullable(),
    content: z
        .string()
        .nonempty("Content is required.")
        .refine(
            (val) => {
                const stripped = val.replace(/<[^>]*>/g, "").trim();
                return stripped.length > 0;
            },
            {
                message: "Content cannot be empty.",
            }
        ),
});

interface IEditForm extends Omit<IVlog, "author" | "createdAt" | "updatedAt"> {
    id: number;
}

const EditVlogForm = (data: IEditForm) => {
    const [thumb, setThumb] = useState(data.thumbnail || "");
    const [editMutation, { isLoading }] = useEditVlogMutation();
    const navigate = useNavigate();

    const form = useForm<z.infer<typeof vlogSchema>>({
        resolver: zodResolver(vlogSchema),
        mode: "onSubmit",
        reValidateMode: "onSubmit",
        defaultValues: {
            id: data.id,
            title: data.title,
            description: data.description,
            thumbnail: data.thumbnail || "",
            content: data.content,
        },
    });

    const onSubmit = async (data: z.infer<typeof vlogSchema>) => {
        try {
            toast.success("Vlog updated.");
            await editMutation(data).unwrap();
            navigate(`/vlog/${data.id}`);
        } catch (error) {
            toast.error("Failed to update Vlog.");
            console.error(error);
        }
    };

    const onThumbnailChange = (e: string) => {
        setThumb(e);
        form.setValue("thumbnail", e, { shouldDirty: true });
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <InputField
                    name="title"
                    label="Title"
                    placeholder="Title"
                    type="text"
                />
                <TextAreaField
                    label="Description"
                    placeholder="Write a description"
                    {...form.register("description")}
                    error={form.formState.errors.description?.message}
                />
                <div className="space-y-2">
                    <img
                        src={thumb || no_thumbnail}
                        alt="vlog thumbnail"
                        className="aspect-video w-full object-cover shadow rounded-md"
                    />
                    <ImageUploader
                        placeholder="Upload thumbnail"
                        value={form.getValues("thumbnail") || ""}
                        onReset={() => onThumbnailChange(data.thumbnail || "")}
                        onChange={(e) => onThumbnailChange(e)}
                        onDelete={() => onThumbnailChange("")}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                        <FormItem>
                            <RichTextEditor
                                content={field.value}
                                onChange={(val) =>
                                    form.setValue("content", val, {
                                        shouldDirty: true,
                                    })
                                }
                            />
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="flex justify-end gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isLoading}
                        onClick={() => navigate(`/vlog/${data.id}`)}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        disabled={isLoading || !form.formState.isDirty}
                    >
                        Update Post
                    </Button>
                </div>
            </form>
        </Form>
    );
};

export default EditVlogForm;
