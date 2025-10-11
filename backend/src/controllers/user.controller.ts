import { Request, Response, NextFunction } from 'express';
import User from '../models/User.model';
import { AppError } from '../middlewares/error.middleware';
import { SafeUser } from '../utils/types/auth';
import { Op } from 'sequelize';

export const handleGetUserDetails = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);

        if (!user) {
            const error: AppError = new Error('User does not exist.');
            error.status = 404;
            return next(error);
        }

        const plainUser = user.get({ plain: true });

        return res.status(200).json({
            success: true,
            message: 'User details retrieved successfully.',
            data: plainUser,
        });
    } catch (error) {
        const err: AppError = new Error('Unable to retrieve user details.');
        err.status = 404;
        return next(err);
    }
};

export const handleUpdateProfile = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        let errors: Record<string, string> = {};

        const user = req.user as SafeUser;
        const { username, avatar, cover, bio } = req.body;

        const usernameExist = await User.findOne({
            where: { username, id: { [Op.ne]: user.id } },
        });
        if (usernameExist) errors.username = 'Username already exists.';

        if (Object.keys(errors).length > 0) {
            return res.status(409).json({
                message: 'Some fields already exist.',
                errors,
            });
        }

        const record = await User.findByPk(user.id, {
            attributes: { exclude: ['password'] },
        });

        if (!record) {
            const error: AppError = new Error('User not found.');
            error.status = 404;
            return next(error);
        }

        record.username = username;
        record.bio = bio || null;
        record.avatar = avatar || null;
        record.cover = cover || null;

        record?.save();

        return res.status(200).json({
            success: true,
            message: 'Profile updated successfully.',
            data: record.get({ plain: true }),
        });
    } catch (error) {
        console.error(error);
        const err = new Error('Failed to update profile.');
        return next(err);
    }
};
