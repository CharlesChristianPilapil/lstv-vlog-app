import VlogForm from "@/components/Forms/Vlog/VlogForm";
import { Separator } from "@/components/ui/separator";
import {
    usePostVlogMutation,
    vlogSchema,
    type vlogFormData,
} from "@/services/VlogService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

const WritePage = () => {
    const navigate = useNavigate();

    const [postMutation, { isLoading }] = usePostVlogMutation();

    const form = useForm<vlogFormData>({
        resolver: zodResolver(vlogSchema),
        mode: "onSubmit",
        reValidateMode: "onSubmit",
        defaultValues: {
            title: "",
            description: "",
            thumbnail: "",
            content: "",
        },
    });

    const onSubmit = async (data: vlogFormData) => {
        const toastId = toast.loading("Posting your vlog...");
        try {
            const res = await postMutation(data).unwrap();
            toast.success("Vlog posted successfully.", { id: toastId });
            navigate(`/vlog/${res.data.id}`);
        } catch (error) {
            toast.error("Failed to post vlog.", { id: toastId });
            console.error(error);
        }
    };

    return (
        <main className="container-lg py-10 md:py-20">
            <Link to={`/home`} className="hover:underline mb-10 block w-fit">
                Go back
            </Link>
            <h1 className="text-header">Write your story</h1>
            <Separator className="my-10" />
            <VlogForm form={form} onSubmit={onSubmit} isLoading={isLoading} />
        </main>
    );
};
export default WritePage;
