import UpdateProfileForm from "@/components/Forms/User/UpdateProfileForm";
import { Separator } from "@/components/ui/separator";
import useAuth from "@/hooks/useAuth";
import { Link } from "react-router";

const ProfileSettingsPage = () => {
    const { userInfo } = useAuth();

    return (
        <main className="container-lg py-10 md:py-20">
            <Link
                to={`/profile/${userInfo?.id}`}
                className="hover:underline block mb-10 w-fit"
            >
                Go back
            </Link>
            <h1>Profile Settings</h1>
            <Separator className="my-10" />
            <UpdateProfileForm />
        </main>
    );
};

export default ProfileSettingsPage;
