import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import config from './config/config';
import sequelize from './config/database';
// import User from './models/User.model';

const startServer = async () => {
    try {
        await sequelize.sync();
        console.log('✅ Database synced');
        // const users = await User.findAll({
        //     attributes: { exclude: ['password'] },
        // });
        // const plainUsers = users.map((user) => user.get({ plain: true }));
        // console.log(plainUsers);

        app.listen(config.port, () => {
            console.log(`🚀 Server running on http://localhost:${config.port}`);
        });
    } catch (error) {
        console.error('❌ Database sync failed:', error);
    }
};

startServer();
