import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import type { RootState } from "@/store";
import noAvatar from "@/assets/no-avatar.jpg";
import { Link } from "react-router";
import { useLogoutMutation } from "@/services/AuthService";
import toast from "react-hot-toast";
import { logout } from "@/slices/authSlice";

const NavAvatar = () => {
    const dispatch = useDispatch();
    const userInfo = useSelector((state: RootState) => state.auth.userInfo);

    const [logoutMutation] = useLogoutMutation();

    const onLogout = async () => {
        const toastId = toast.loading("Logging out");
        try {
            await logoutMutation({}).unwrap();
            dispatch(logout());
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
