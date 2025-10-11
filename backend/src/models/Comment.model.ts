import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

import User from './User.model';
import Vlog from './Vlog.model';

class Comment extends Model {
    public id!: number;
    public content!: string;
    public userId!: number;
    public vlogId!: string;
    public parentId!: string;
}

Comment.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        content: { type: DataTypes.TEXT('long'), allowNull: false },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: User, key: 'id' },
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        vlogId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: Vlog, key: 'id' },
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        parentId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: { model: 'comments', key: 'id' },
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
    },
    {
        sequelize,
        modelName: 'Comment',
        tableName: 'comments',
        timestamps: true,
    },
);

Vlog.hasMany(Comment, { foreignKey: 'vlogId', as: 'comments' });
Comment.belongsTo(Vlog, { foreignKey: 'vlogId', as: 'vlog' });

User.hasMany(Comment, { foreignKey: 'userId', as: 'comments' });
Comment.belongsTo(User, { foreignKey: 'userId', as: 'author' });

Comment.hasMany(Comment, { foreignKey: 'parentId', as: 'replies' });
Comment.belongsTo(Comment, { foreignKey: 'parentId', as: 'parent' });

export default Comment;
