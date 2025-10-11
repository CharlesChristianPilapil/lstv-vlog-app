import { Button } from "../ui/button";
import { Trash } from "lucide-react";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger,
} from "../ui/dialog";
import { useDeleteCommentMutation } from "@/services/CommentService";
import { useState } from "react";
import toast from "react-hot-toast";

const RemoveComment = ({ id, content }: { id: number; content: string }) => {
    const [dialog, setDialog] = useState<boolean>(false);
    const [deleteMutation, { isLoading }] = useDeleteCommentMutation();

    const deleteComment = async () => {
        try {
            await deleteMutation({ id }).unwrap();
            toast.success("Comment deleted");
            setDialog(false);
        } catch (error) {
            toast.success("Failed to delete comment");
            console.error(error);
        }
    };

    return (
        <Dialog
            open={dialog}
            onOpenChange={(e) => {
                if (isLoading) return;
                setDialog(e);
            }}
        >
            <DialogTrigger asChild>
                <Button size="icon-sm" variant={"destructive"}>
                    <Trash />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>Delete Comment</DialogTitle>
                <DialogDescription>
                    Are you sure you want to this comment?
                </DialogDescription>
                <p>{content}</p>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button">Cancel</Button>
                    </DialogClose>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={deleteComment}
                    >
                        Confirm
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default RemoveComment;
