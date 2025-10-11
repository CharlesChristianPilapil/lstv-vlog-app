import { PenSquare } from "lucide-react";
import { Button } from "../ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTrigger,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEditCommentMutation } from "@/services/CommentService";
import toast from "react-hot-toast";
import { useState } from "react";

const formSchema = z.object({
    id: z.number(),
    content: z
        .string()
        .nonempty("Content is required")
        .max(1000, "Cannot exceed 1000 characters"),
});

const EditComment = ({ content, id }: { content: string; id: number }) => {
    const [dialog, setDialog] = useState<boolean>(false);
    const [editMutation, { isLoading }] = useEditCommentMutation();

    const editForm = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            id: id,
            content: content,
        },
    });

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        try {
            await editMutation(data).unwrap();
            editForm.reset();
            setDialog(false);
            toast.success("Comment updated.");
        } catch (error) {
            console.error(error);
            toast.error("Failed to update comment.");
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
            <DialogContent>
                <DialogHeader>Edit comment</DialogHeader>
                <DialogDescription> {content} </DialogDescription>
                <form
                    onSubmit={editForm.handleSubmit(onSubmit)}
                    className="space-y-4"
                >
                    <div className="space-y-2">
                        <Label htmlFor="content">New Comment</Label>
                        <Textarea
                            id="content"
                            className="min-h-[120px]"
                            {...editForm.register("content")}
                        />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button type="submit">Update</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default EditComment;
