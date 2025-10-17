import { PenSquare } from "lucide-react";
import { Button } from "../ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "../ui/dialog";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEditCommentMutation } from "@/services/CommentService";
import toast from "react-hot-toast";
import { useState } from "react";
import TextAreaField from "../TextAreaField";

const formSchema = z.object({
    id: z.number(),
    content: z
        .string()
        .nonempty("Content is required")
        .max(1000, "Cannot exceed 1000 characters")
        .refine((val) => !/^\s*$/.test(val), {
            message: "Content cannot contain only line breaks.",
        }),
});

const EditComment = ({ content, id }: { content: string; id: number }) => {
    const [dialog, setDialog] = useState<boolean>(false);
    const [editMutation, { isLoading }] = useEditCommentMutation();

    const editForm = useForm({
        resolver: zodResolver(formSchema),
        mode: "onSubmit",
        reValidateMode: "onSubmit",
        defaultValues: {
            id: id,
            content: content,
        },
    });

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        const toastId = toast.loading("Saving your changes...");
        try {
            const res = await editMutation(data).unwrap();
            setDialog(false);
            editForm.reset({ id, content: res.data.content });
            toast.success("comment updated successfully.", { id: toastId });
        } catch (error) {
            console.error(error);
            toast.error("Failed to update comment.", { id: toastId });
        }
    };

    return (
        <Dialog
            open={dialog}
            onOpenChange={(e) => {
                if (isLoading) return;
                editForm.reset();
                setDialog(e);
            }}
        >
            <DialogTrigger asChild>
                <Button size="icon-sm" variant={"secondary"}>
                    <PenSquare />
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit comment</DialogTitle>
                    <DialogDescription className="whitespace-pre-wrap line-clamp-5">
                        {content}
                    </DialogDescription>
                </DialogHeader>
                <form
                    onSubmit={editForm.handleSubmit(onSubmit)}
                    className="space-y-4"
                >
                    <TextAreaField
                        label="New comment"
                        {...editForm.register("content")}
                        error={editForm.formState.errors.content?.message}
                    />
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button
                            type="submit"
                            disabled={!editForm.formState.isDirty}
                        >
                            Update
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default EditComment;
