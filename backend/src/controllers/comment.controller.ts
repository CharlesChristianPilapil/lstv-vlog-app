import { Request, Response, NextFunction } from 'express';
import { SafeUser } from '../utils/types/auth';
import Comment from '../models/Comment.model';
import User from '../models/User.model';
import { AppError } from '../middlewares/error.middleware';

interface CommentTree {
    id: number;
    content: string;
    userId: number;
    vlogId: number;
    parentId?: number | null;
    author: {
        id: number;
        username: string;
        avatar?: string;
    };
    createdAt: string;
    updatedAt: string;
    replies: Array<CommentTree>;
}

export const handleCommentList = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { vlogId } = req.params;
    // const user = req.user as SafeUser;

    try {
        const commentsFlat = await Comment.findAll({
            where: { vlogId },
            include: [
                {
                    model: User,
                    as: 'author',
                    attributes: ['id', 'username', 'avatar'],
                },
            ],
            order: [['createdAt', 'DESC']],
        });

        const comments = commentsFlat.map((c) => c.get({ plain: true }));

        function buildCommentTree(
            comments: CommentTree[],
            parentId: number | null = null,
        ): CommentTree[] {
            return comments
                .filter((comment) => comment.parentId === parentId)
                .map((comment) => ({
                    ...comment,
                    replies: buildCommentTree(comments, comment.id),
                }));
        }

        const nestedComments = buildCommentTree(comments);

        return res.status(200).json({
            success: true,
            message: 'Comment list received',
            results: nestedComments,
        });
    } catch (error) {
        console.error(error);
        const err: AppError = new Error('Failed to retreive comments');
        return next(err);
    }
};

export const handlePostComment = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { vlogId } = req.params;
    const user = req.user as SafeUser;
    const { content, parentId } = req.body;

    const newComment = await Comment.create({
        vlogId,
        content,
        parentId: parentId || null,
        userId: user.id,
    });

    const plainComment = newComment.get({ plain: true });

    res.status(201).json({
        success: true,
        message: 'Comment posted',
        comment: plainComment,
    });

    try {
    } catch (error) {
        console.error(error);
        const err: AppError = new Error('Failed to post comment.');
        return next(err);
    }
};

export const handleDeleteComment = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const { commentId } = req.params;

        const comment = await Comment.findByPk(commentId);

        if (!comment) {
            const err: AppError = new Error('Comment not found');
            err.status = 404;
            return next(err);
        }

        const plainComment = comment.get({ plain: true });

        await comment.destroy();

        return res.status(200).json({
            success: true,
            message: 'Comment deleted successfully',
            comment: plainComment,
        });
    } catch (error) {
        console.error(error);
        const err: AppError = new Error('Failed to delete comment');
        return next(err);
    }
};

export const handleEditComment = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const { commentId } = req.params;
        const { content } = req.body;

        const comment = await Comment.findByPk(commentId);

        if (!comment) {
            const err: AppError = new Error('Comment not found');
            err.status = 404;
            return next(err);
        }

        comment.content = content;
        await comment.save();

        const plainComment = comment.get({ plain: true });

        return res.status(200).json({
            success: true,
            message: 'Comment updated successfully',
            comment: plainComment,
        });
    } catch (error) {
        console.error(error);
        const err: AppError = new Error('Failed to update comment');
        return next(err);
    }
};
