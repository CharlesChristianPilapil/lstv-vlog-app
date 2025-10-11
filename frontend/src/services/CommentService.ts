import { api } from "./BaseApiService";

interface User {
    id: number;
    username: string;
    avatar?: string;
}

export interface Comment {
    id: number;
    content: string;
    createdAt: string;
    updatedAt: string;
    parentId: number | null;
    author: User;
    replies: Array<Comment>;
}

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
            { success: boolean; message: string; results: Comment },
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
            Record<string, unknown>,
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
