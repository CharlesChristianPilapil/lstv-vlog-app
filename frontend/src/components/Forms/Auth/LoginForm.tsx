import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Link, useNavigate } from "react-router";
import InputField from "@/components/InputField";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useLoginMutation } from "@/services/AuthService";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/slices/authSlice";
import type { CatchErrorType } from "@/utils/types/error.type";
import { setFormErrors } from "@/utils/setFormErrors";

const formSchema = z.object({
    email: z.email().nonempty("Email is required."),
    password: z.string().nonempty("Password is required."),
});

const LoginForm = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [loginMutation, { isLoading }] = useLoginMutation();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        const toastId = toast.loading("Validating profile.");
        try {
            const res = await loginMutation(data).unwrap();
            toast.success("Login successfull.", { id: toastId });
            dispatch(setCredentials(res.user));
            navigate("/home");
        } catch (error) {
            console.error(error);
            const typesError = error as CatchErrorType<{
                email: string;
                password: string;
            }>;
            const errors = typesError.data?.errors;

            if (!errors) {
                toast.error("Registration failed.", { id: toastId });
                return;
            }

            toast.error("Validation error", { id: toastId });
            setFormErrors({
                setError: form.setError,
                errors,
            });
        }
    };

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col justify-center gap-4 px-4"
            >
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
                    Login
                </Button>
                <p className="text-xs sm:text-sm">
                    Doesn't have an account?{" "}
                    <Link
                        to="/register"
                        className="hover:text-slate-500 font-semibold"
                    >
                        Register
                    </Link>
                </p>
            </form>
        </Form>
    );
};
export default LoginForm;
