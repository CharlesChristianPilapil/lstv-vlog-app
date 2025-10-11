import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import User from './User.model';

class Vlog extends Model {
    public id!: number;
    public title!: string;
    public description!: string;
    public thumbnail?: string;
    public content!: string;
    public userId!: number;
}

Vlog.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        title: { type: DataTypes.STRING, allowNull: false },
        description: { type: DataTypes.STRING(1000), allowNull: false },
        thumbnail: { type: DataTypes.STRING, allowNull: true },
        content: { type: DataTypes.TEXT('long'), allowNull: false },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: User, key: 'id' },
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
    },
    { sequelize, modelName: 'Vlog', tableName: 'vlogs', timestamps: true },
);

User.hasMany(Vlog, { foreignKey: 'userId', as: 'vlogs' });
Vlog.belongsTo(User, { foreignKey: 'userId', as: 'author' });

export default Vlog;
