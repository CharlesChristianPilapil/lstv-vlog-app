import useAuth from "@/hooks/useAuth";
import { Link } from "react-router";

const ErrorPage = () => {
    const { isAuthenticated } = useAuth();

    return (
        <main className="min-height-screen flex items-center flex-col justify-center gap-4">
            <h1 className="font-semibold text-2xl md:text-4xl lg:text-6xl">
                404
            </h1>
            <p>Page not found</p>
            <Link
                to={isAuthenticated ? "/home" : "/"}
                className="hover:underline"
            >
                Go back
            </Link>
        </main>
    );
};

export default ErrorPage;
