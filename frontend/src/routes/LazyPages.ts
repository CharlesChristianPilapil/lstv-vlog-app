import { lazy } from "react";

const Home = lazy(() => import("@/pages/Homepage"));
const Login = lazy(() => import("@/pages/LoginPage"));
const Register = lazy(() => import("@/pages/RegisterPage"));
const Landing = lazy(() => import("@/pages/LandingPage"));
const Search = lazy(() => import("@/pages/SearchPage"));
const Vlog = lazy(() => import("@/pages/VlogPage"));
const NotFound = lazy(() => import("@/pages/ErrorPage"));
const Write = lazy(() => import("@/pages/WritePage"));
const Profile = lazy(() => import("@/pages/ProfilePage"));
const ProfileSettings = lazy(() => import("@/pages/ProfileSettingsPage"));
const EditVlog = lazy(() => import("@/pages/EditVlogPage"));

export {
    Landing,
    Login,
    Register,
    Home,
    Search,
    Vlog,
    NotFound,
    Write,
    Profile,
    ProfileSettings,
    EditVlog,
};
