import { api } from "./BaseApiService";

export const authService = api.injectEndpoints({
    endpoints: (builder) => ({
        register: builder.mutation<
            Record<string, unknown>,
            { username: string; email: string; password: string }
        >({
            query: (data) => ({
                url: "/auth/register",
                method: "POST",
                body: data,
            }),
        }),
        login: builder.mutation<
            Record<string, unknown>,
            { email: string; password: string }
        >({
            query: (data) => ({
                url: "/auth/login",
                method: "POST",
                body: data,
            }),
        }),
        logout: builder.mutation({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
        }),
        status: builder.query<Record<string, unknown>, void>({
            query: () => `/auth/status`,
        }),
    }),
});

export const {
    useRegisterMutation,
    useLoginMutation,
    useLogoutMutation,
    useStatusQuery,
} = authService;
