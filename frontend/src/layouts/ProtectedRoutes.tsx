import useAuth from "@/hooks/useAuth";
import { Navigate, Outlet } from "react-router";

const ProtectedRoutes = () => {
    const { isAuthenticated } = useAuth();

    return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoutes;
