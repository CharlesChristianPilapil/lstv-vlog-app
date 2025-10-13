import { type Comment } from "@/services/CommentService";
import { Link } from "react-router";
import PostReply from "./PostReply";
import RemoveComment from "./RemoveComment";
import EditComment from "./EditComment";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import no_avatar from "@/assets/no-avatar.jpg";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

interface CommentProps {
    comment: Comment;
    level?: number;
}

const CommentItem = ({ comment, level = 0 }: CommentProps) => {
    const userInfo = useSelector((state: RootState) => state.auth.userInfo);

    const ref = useRef<HTMLParagraphElement>(null);
    const [lineCount, setLineCount] = useState(0);
    const [viewMore, setViewMore] = useState<boolean>(false);

    const indent = 40;

    useEffect(() => {
        if (ref.current) {
            const el = ref.current;
            const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
            const lines = Math.round(el.clientHeight / lineHeight);
            setLineCount(lines);
        }
    }, [comment.content]);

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
            <p
                ref={ref}
                className={clsx(
                    "ml-10 whitespace-pre-wrap",
                    !viewMore && lineCount > 5 && "line-clamp-4"
                )}
            >
                {comment.content}{" "}
            </p>
            {lineCount > 5 && (
                <button
                    className="ml-10 underline block mb-4 font-semibold text-sm mt-2"
                    onClick={() => setViewMore((prev) => !prev)}
                >
                    {viewMore ? "Collapse" : "View More"}
                </button>
            )}
            <PostReply {...comment} />
            {comment.replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} level={level + 1} />
            ))}
        </div>
    );
};

export default CommentItem;
