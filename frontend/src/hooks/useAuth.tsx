import { setCredentials, logout } from "@/slices/authSlice";
import type { RootState } from "@/store";
import type { IUser } from "@/utils/types/user.type";
import { useDispatch, useSelector } from "react-redux";

const useAuth = () => {
    const dispatch = useDispatch();
    const userInfo = useSelector((state: RootState) => state.auth.userInfo);

    const login = (userData: IUser) => {
        dispatch(setCredentials(userData));
    };

    const logoutUser = () => {
        dispatch(logout());
    };

    return { userInfo, login, logout: logoutUser, isAuthenticated: !!userInfo };
};

export default useAuth;
