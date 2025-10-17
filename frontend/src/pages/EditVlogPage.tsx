import useAuth from "@/hooks/useAuth";
import {
    useEditVlogMutation,
    useVlogDetailsQuery,
    vlogSchema,
    type vlogFormData,
} from "@/services/VlogService";
import type { IVlog } from "@/utils/types/vlog.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, Navigate, useNavigate, useParams } from "react-router";

// Components
import VlogForm from "@/components/Forms/Vlog/VlogForm";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";

interface IEditForm extends Omit<IVlog, "author" | "createdAt" | "updatedAt"> {
    id: number;
}

const EditForm = (props: IEditForm) => {
    const navigate = useNavigate();
    const [editMutation, { isLoading }] = useEditVlogMutation();

    const form = useForm<vlogFormData>({
        resolver: zodResolver(vlogSchema),
        mode: "onSubmit",
        reValidateMode: "onSubmit",
        defaultValues: {
            title: props.title,
            description: props.description,
            thumbnail: props.thumbnail,
            content: props.content,
        },
    });

    const onSubmit = async (data: vlogFormData) => {
        const toastId = toast.loading("Updating vlog...");
        try {
            const res = await editMutation({ id: props.id, ...data }).unwrap();

            toast.success("Vlog updated successfully.", { id: toastId });
            navigate(`/vlog/${res.data.id}`);
        } catch (error) {
            toast.error("Failed to update vlog.", { id: toastId });
            console.error(error);
        }
    };

    return <VlogForm form={form} onSubmit={onSubmit} isLoading={isLoading} />;
};

const EditVlogPage = () => {
    const { id } = useParams();

    const { userInfo } = useAuth();

    const { data: vlogDetails, isLoading } = useVlogDetailsQuery({
        id: Number(id),
    });

    if (!vlogDetails) return null;

    if (vlogDetails?.data.author.id !== userInfo?.id) {
        return <Navigate to="/404" />;
    }

    const {
        title,
        id: vlogId,
        description,
        thumbnail,
        content,
    } = vlogDetails.data;

    const data = {
        title,
        id: vlogId,
        description,
        thumbnail,
        content,
    };

    return (
        <div className="container-lg py-10 md:py-20">
            <Link
                to={`/vlog/${id}`}
                className="hover:underline mb-10 block w-fit"
            >
                Go back
            </Link>
            {isLoading && <Spinner />}
            <h1 className="text-header">Update your Vlog</h1>
            <Separator className="my-10" />
            <EditForm {...data} />
        </div>
    );
};

export default EditVlogPage;
