import EditVlogForm from "@/components/Forms/Vlog/EditVlogForm";
import { Separator } from "@/components/ui/separator";
import { useVlogDetailsQuery } from "@/services/VlogService";
import type { RootState } from "@/store";
import { useSelector } from "react-redux";
import { Navigate, useParams } from "react-router";

const EditVlogPage = () => {
    const { id } = useParams();
    const userInfo = useSelector((state: RootState) => state.auth.userInfo);
    const { data: vlogDetails } = useVlogDetailsQuery({ id: Number(id) });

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
            <h1 className="text-header">Update your Vlog</h1>
            <Separator className="my-10" />
            <EditVlogForm {...data} />
        </div>
    );
};
export default EditVlogPage;
