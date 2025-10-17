import {
    useUpdateUserMutation,
    useUserDetailsQuery,
} from "@/services/UserService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import stock_bg from "@/assets/stock_bg.jpeg";
import no_avatar from "@/assets/no-avatar.jpg";
import * as z from "zod";
import ImageUploader from "@/components/ImageUploader";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import InputField from "@/components/InputField";
import { Separator } from "@/components/ui/separator";
import type { CatchErrorType } from "@/utils/types/error.type";
import toast from "react-hot-toast";
import { setFormErrors } from "@/utils/setFormErrors";
import { useNavigate } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate } from "@/utils/formatDate";
import TextAreaField from "@/components/TextAreaField";
import useAuth from "@/hooks/useAuth";

const formSchema = z.object({
    username: z
        .string()
        .nonempty("Username is required")
        .max(15, "Cannot exceed 15 characters"),
    bio: z
        .string()
        .max(10000, "Cannot exceed 200 characters")
        .refine(
            (val) => {
                if (!val) return true;
                const cleaned = val.replace(/<br\s*\/?>|\n|\r|\s+/g, "");
                return cleaned.length > 0;
            },
            {
                message: "Content cannot contain only line breaks.",
            }
        ),
    cover: z.string(),
    avatar: z.string(),
});

const UpdateProfileForm = () => {
    const navigate = useNavigate();
    const { userInfo, login } = useAuth();

    const { data: user, refetch } = useUserDetailsQuery({
        id: Number(userInfo?.id),
    });

    const [updateMutation, { isLoading }] = useUpdateUserMutation();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: user?.data?.username || userInfo?.username,
            bio: (user?.data?.bio || userInfo?.bio || "") as string | undefined,
            cover: user?.data.cover,
            avatar: user?.data.avatar,
        },
    });

    console.log(form.getValues());

    useEffect(() => {
        if (user?.data) {
            form.reset({
                ...form.getValues(),
                cover: user.data.cover || "",
                avatar: user.data.avatar || "",
            });
        }
    }, [form, user?.data]);

    const onUpdateProfile = async (data: z.infer<typeof formSchema>) => {
        const toastId = toast.loading("Updating your profile.");
        try {
            const res = await updateMutation(data).unwrap();
            toast.success("Profile updated.", { id: toastId });
            refetch();
            navigate(`/profile/${res.data.id}`);
            login(res.data);
        } catch (error) {
            const typesError = error as CatchErrorType<{
                username: string;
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

    const onChangeUploads = (key: "avatar" | "cover", e: string) => {
        form.setValue(key, e, { shouldDirty: true });
    };

    const onAvatarChange = (e: string) => onChangeUploads("avatar", e);
    const onCoverChange = (e: string) => onChangeUploads("cover", e);

    return (
        <div>
            <div>
                <h2 className="mb-2">Preview</h2>
                <img
                    src={form.getValues("cover") || stock_bg}
                    alt="User cover photo"
                    className="aspect-video w-full shadow rounded-md"
                />
                <div className="flex flex-col items-center w-full text-center gap-2">
                    <Avatar className="h-24 w-24 -mt-12 border shadow">
                        <AvatarImage
                            src={form.getValues("avatar") || no_avatar}
                            alt="User avatar photo"
                            className="border shadow"
                        />
                        <AvatarFallback>UA</AvatarFallback>
                    </Avatar>
                    <h2> {user?.data.username} </h2>
                    <p className="text-slate-500">
                        {formatDate(user?.data.createdAt)}
                    </p>
                </div>
            </div>

            <Separator className="my-10" />
            <h2 className="mb-10"> Update Profile </h2>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onUpdateProfile)}
                    className="space-y-4"
                >
                    <InputField
                        label="Username"
                        name="username"
                        placeholder="enter username"
                    />
                    <ImageUploader
                        label="Avatar"
                        placeholder="Upload avatar"
                        value={form.getValues("avatar")}
                        onChange={(e) => onAvatarChange(e)}
                        onReset={() => onAvatarChange(user?.data.avatar || "")}
                        onDelete={() => onAvatarChange("")}
                    />
                    <ImageUploader
                        label="Cover"
                        placeholder="Upload cover"
                        value={form.getValues("cover")}
                        onChange={(e) => onCoverChange(e)}
                        onReset={() => onCoverChange(user?.data.cover || "")}
                        onDelete={() => onCoverChange("")}
                    />
                    <TextAreaField
                        label="Bio"
                        {...form.register("bio")}
                        error={form.formState.errors.bio?.message}
                    />
                    <div className="flex justify-end gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={!form.formState.isDirty || isLoading}
                            onClick={() => form.reset()}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={!form.formState.isDirty || isLoading}
                        >
                            Update Profile
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
};
export default UpdateProfileForm;
