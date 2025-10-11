import authBg from "@/assets/login-bg.svg";
import AuthFormWrapper from "@/components/Forms/Auth/AuthFormWrapper";
import LoginForm from "@/components/Forms/Auth/LoginForm";

const LoginPage = () => {
    return (
        <main className="min-height-screen flex items-center justify-center px-4">
            <AuthFormWrapper
                imgSrc={authBg}
                imgAlt="Login form background image"
            >
                <LoginForm />
            </AuthFormWrapper>
        </main>
    );
};
export default LoginPage;
