import { usePostCommentMutation } from "@/services/CommentService";
import { type Comment } from "@/services/CommentService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router";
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
import { Form } from "../ui/form";
import toast from "react-hot-toast";
import TextAreaField from "../TextAreaField";

const formSchema = z.object({
    content: z
        .string()
        .nonempty("Comment is required")
        .max(1000, "Cannot exceed 1000 characterd")
        .refine((val) => !/^\s*$/.test(val), {
            message: "Content cannot contain only line breaks.",
        }),
    parentId: z.number().nullable(),
});

const PostReply = (comment: Comment) => {
    const { id: vlogId } = useParams();

    const [dialog, setDialog] = useState<boolean>(false);

    const [postMutation, { isLoading }] = usePostCommentMutation();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            content: "",
            parentId: comment.id,
        },
    });

    const onPost = async (data: z.infer<typeof formSchema>) => {
        try {
            const payload = {
                ...data,
                vlogId: Number(vlogId),
            };
            await postMutation(payload).unwrap();
            toast.success("Reply posted");
            setDialog(false);
        } catch (error) {
            console.error(error);
            toast.error("Failed to post reply");
        }
    };

    return (
        <Dialog
            open={dialog}
            onOpenChange={(e) => {
                if (isLoading) return;
                form.reset();
                setDialog(e);
            }}
        >
            <DialogTrigger asChild>
                <Button size="sm" className="ml-10 mt-1">
                    Reply
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>
                        Reply to {comment.author.username}
                    </DialogTitle>
                    <DialogDescription>
                        Write your reply below.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onPost)}
                        className="space-y-5"
                    >
                        <TextAreaField
                            label="Reply"
                            placeholder="Write a reply"
                            {...form.register("content")}
                            error={form.formState.errors.content?.message}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" variant="outline">
                                    Cancel
                                </Button>
                            </DialogClose>
                            <Button
                                type="submit"
                                disabled={!form.formState.isDirty}
                            >
                                Post
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};

export default PostReply;
