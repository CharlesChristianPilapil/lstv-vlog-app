import express from 'express';
import { verifyToken } from '../middlewares/auth.middleware';
import {
    handleViewVlog,
    handleEditVlog,
    handlePostVlog,
    handleDeleteVlog,
    handleGetVlogList,
} from '../controllers/vlog.controller';
import { validate } from '../middlewares/validate.middleware';
import { vlogSchema } from '../schemas/vlog.schema';

const router = express.Router();

router.get('/', verifyToken, handleGetVlogList);

router.post('/', verifyToken, validate(vlogSchema), handlePostVlog);
router.put('/edit/:id', verifyToken, validate(vlogSchema), handleEditVlog);

router.get('/view/:id', verifyToken, handleViewVlog);
router.delete('/delete/:id', verifyToken, handleDeleteVlog);

export default router;
