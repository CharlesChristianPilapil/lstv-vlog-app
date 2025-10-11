import type { RootState } from "@/store";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const AuthLayout = () => {
    const user = useSelector((state: RootState) => state.auth.userInfo);

    return user ? <Navigate to="/home" /> : <Outlet />;
};
export default AuthLayout;
