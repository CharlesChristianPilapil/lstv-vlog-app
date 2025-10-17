import type { vlogFormData } from "@/services/VlogService";
import type { UseFormReturn } from "react-hook-form";
import no_thumb from "@/assets/no-thumbnail.svg";

// Components
import TextAreaField from "@/components/TextAreaField";
import InputField from "@/components/InputField";
import ImageUploader from "@/components/ImageUploader";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import RichTextEditor from "@/components/RichTextEditor";
import { useState } from "react";

interface IVlogForm {
    form: UseFormReturn<vlogFormData>;
    onSubmit: (data: vlogFormData) => void;
    isLoading?: boolean;
}

const VlogForm = ({ form, onSubmit, isLoading }: IVlogForm) => {
    const [defaultValues] = useState(() => form.getValues());

    const onThumbnailChange = (e: string) => {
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
                        src={form.getValues("thumbnail") || no_thumb}
                        alt="vlog post thumbnail"
                        className="thumbnail-img"
                    />
                    <ImageUploader
                        placeholder="Upload thumbnail"
                        value={form.getValues("thumbnail") || ""}
                        onChange={(e) => onThumbnailChange(e)}
                        onReset={() =>
                            onThumbnailChange(defaultValues.thumbnail || "")
                        }
                        onDelete={() => onThumbnailChange("")}
                    />
                </div>
                <RichTextEditor
                    content={form.getValues("content")}
                    error={form.formState.errors.content?.message}
                    onChange={(val) =>
                        form.setValue("content", val, {
                            shouldDirty: true,
                        })
                    }
                />
                <div className="flex items-center justify-end gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isLoading}
                        onClick={() => {
                            form.reset(defaultValues);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        disabled={isLoading || !form.formState.isDirty}
                    >
                        Add post
                    </Button>
                </div>
            </form>
        </Form>
    );
};

export default VlogForm;
