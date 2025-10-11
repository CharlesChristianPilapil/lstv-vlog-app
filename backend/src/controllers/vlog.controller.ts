import { Request, Response, NextFunction } from 'express';
import User from '../models/User.model';
import Vlog from '../models/Vlog.model';
import { AppError } from '../middlewares/error.middleware';
import { SafeUser } from '../utils/types/auth';
import { Op } from 'sequelize';

// @desc    Get vlog list
// @route   Get /api/vlog
// @access  Private
export const handleGetVlogList = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const limit = 10;
        const query = req.query;

        let page = Math.max(parseInt(req.query.page as string) || 1, 1);
        let offset = (page - 1) * limit;

        const orderBy = (query.orderBy as string) || 'createdAt';
        const orderDir = ((query.orderDir as string) || 'DESC').toUpperCase();
        const allowedFields = ['title', 'createdAt', 'updatedAt'];
        const allowedDir = ['ASC', 'DESC'];

        const orderField = allowedFields.includes(orderBy)
            ? orderBy
            : 'createdAt';

        const orderDirection = allowedDir.includes(orderDir)
            ? orderDir
            : 'DESC';

        const searchQuery = (query.query as string)?.trim() || '';
        const userId = query.userId ? Number(query.userId) : null;

        const where: any = {};

        if (searchQuery) {
            where.title = { [Op.like]: `%${searchQuery}%` };
        }

        if (userId) {
            where.userId = userId;
        }

        const totalCount = await Vlog.count({ where });
        const totalPages = Math.max(Math.ceil(totalCount / limit), 1);

        if (page > totalPages) {
            page = totalPages;
        }

        offset = (page - 1) * limit;

        const { rows } = await Vlog.findAndCountAll({
            where,
            attributes: { exclude: ['userId'] },
            include: {
                model: User,
                as: 'author',
                attributes: ['id', 'username', 'email', 'avatar'],
            },
            limit,
            offset,
            order: [[orderField, orderDirection]],
        });

        const hasNextPage = page < totalPages;

        return res.status(200).json({
            success: true,
            message: 'Vlogs retrieved successfully.',
            results: rows.map((v) => v.get({ plain: true })),
            currentPage: page,
            hasNextPage,
            totalPages,
            totalCount,
        });
    } catch (error) {
        console.error(error);
        const err: AppError = new Error('Unable to vlogs.');
        return next(err);
    }
};

// @desc    Get vlog details
// @route   Get /api/vlog/:id
// @access  Private
export const handleViewVlog = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { id } = req.params;

    try {
        const vlog = await Vlog.findByPk(id, {
            attributes: { exclude: ['userId'] },
            include: {
                model: User,
                as: 'author',
                attributes: ['id', 'username', 'email', 'avatar'],
            },
        });

        if (!vlog) {
            const error: AppError = new Error('Vlog not found.');
            return next(error);
        }

        const plainVlog = vlog?.get({ plain: true });

        return res.status(200).json({
            success: true,
            message: 'Vlog details retrieved successfully.',
            data: plainVlog,
        });
    } catch (error) {
        console.error(error);
        const err: AppError = new Error(
            'Unable to retrieve vlog details. Please try again later.',
        );
        return next(err);
    }
};

// @desc    Post new vlog
// @route   POST /api/vlog
// @access  Private
export const handlePostVlog = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const user = req.user as SafeUser;
    const { title, description, thumbnail, content } = req.body;

    try {
        const newVlog = await Vlog.create({
            title,
            description,
            thumbnail: thumbnail || null,
            content,
            userId: user.id,
        });

        const vlogData = await Vlog.findByPk(newVlog.id, {
            attributes: { exclude: ['userId'] },
            include: {
                model: User,
                as: 'author',
                attributes: ['id', 'username', 'email', 'avatar'],
            },
        });

        if (!vlogData) {
            const error: AppError = new Error('Failed to fetch created vlog.');
            return next(error);
        }

        const plainVlogData = vlogData.get({ plain: true });

        return res.status(201).json({
            success: true,
            message: 'Vlog posted successfully.',
            data: plainVlogData,
        });
    } catch (error) {
        console.error(error);
        const err: AppError = new Error('Failed to post vlog.');
        return next(err);
    }
};

// @desc    Edit vlog
// @route   PUT /api/edit/:id
// @access  Private
export const handleEditVlog = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const user = req.user as SafeUser;
        const { title, description, thumbnail, content } = req.body;
        const { id } = req.params;

        const vlog = await Vlog.findByPk(id);

        if (!vlog) {
            const error: AppError = new Error('Vlog not found.');
            error.status = 404;
            return next(error);
        }

        if (vlog.userId !== user.id) {
            const error: AppError = new Error(
                'Unauthorized to edit this vlog.',
            );
            error.status = 403;
            return next(error);
        }

        vlog.title = title || vlog.title;
        vlog.description = description || vlog.description;
        vlog.thumbnail = thumbnail || vlog.thumbnail;
        vlog.content = content || vlog.content;

        await vlog.save();

        return res.status(200).json({
            success: true,
            message: 'Vlog updated successfully.',
            data: vlog,
        });
    } catch (error) {
        console.error(error);
        const err: AppError = new Error('Failed to update vlog.');
        return next(err);
    }
};

// @desc    Delete vlog
// @route   DELETE /api/delete/:id
// @access  Private
export const handleDeleteVlog = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const user = req.user as SafeUser;
        const { id } = req.params;

        const vlog = await Vlog.findByPk(id);

        if (!vlog) {
            const error: AppError = new Error('Vlog not found.');
            error.status = 404;
            return next(error);
        }

        if (vlog.userId !== user.id) {
            const error: AppError = new Error(
                'Unauthorized to remove this vlog.',
            );
            error.status = 403;
            return next(error);
        }

        await vlog.destroy();

        return res.status(200).json({
            success: true,
            message: 'Vlog removed successfully.',
            data: vlog,
        });
    } catch (error) {
        console.error(error);
        const err: AppError = new Error('Failed to remove vlog.');
        return next(err);
    }
};
