import {
    useGetCommentsQuery,
    usePostCommentMutation,
} from "@/services/CommentService";
import { useParams } from "react-router";
import CommentItem from "./CommentItem";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

const formSchema = z.object({
    content: z
        .string()
        .nonempty("Content is required.")
        .max(1000, "Cannot exceed 1000 characters."),
    vlogId: z.number(),
    parentId: z.number().nullable(),
});

const CommentSection = () => {
    const { id: vlogId } = useParams();

    const {
        data: comments,
        isLoading,
        error,
    } = useGetCommentsQuery(Number(vlogId));

    const [postMutation] = usePostCommentMutation();

    const postComment = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            vlogId: Number(vlogId),
            content: "",
            parentId: null,
        },
    });

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        try {
            await postMutation(data).unwrap();
            toast.success("Comment posted.");
            postComment.reset();
        } catch (error) {
            console.error(error);
            toast.error("Failed to post comment");
        }
    };

    if (isLoading) return <p>Loading comments...</p>;
    if (error) return <p>Failed to load comments</p>;

    return (
        <div className="overflow-x-auto">
            <form
                onSubmit={postComment.handleSubmit(onSubmit)}
                className="space-y-4"
            >
                <div className="space-y-2">
                    <Label htmlFor="content">Post Comment</Label>
                    <Textarea
                        id="content"
                        {...postComment.register("content")}
                        placeholder="Post a comment"
                        className="min-h-24"
                    />
                </div>
                <div className="flex justify-end gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={!postComment.formState.isDirty}
                        onClick={() => postComment.reset()}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        disabled={!postComment.formState.isDirty}
                    >
                        Post
                    </Button>
                </div>
            </form>
            <Separator className="my-10" />
            <h3>Comments</h3>
            <Separator className="mt-2 mb-5" />
            {comments && comments?.results?.length < 1 && (
                <p> No comments yet. </p>
            )}
            <div className="flex flex-col gap-4">
                {comments?.results?.map((comment) => (
                    <CommentItem key={comment.id} comment={comment} />
                ))}
            </div>
        </div>
    );
};

export default CommentSection;
