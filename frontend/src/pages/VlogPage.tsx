import {
    useDeleteVlogMutation,
    useVlogDetailsQuery,
} from "@/services/VlogService";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import no_thumbnail from "@/assets/no-thumbnail.svg";
import no_avatar from "@/assets/no-avatar.jpg";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/utils/formatDate";
import DOMPurify from "dompurify";
import { SquarePen, Trash } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    DialogClose,
    DialogDescription,
    DialogTitle,
} from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import CommentSection from "@/components/Comment/CommentSection";
import useAuth from "@/hooks/useAuth";

const VlogPage = () => {
    const { userInfo } = useAuth();

    const { id } = useParams();
    const navigate = useNavigate();

    const { data: result, error } = useVlogDetailsQuery({
        id: Number(id),
    });

    const [deleteMutation] = useDeleteVlogMutation();

    const data = result?.data;

    const clean = DOMPurify.sanitize(data?.content || "", {
        ADD_TAGS: ["iframe"],
        ADD_ATTR: [
            "allow",
            "allowfullscreen",
            "frameborder",
            "scrolling",
            "src",
            "width",
            "height",
        ],
    });

    if (error) return <Navigate to="/404" />;

    const deleteVlog = async () => {
        const toastId = toast.loading("Deleting vlog");
        try {
            await deleteMutation({ id: Number(id) }).unwrap();
            navigate(`/profile/${userInfo?.id}`);
            toast.success("Vlog deleted", { id: toastId });
        } catch (error) {
            toast.error("Failed to delete vlog", { id: toastId });
            console.error(error);
        }
    };

    return (
        <main className="container-lg mb-10 md:mb-20">
            <div>
                <div className="space-y-4 mt-10 md:mt-20">
                    <Link
                        to={"/home"}
                        className="hover:underline block mb-10 w-fit"
                    >
                        Go back
                    </Link>
                    {userInfo?.id === data?.author.id && (
                        <div className="flex gap-4 justify-end">
                            <Button
                                asChild
                                size={"icon-sm"}
                                variant={"default"}
                            >
                                <Link to={`/vlog/${data?.id}/edit`}>
                                    <SquarePen />
                                </Link>
                            </Button>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button
                                        size="icon-sm"
                                        variant={"destructive"}
                                    >
                                        <Trash />
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogTitle> Remove Vlog </DialogTitle>
                                    <DialogDescription>
                                        Are you sure you want to delete this
                                        Vlog?
                                    </DialogDescription>
                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button variant="outline">
                                                Close
                                            </Button>
                                        </DialogClose>
                                        <DialogClose asChild>
                                            <Button
                                                variant="destructive"
                                                onClick={() => deleteVlog()}
                                            >
                                                Confirm
                                            </Button>
                                        </DialogClose>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                    )}
                    <h1 className="text-header whitespace-break-spaces">
                        {data?.title}
                    </h1>
                    <div className="flex gap-2 items-center">
                        <Avatar>
                            <AvatarImage
                                src={data?.author.avatar || no_avatar}
                            />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <Link
                            to={`/profile/${data?.author.id}`}
                            className="text-sm hover:underline"
                        >
                            {data?.author.username}
                        </Link>
                    </div>
                    <p className="text-sm">{formatDate(data?.createdAt)}</p>
                    <img
                        src={data?.thumbnail || no_thumbnail}
                        alt="vlog thumbnail"
                        className="thumbnail-img"
                    />
                    <p className="whitespace-pre-line"> {data?.description} </p>
                </div>
                <Separator className="my-10" />
                <div className="prose max-w-full">
                    <div
                        className="rich-content whitespace-pre-line"
                        dangerouslySetInnerHTML={{ __html: clean }}
                    />
                </div>
                <Separator className="my-10" />
                <CommentSection />
            </div>
        </main>
    );
};
export default VlogPage;
