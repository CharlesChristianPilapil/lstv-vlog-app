import type { IVlog } from "@/utils/types/vlog.type";
import { api } from "./BaseApiService";

interface IVlogList {
    success: boolean;
    message: string;
    currentPage: number;
    hasNextPage: false;
    totalCount: number;
    totalPages: number;
    results: IVlog[];
}

export const vlogService = api.injectEndpoints({
    endpoints: (builder) => ({
        vlogList: builder.query<
            IVlogList,
            { page?: number; userId?: number; query?: string }
        >({
            query: ({ page = 1, userId = "", query = "" }) =>
                `/vlog?page=${page}&userId=${userId}&query=${query}`,
            providesTags: ["vlogList"],
        }),
        vlogDetails: builder.query<
            { success: boolean; message: string; data: IVlog },
            { id: number }
        >({
            query: ({ id }) => `/vlog/view/${id}`,
            providesTags: ["vlogDetails"],
        }),
        postVlog: builder.mutation<
            { success: boolean; message: string; data: IVlog },
            {
                title: string;
                description: string;
                thumbnail?: string | null;
                content: string;
            }
        >({
            query: (data) => ({
                url: "/vlog",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["vlogList"],
        }),
        editVlog: builder.mutation<
            { success: boolean; message: string; data: IVlog },
            {
                id: number;
                title: string;
                description: string;
                thumbnail?: string | null;
                content: string;
            }
        >({
            query: ({ id, ...data }) => ({
                url: `/vlog/edit/${id}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: ["vlogList", "vlogDetails"],
        }),
        deleteVlog: builder.mutation<Record<string, unknown>, { id: number }>({
            query: ({ id }) => ({
                url: `/vlog/delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["vlogList"],
        }),
    }),
});

export const {
    useVlogListQuery,
    useVlogDetailsQuery,
    usePostVlogMutation,
    useEditVlogMutation,
    useDeleteVlogMutation,
} = vlogService;
