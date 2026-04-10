"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomModel = void 0;
const sequelize_1 = require("sequelize");
const database_1 = require("../configs/database");
const baseModelFields_1 = require("../interfaces/baseModelFields");
const PropertyModel_1 = require("./PropertyModel");
exports.RoomModel = database_1.sequelizeInit.define('Rooms', {
    ...baseModelFields_1.BaseModelFields,
    userId: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    propertyId: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    name: {
        type: sequelize_1.DataTypes.STRING(100),
        allowNull: false
    },
    price: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    status: {
        type: sequelize_1.DataTypes.ENUM('AVAILABLE', 'OCCUPIED', 'MAINTENANCE'),
        allowNull: false
    }
}, {
    tableName: 'rooms',
    timestamps: true,
    paranoid: true,
    underscored: true
});
exports.RoomModel.belongsTo(PropertyModel_1.PropertyModel, {
    foreignKey: 'propertyId',
    as: 'property',
    targetKey: 'id'
});
