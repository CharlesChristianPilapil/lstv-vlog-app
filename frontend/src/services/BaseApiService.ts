import { logout } from "@/slices/authSlice";
import {
    createApi,
    fetchBaseQuery,
    type BaseQueryFn,
    type FetchArgs,
    type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

interface ArgsWithEmptyKey extends FetchArgs {
    allowEmpty?: string[];
}

const baseQuery = fetchBaseQuery({
    baseUrl: "http://localhost:3000/api",
    credentials: "include",
});

const baseQueryWithReAuth: BaseQueryFn<
    string | ArgsWithEmptyKey,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    let modifiedArgs = args;

    if (
        typeof args !== "string" &&
        args.body &&
        typeof args.body === "object" &&
        !(args.body instanceof FormData)
    ) {
        modifiedArgs = {
            ...args,
            body: args.body,
        };
    }

    let result = await baseQuery(modifiedArgs, api, extraOptions);

    if (result.error && result.error.status === 401) {
        const refetchResult = await baseQuery(
            "/auth/status/refresh",
            api,
            extraOptions
        );

        if (refetchResult.data) {
            result = await baseQuery(args, api, extraOptions);
        } else {
            api.dispatch(logout());
        }
    }

    return result;
};

export const api = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReAuth,
    tagTypes: ["vlogList", "vlogDetails", "commentList"],
    endpoints: () => ({}),
});
