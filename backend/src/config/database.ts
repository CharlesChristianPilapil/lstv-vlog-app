import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
    dialect: 'sqlite',
    host: './src/db/database.sqlite',
    logging: false,
});

export default sequelize;
