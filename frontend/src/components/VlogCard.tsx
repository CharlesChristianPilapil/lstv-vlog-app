import { Link, useNavigate } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardDescription, CardTitle } from "./ui/card";
import no_img from "@/assets/no-thumbnail.svg";
import no_avatar from "@/assets/no-avatar.jpg";
import type { IVlog } from "@/utils/types/vlog.type";

const VlogCard = (props: IVlog) => {
    const navigate = useNavigate();
    const { author } = props;

    return (
        <Link to={`/vlog/${props.id}`}>
            <Card className="bg-transparent px-4">
                <div className="flex gap-2 items-center">
                    <Avatar>
                        <AvatarImage src={author.avatar || no_avatar} />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            navigate(`/profile/${author.id}`);
                        }}
                        className="text-sm hover:underline"
                    >
                        {author.username}
                    </button>
                </div>
                <div className="flex gap-4">
                    <div className="space-y-4 flex-1 min-w-1/2">
                        <CardTitle className="md:text-2xl font-header">
                            {props.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2">
                            {props.description}
                        </CardDescription>
                    </div>
                    <img
                        src={props.thumbnail || no_img}
                        alt="Vlog thumbnail"
                        className="min-w-0 sm:max-w-[180px] rounded-sm aspect-video object-cover shadow"
                    />
                </div>
                <p className="text-slate-400">
                    {new Date(props.createdAt).toLocaleString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                    })}
                </p>
            </Card>
        </Link>
    );
};
export default VlogCard;
