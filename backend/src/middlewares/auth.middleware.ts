import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from './error.middleware';
import config from '../config/config';

export const verifyToken = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const token = req.cookies?.accessToken;

    if (!token) {
        const error: AppError = new Error('Not authenticated.');
        error.status = 401;
        return next(error);
    }

    jwt.verify(token, config.accessTokenSecret, (err: any, user: any) => {
        if (err) return res.status(403).json('Invalid token.');
        req.user = user;
        next();
    });
};
