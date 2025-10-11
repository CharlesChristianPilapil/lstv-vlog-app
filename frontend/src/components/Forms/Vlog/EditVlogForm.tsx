import RichTextEditor from "@/components/RichTextEditor";
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import ImageUploader from "@/components/ImageUploader";
import { usePostVlogMutation } from "@/services/VlogService";
import { useNavigate } from "react-router";
import type { IVlog } from "@/utils/types/vlog.type";
import no_thumbnail from "@/assets/no-thumbnail.svg";
import { useState } from "react";
import toast from "react-hot-toast";

const vlogSchema = z.object({
    title: z
        .string()
        .nonempty("Title is required.")
        .max(250, "Username cannot exceed 250 characters."),
    description: z
        .string()
        .nonempty("Description is required.")
        .max(1000, "Description cannot exceed 1000 characters."),
    thumbnail: z.string().nullable(),
    content: z.string().nonempty("Content is required."),
});

const EditVlogForm = (
    data: Omit<IVlog, "author" | "createdAt" | "updatedAt">
) => {
    const [thumb, setThumb] = useState(data.thumbnail || "");
    const [postMutation, { isLoading }] = usePostVlogMutation();
    const navigate = useNavigate();

    const form = useForm<z.infer<typeof vlogSchema>>({
        resolver: zodResolver(vlogSchema),
        defaultValues: {
            title: data.title,
            description: data.description,
            thumbnail: data.thumbnail || "",
            content: data.content,
        },
    });

    const onSubmit = async (data: z.infer<typeof vlogSchema>) => {
        try {
            toast.success("Vlog updated.");
            await postMutation(data).unwrap();
            navigate("/home");
        } catch (error) {
            toast.error("Failed to update Vlog.");
            console.error(error);
        }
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
                <InputField
                    name="description"
                    label="Description"
                    placeholder="Description"
                    type="text"
                />
                <div className="space-y-2">
                    <img
                        src={thumb || no_thumbnail}
                        alt="vlog thumbnail"
                        className="aspect-video w-full object-cover"
                    />
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <ImageUploader
                                hideMessage
                                onChange={(e) => {
                                    setThumb(e);
                                    form.setValue("thumbnail", e, {
                                        shouldDirty: true,
                                    });
                                }}
                            />
                        </div>
                        <Button
                            type="button"
                            onClick={() => {
                                setThumb("");
                                form.setValue("thumbnail", "", {
                                    shouldDirty: true,
                                });
                            }}
                        >
                            Remove
                        </Button>
                    </div>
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
                                        shouldValidate: true,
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
