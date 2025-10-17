import type { IUser } from "@/utils/types/user.type";
import { api } from "./BaseApiService";

export const userService = api.injectEndpoints({
    endpoints: (builder) => ({
        userDetails: builder.query<
            {
                success: boolean;
                message: string;
                data: Record<string, string>;
            },
            { id: number }
        >({
            query: ({ id }) => `/user/${id}`,
        }),
        updateUser: builder.mutation<
            { success: boolean; message: string; data: IUser },
            {
                username: string;
                bio: string | null;
                cover?: string | null;
                avatar: string | null;
            }
        >({
            query: (data) => ({
                url: "/user",
                method: "PUT",
                body: data,
            }),
        }),
    }),
});

export const { useUserDetailsQuery, useUpdateUserMutation } = userService;
