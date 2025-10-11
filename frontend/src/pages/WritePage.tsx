import PostVlogForm from "@/components/Forms/Vlog/PostVlogForm";
import { Separator } from "@/components/ui/separator";

const WritePage = () => {
    return (
        <main className="container-lg py-10 md:py-20">
            <h1 className="text-header">Write your story</h1>
            <Separator className="my-10" />
            <PostVlogForm />
        </main>
    );
};
export default WritePage;
