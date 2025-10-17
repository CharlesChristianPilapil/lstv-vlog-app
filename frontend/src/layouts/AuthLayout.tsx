import useAuth from "@/hooks/useAuth";
import { Navigate, Outlet } from "react-router";

const AuthLayout = () => {
    const { isAuthenticated } = useAuth();

    return isAuthenticated ? <Navigate to="/home" /> : <Outlet />;
};
export default AuthLayout;
