import express from 'express';
import {
    handleCommentList,
    handleDeleteComment,
    handleEditComment,
    handlePostComment,
} from '../controllers/comment.controller';
import { verifyToken } from '../middlewares/auth.middleware';

const router = express.Router();

router.get('/:vlogId/comments', verifyToken, handleCommentList);
router.post('/:vlogId/comment', verifyToken, handlePostComment);
router.delete('/comment/:commentId', verifyToken, handleDeleteComment);
router.put('/comment/:commentId', verifyToken, handleEditComment);

export default router;
