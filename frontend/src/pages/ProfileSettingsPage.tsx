import UpdateProfileForm from "@/components/Forms/User/UpdateProfileForm";
import { Separator } from "@/components/ui/separator";

const ProfileSettingsPage = () => {
    return (
        <main className="container-lg py-10 md:py-20">
            <h1>Profile Settings</h1>
            <Separator className="my-10" />
            <UpdateProfileForm />
        </main>
    );
};

export default ProfileSettingsPage;
