import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Link, useNavigate } from "react-router";
import InputField from "@/components/InputField";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useRegisterMutation } from "@/services/AuthService";
import { setFormErrors } from "@/utils/setFormErrors";
import type { CatchErrorType } from "@/utils/types/error.type";
import toast from "react-hot-toast";

const formSchema = z.object({
    username: z
        .string()
        .nonempty("Username is required.")
        .max(15, "Username cannot exceed 15 characters."),
    email: z.email().nonempty("Email is required."),
    password: z
        .string()
        .nonempty("Password is required.")
        .min(8, "Password must be at least 8 characters.")
        .max(32, "Password cannot exceed 64 characters.")
        .regex(/\d/, "Password must contain at least one number")
        .regex(
            /[!@#$%^&*]/,
            "Password must contain at least one special character"
        ),
});

const RegisterForm = () => {
    const navigate = useNavigate();

    const [registerMutation, { isLoading }] = useRegisterMutation();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        const toastId = toast.loading("Registering your data.");
        try {
            await registerMutation(data).unwrap();
            toast.success("Account registered.", { id: toastId });
            navigate("/login");
        } catch (error) {
            const typesError = error as CatchErrorType<{
                username: string;
                email: string;
            }>;
            const errors = typesError.data?.errors;
            if (errors) {
                toast.error("Validation error", { id: toastId });
                setFormErrors({
                    setError: form.setError,
                    errors,
                });
                return;
            }
            toast.error("Registration failed.", { id: toastId });
        }
    };

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col justify-center gap-4 px-4 md:order-2"
            >
                <InputField
                    type="text"
                    name="username"
                    label="Username"
                    placeholder="username"
                />
                <InputField
                    type="text"
                    name="email"
                    label="Email"
                    placeholder="john@doe.com"
                />
                <InputField
                    type="password"
                    name="password"
                    label="Password"
                    placeholder="********"
                />
                <Button
                    type="submit"
                    className="cursor-pointer"
                    disabled={!form.formState.isDirty || isLoading}
                >
                    Register
                </Button>
                <p className="text-xs sm:text-sm">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="hover:text-slate-500 font-semibold"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </Form>
    );
};
export default RegisterForm;
