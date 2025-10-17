import type { IApiResponse } from "@/utils/types/res.type";
import { api } from "./BaseApiService";

interface User {
    id: number;
    username: string;
    avatar?: string;
}

export interface Comment {
    id: number;
    userId: number;
    parentId: number | null;
    content: string;
    createdAt: string;
    updatedAt: string;
    author: User;
    replies: Array<Comment>;
}

type ICOmmentCrudResponse = Omit<Comment, "author" | "replies">;

export const commentService = api.injectEndpoints({
    endpoints: (builder) => ({
        getComments: builder.query<
            { success: boolean; message: string; results: Comment[] },
            number
        >({
            query: (vlogId) => `/vlog/${vlogId}/comments`,
            providesTags: ["commentList"],
        }),
        postComment: builder.mutation<
            IApiResponse<ICOmmentCrudResponse>,
            { vlogId: number; parentId: number | null; content: string }
        >({
            query: ({ vlogId, ...data }) => ({
                url: `/vlog/${vlogId}/comment`,
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["vlogDetails", "commentList"],
        }),
        deleteComment: builder.mutation<
            Record<string, unknown>,
            { id: number }
        >({
            query: ({ id }) => ({
                url: `/vlog/comment/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["commentList"],
        }),
        editComment: builder.mutation<
            IApiResponse<ICOmmentCrudResponse>,
            {
                id: number;
                content: string;
            }
        >({
            query: ({ id, content }) => ({
                url: `/vlog/comment/${id}`,
                method: "PUT",
                body: { content },
            }),
            invalidatesTags: ["commentList"],
        }),
    }),
});

export const {
    useGetCommentsQuery,
    usePostCommentMutation,
    useDeleteCommentMutation,
    useEditCommentMutation,
} = commentService;
