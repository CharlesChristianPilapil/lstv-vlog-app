import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import noAvatar from "@/assets/no-avatar.jpg";
import { Link } from "react-router";
import { useLogoutMutation } from "@/services/AuthService";
import toast from "react-hot-toast";
import useAuth from "@/hooks/useAuth";

const NavAvatar = () => {
    const { logout, userInfo } = useAuth();

    const [logoutMutation] = useLogoutMutation();

    const onLogout = async () => {
        const toastId = toast.loading("Logging out");
        try {
            await logoutMutation({}).unwrap();
            logout();
            toast.success("Account logged out", { id: toastId });
        } catch (error) {
            console.error(error);
            toast.error("Failed to log out", { id: toastId });
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <Avatar className="text-4xl">
                    <AvatarImage src={userInfo?.avatar || noAvatar} />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
            </DropdownMenuTrigger>
            {userInfo && (
                <DropdownMenuContent>
                    <DropdownMenuLabel className="font-semibold border-b">
                        {userInfo?.username}
                    </DropdownMenuLabel>
                    <DropdownMenuGroup>
                        <DropdownMenuItem asChild>
                            <Link to={`/profile/${userInfo.id}`}>Profile</Link>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuGroup>
                        <DropdownMenuItem asChild>
                            <Link to={`/profile/update`}>Settings</Link>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuGroup>
                        <DropdownMenuItem onClick={onLogout}>
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            )}
        </DropdownMenu>
    );
};

export default NavAvatar;
