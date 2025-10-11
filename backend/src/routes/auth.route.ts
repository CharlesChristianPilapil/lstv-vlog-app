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
router.post(
    '/login',
    passport.authenticate('local', { session: false }),
    handleLogin,
);
router.post('/logout', handleLogout);

router.get('/status', verifyToken, sessionStatus);
router.get('/status/refresh', refreshSession);

export default router;
