import { Outlet } from "react-router";
import SuspenseLayout from "./SuspenseLayout";
import Navbar from "@/components/Navbar";
import Snackbar from "@/components/Snackbar";
import { useDispatch } from "react-redux";
import { useStatusQuery } from "@/services/AuthService";
import { useEffect } from "react";
import { setCredentials } from "@/slices/authSlice";

const RootLayout = () => {
    const { data } = useStatusQuery();
    const dispatch = useDispatch();

    useEffect(() => {
        if (data?.isAuthenticated && data.user) {
            dispatch(setCredentials(data.user));
        }
    }, [data, dispatch]);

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
