import express, { Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import passport from 'passport';

import authRoute from './routes/auth.route';
import userRoute from './routes/user.route';
import vlogRoute from './routes/vlog.route';
import commentRoute from './routes/comment.route';

import { errorHandler, notFoundHandler } from './middlewares/error.middleware';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
    cors({
        origin: [
            'http://localhost:5173',
            'http://localhost:5174',
            'http://localhost:5175',
            'http://localhost:4173',
        ],
        credentials: true,
    }),
);

app.use(cookieParser());
app.use(passport.initialize());

app.use('/api/auth', authRoute);
app.use('/api/user', userRoute);
app.use('/api/vlog', vlogRoute);
app.use('/api/vlog', commentRoute);

app.get('/favicon.ico', (_req, res) => res.status(204));
app.get('/', (_req, res: Response, _next) => {
    res.send('Welcome to lstv-vlog-api');
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
