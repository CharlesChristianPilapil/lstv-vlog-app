import { Request, Response, NextFunction } from 'express';
import User from '../models/User.model';
import jwt from 'jsonwebtoken';
import { hashPassword } from '../utils/helpers/password.helper';
import { AppError } from '../middlewares/error.middleware';
import config from '../config/config';
import { SafeUser } from '../utils/types/auth';

const ACCESS_TOKEN_DURATION = 15 * 60 * 1000;
const REFRESH_TOKEN_DURATION = 7 * 24 * 60 * 60 * 1000;

// @desc    Register account
// @route   POST /api/auth/register
// @access  Public
export const handleRegister = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    let errors: Record<string, string> = {};

    try {
        const { username, email, password } = req.body;

        const usernameExist = await User.findOne({ where: { username } });
        const emailExist = await User.findOne({ where: { email } });

        if (usernameExist) errors.username = 'Username already exists.';
        if (emailExist) errors.email = 'Email already exists.';

        if (Object.keys(errors).length > 0) {
            return res.status(409).json({
                message: 'Some fields already exist.',
                errors,
            });
        }

        const newUser = await User.create({
            username,
            email,
            password: hashPassword(password),
        });

        return res.status(201).json({
            message: 'User registered',
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
            },
        });
    } catch (error) {
        const err: AppError = new Error('Account registration failed');
        return next(err);
    }
};

// @desc    User login
// @route   POST /api/auth/login
// @access  Public
export const handleLogin = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const user = req.user as Omit<User, 'password'>;

    try {
        const accessToken = jwt.sign(
            { id: user?.id },
            config.accessTokenSecret,
            { expiresIn: '15m' },
        );

        const refreshToken = jwt.sign(
            { id: user.id },
            config.refreshTokenSecret,
            { expiresIn: '7d' },
        );

        const cookieOpt = {
            httpOnly: true,
            secure: false,
            sameSite: 'lax' as const,
            path: '/',
        };

        return res
            .cookie('accessToken', accessToken, {
                ...cookieOpt,
                maxAge: ACCESS_TOKEN_DURATION,
            })
            .cookie('refreshToken', refreshToken, {
                ...cookieOpt,
                maxAge: REFRESH_TOKEN_DURATION,
            })
            .status(200)
            .json({
                success: true,
                message: 'Logged in successfully.',
                user: user,
            });
    } catch (error) {
        const err: AppError = new Error('Account authentication failed');
        return next(err);
    }
};

// @desc    User Logout
// @route   POST /api/auth/logout
// @access  Public
export const handleLogout = async (
    _req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        return res
            .clearCookie('accessToken', {
                httpOnly: true,
                secure: true,
                sameSite: 'none',
            })
            .clearCookie('refreshToken', {
                httpOnly: true,
                secure: true,
                sameSite: 'none',
            })
            .status(200)
            .json({ message: 'User has been logged out.' });
    } catch (error) {
        const err: AppError = new Error('Failed to logout account');
        return next(err);
    }
};

// @desc    Check auth status
// @route   GET /api/auth/status
// @access  Private
export const sessionStatus = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const user = req.user as SafeUser;
    const accessToken = req.cookies?.accessToken;
    const isAuthenticated = accessToken ? true : false;

    const findUser = await User.findByPk(user.id, {
        attributes: { exclude: ['password'] }, // exclude password
    });

    if (!findUser) {
        return res.status(200).json({
            isAuthenticated: false,
            user: null,
        });
    }

    try {
        return res.status(200).json({
            isAuthenticated,
            user: findUser.get({ plain: true }),
        });
    } catch (err) {
        const error = new Error('Something went wrong.');
        return next(error);
    }
};

// @desc    Refresh token
// @route   GET /api/auth/status/refresh
// @access  Public
export const refreshSession = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const refreshToken = req.cookies?.refreshToken;

    try {
        if (!refreshToken) {
            const error: AppError = new Error('No refresh token provided');
            error.status = 401;
            return next(error);
        }

        const accessSecret = config.accessTokenSecret;
        const refreshSecret = config.refreshTokenSecret;

        if (!accessSecret || !refreshSecret) {
            throw new Error('JWT secrets are not configured properly.');
        }

        jwt.verify(
            refreshToken,
            config.refreshTokenSecret,
            (err: any, decoded: any) => {
                if (err) {
                    const error: AppError = new Error(
                        'Invalid or expired refresh token',
                    );
                    error.status = 403;
                    return next(error);
                }

                const accessToken = jwt.sign(
                    { id: decoded.id },
                    config.accessTokenSecret,
                    { expiresIn: '15m' },
                );

                return res
                    .cookie('accessToken', accessToken, {
                        httpOnly: true,
                        secure: false,
                        sameSite: 'lax',
                        maxAge: ACCESS_TOKEN_DURATION,
                    })
                    .status(200)
                    .json({
                        success: true,
                        message: 'Access token refreshed successfully.',
                    });
            },
        );
    } catch (error) {
        const err: AppError = new Error('Failed to refresh token');
        return next(err);
    }
};
