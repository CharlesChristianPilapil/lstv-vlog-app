import {
    useUpdateUserMutation,
    useUserDetailsQuery,
} from "@/services/UserService";
import type { RootState } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import stock_bg from "@/assets/stock_bg.jpeg";
import no_avatar from "@/assets/no-avatar.jpg";
import * as z from "zod";
import ImageUploader from "@/components/ImageUploader";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import InputField from "@/components/InputField";
import { Separator } from "@/components/ui/separator";
import type { CatchErrorType } from "@/utils/types/error.type";
import toast from "react-hot-toast";
import { setFormErrors } from "@/utils/setFormErrors";
import { setCredentials } from "@/slices/authSlice";
import { useNavigate } from "react-router";

const formSchema = z.object({
    username: z
        .string()
        .nonempty("Username is required")
        .max(15, "Cannot exceed 15 characters"),
    bio: z.string().max(10000, "Cannot exceed 200 characters"),
    cover: z.string(),
    avatar: z.string(),
});

const UpdateProfileForm = () => {
    const navigate = useNavigate();
    const userInfo = useSelector((state: RootState) => state.auth.userInfo);
    const dispatch = useDispatch();

    const [cover, setCover] = useState("");
    const [avatar, setAvatar] = useState("");

    const { data: user, refetch } = useUserDetailsQuery({
        id: Number(userInfo?.id),
    });
    const [updateMutation, { isLoading }] = useUpdateUserMutation();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: user?.data?.username || userInfo?.username,
            bio: user?.data.bio || "",
            cover: user?.data.cover || "",
            avatar: user?.data.avatar || "",
        },
    });

    const onUpdateProfile = async (data: z.infer<typeof formSchema>) => {
        const toastId = toast.loading("Updating your profile.");
        try {
            const res = await updateMutation(data).unwrap();
            toast.success("Profile updated.", { id: toastId });
            refetch();
            navigate(`/profile/${res.data.id}`);
            dispatch(setCredentials(res.data));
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

    return (
        <div>
            <div className="space-y-8">
                <div className="space-y-4">
                    <p> Cover </p>
                    <img
                        src={cover || user?.data?.cover || stock_bg}
                        alt="user cover photo"
                        className="aspect-video w-full"
                    />
                    <div className="flex gap-4 items-end">
                        <div className="flex-1">
                            <ImageUploader
                                hideMessage
                                onChange={(e) => {
                                    setCover(e);
                                    form.setValue("cover", e, {
                                        shouldDirty: true,
                                    });
                                }}
                            />
                        </div>
                        {form.formState.dirtyFields.cover && cover && (
                            <Button
                                className="w-fit"
                                onClick={() => {
                                    form.setValue("cover", "");
                                    setCover("");
                                }}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </div>

                <div className="space-y-4">
                    <p>Avatar</p>
                    <img
                        src={avatar || user?.data?.avatar || no_avatar}
                        alt="user cover photo"
                        className="h-20 w-20 rounded-full"
                    />
                    <div className="flex gap-4 items-end">
                        <div className="flex-1">
                            <ImageUploader
                                hideMessage
                                onChange={(e) => {
                                    setAvatar(e);
                                    form.setValue("avatar", e, {
                                        shouldDirty: true,
                                    });
                                }}
                            />
                        </div>
                        {form.formState.dirtyFields.avatar && avatar && (
                            <Button
                                className="w-fit"
                                onClick={() => {
                                    setAvatar("");
                                    form.setValue("avatar", "");
                                }}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </div>
            </div>
            <Separator className="my-10" />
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
                    <InputField
                        label="Bio"
                        name="bio"
                        placeholder="enter bio"
                    />
                    <div className="flex justify-end gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={!form.formState.isDirty || isLoading}
                            onClick={() => {
                                form.reset();
                                setAvatar("");
                                setCover("");
                            }}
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
