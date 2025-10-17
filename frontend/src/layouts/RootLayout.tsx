import { Outlet, useLocation } from "react-router";
import SuspenseLayout from "./SuspenseLayout";
import Navbar from "@/components/Navbar";
import Snackbar from "@/components/Snackbar";
import { useDispatch } from "react-redux";
import { useStatusQuery } from "@/services/AuthService";
import { useEffect } from "react";
import { setCredentials } from "@/slices/authSlice";

const RootLayout = () => {
    const location = useLocation();
    const { data } = useStatusQuery();
    const dispatch = useDispatch();

    useEffect(() => {
        if (data?.isAuthenticated && data.user) {
            dispatch(setCredentials(data.user));
        }
    }, [data, dispatch]);

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, [location]);

    return (
        <>
            <Navbar />
            <Snackbar toastOptions={{ removeDelay: 2000 }} />
            <SuspenseLayout>
                <Outlet />
            </SuspenseLayout>
        </>
    );
};

export default RootLayout;
