"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppLogModel = void 0;
const sequelize_1 = require("sequelize");
const database_1 = require("../configs/database");
const baseModelFields_1 = require("../interfaces/baseModelFields");
exports.AppLogModel = database_1.sequelizeInit.define('AppLog', {
    ...baseModelFields_1.BaseModelFields,
    level: {
        type: sequelize_1.DataTypes.ENUM('error', 'warn', 'info'),
        allowNull: false
    },
    message: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false
    },
    source: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true
    },
    meta: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'app_logs',
    timestamps: true,
    paranoid: true,
    underscored: true
});
