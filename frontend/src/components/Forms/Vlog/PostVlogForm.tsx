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

const PostVlogForm = () => {
    const [postMutation, { isLoading }] = usePostVlogMutation();
    const navigate = useNavigate();

    const form = useForm<z.infer<typeof vlogSchema>>({
        resolver: zodResolver(vlogSchema),
        defaultValues: {
            title: "",
            description: "",
            thumbnail: "",
            content: "",
        },
    });

    const onSubmit = async (data: z.infer<typeof vlogSchema>) => {
        try {
            await postMutation(data).unwrap();
            toast.success("Vlog posted.");
            navigate("/home");
        } catch (error) {
            toast.error("Failed to post vlog.");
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
                <ImageUploader
                    label="Thumbnail"
                    onChange={(e) =>
                        form.setValue("thumbnail", e, { shouldDirty: true })
                    }
                />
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
                <div className="flex items-center justify-end gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isLoading}
                        onClick={() => navigate(`/home`)}
                    >
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isLoading}>
                        Add post
                    </Button>
                </div>
            </form>
        </Form>
    );
};
export default PostVlogForm;
