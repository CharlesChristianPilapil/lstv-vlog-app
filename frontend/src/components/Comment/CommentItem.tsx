import { type Comment } from "@/services/CommentService";
import { Link } from "react-router";
import PostReply from "./PostReply";
import RemoveComment from "./RemoveComment";
import EditComment from "./EditComment";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import no_avatar from "@/assets/no-avatar.jpg";

interface CommentProps {
    comment: Comment;
    level?: number;
}

const CommentItem = ({ comment, level = 0 }: CommentProps) => {
    const userInfo = useSelector((state: RootState) => state.auth.userInfo);

    const indent = 40;

    return (
        <div
            style={{ marginLeft: level ? indent : 0 }}
            className="border-l-2 border-slate-300 rounded-xl mt-5"
        >
            <div className="flex justify-between items-center gap-5">
                <div className="flex items-center gap-2">
                    <img
                        src={comment.author.avatar || no_avatar}
                        alt={comment.author.username}
                        className="w-8 h-8 rounded-full"
                    />
                    <Link
                        to={`/profile/${comment.author.id}`}
                        className="font-semibold"
                    >
                        {comment.author.username}
                    </Link>
                </div>
                {userInfo?.id === comment.author.id && (
                    <div className="flex items-center gap-4">
                        <EditComment
                            id={comment.id}
                            content={comment.content}
                        />
                        <RemoveComment
                            id={comment.id}
                            content={comment.content}
                        />
                    </div>
                )}
            </div>
            <p className="ml-10">{comment.content}</p>
            <PostReply {...comment} />
            {comment.replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} level={level + 1} />
            ))}
        </div>
    );
};

export default CommentItem;
