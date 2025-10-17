import type { IVlog } from "@/utils/types/vlog.type";
import { api } from "./BaseApiService";
import * as z from "zod";
import type { IApiResponse } from "@/utils/types/res.type";

interface IVlogList {
    success: boolean;
    message: string;
    currentPage: number;
    hasNextPage: false;
    totalCount: number;
    totalPages: number;
    results: IVlog[];
}

export const vlogSchema = z.object({
    title: z
        .string()
        .nonempty("Title is required.")
        .max(250, "Username cannot exceed 250 characters."),
    description: z
        .string()
        .nonempty("Description is required.")
        .max(1000, "Description cannot exceed 1000 characters."),
    thumbnail: z.string().nullable(),
    content: z
        .string()
        .nonempty("Content is required.")
        .refine(
            (val) => {
                const stripped = val.replace(/<[^>]*>/g, "").trim();
                return stripped.length > 0;
            },
            {
                message: "Content cannot be empty.",
            }
        ),
});

export type vlogFormData = z.infer<typeof vlogSchema>;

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
        vlogDetails: builder.query<IApiResponse<IVlog>, { id: number }>({
            query: ({ id }) => `/vlog/view/${id}`,
            providesTags: ["vlogDetails"],
        }),
        postVlog: builder.mutation<IApiResponse<IVlog>, vlogFormData>({
            query: (data) => ({
                url: "/vlog",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["vlogList"],
        }),
        editVlog: builder.mutation<
            IApiResponse<IVlog>,
            vlogFormData & { id: number }
        >({
            query: ({ id, ...data }) => ({
                url: `/vlog/edit/${id}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: ["vlogList", "vlogDetails"],
        }),
        deleteVlog: builder.mutation<IApiResponse<IVlog>, { id: number }>({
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
