import express from 'express';
import {
    handleLogin,
    handleLogout,
    handleRegister,
    refreshSession,
    sessionStatus,
} from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import { registerSchema } from '../schemas/auth.schema';
import passport from '../strategies/local-strategy';
import { verifyToken } from '../middlewares/auth.middleware';

const router = express.Router();

router.post('/register', validate(registerSchema), handleRegister);
router.post('/login', (req, res, next) =>
    passport.authenticate(
        'local',
        { session: false },
        (err: any, user: any, info: any) => {
            if (err) return next(err);
            if (!user) {
                return res.status(401).json({
                    ...info,
                    success: false,
                });
            }
            req.user = user;
            return handleLogin(req, res, next);
        },
    )(req, res, next),
);

router.post('/logout', handleLogout);

router.get('/status', verifyToken, sessionStatus);
router.get('/status/refresh', refreshSession);

export default router;
