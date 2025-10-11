import type { RootState } from "@/store";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const ProtectedRoutes = () => {
    const user = useSelector((state: RootState) => state.auth.userInfo);

    return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoutes;
