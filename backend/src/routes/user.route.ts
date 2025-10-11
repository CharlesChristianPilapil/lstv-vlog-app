import express from 'express';
import { verifyToken } from '../middlewares/auth.middleware';
import {
    handleGetUserDetails,
    handleUpdateProfile,
} from '../controllers/user.controller';

const router = express.Router();

router.get('/:id', verifyToken, handleGetUserDetails);
router.put('/', verifyToken, handleUpdateProfile);

export default router;
