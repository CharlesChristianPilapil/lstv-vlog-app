import { Routes, Route } from "react-router";

import {
    Home,
    Login,
    Register,
    Landing,
    Search,
    Vlog,
    NotFound,
    Write,
    Profile,
    ProfileSettings,
    EditVlog,
} from "./LazyPages";

// Layouts
import ProtectedRoutes from "../layouts/ProtectedRoutes";
import RootLayout from "../layouts/RootLayout";
import AuthLayout from "@/layouts/AuthLayout";

const IndexRoute = () => {
    return (
        <Routes>
            <Route element={<RootLayout />}>
                <Route path="*" element={<NotFound />} />

                <Route element={<AuthLayout />}>
                    <Route index element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                <Route element={<ProtectedRoutes />}>
                    <Route path="/home" element={<Home />} />
                    <Route path="/write" element={<Write />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/vlog/:id" element={<Vlog />} />
                    <Route path="/vlog/:id/edit" element={<EditVlog />} />
                    <Route path="/profile/:id" element={<Profile />} />
                    <Route
                        path="/profile/update"
                        element={<ProfileSettings />}
                    />
                </Route>
            </Route>
        </Routes>
    );
};

export default IndexRoute;
