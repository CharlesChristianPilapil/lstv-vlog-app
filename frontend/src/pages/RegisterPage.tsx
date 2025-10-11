import AuthFormWrapper from "@/components/Forms/Auth/AuthFormWrapper";
import authBg from "@/assets/register-bg.svg";
import RegisterForm from "@/components/Forms/Auth/RegisterForm";

const Register = () => {
    return (
        <main className="min-height-screen flex items-center justify-center px-4">
            <AuthFormWrapper
                imgSrc={authBg}
                imgAlt="Register form background image"
            >
                <RegisterForm />
            </AuthFormWrapper>
        </main>
    );
};
export default Register;
