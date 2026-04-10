"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaseModel = void 0;
const sequelize_1 = require("sequelize");
const database_1 = require("../configs/database");
const baseModelFields_1 = require("../interfaces/baseModelFields");
const PropertyModel_1 = require("./PropertyModel");
const ResidentModel_1 = require("./ResidentModel");
const RoomModel_1 = require("./RoomModel");
exports.LeaseModel = database_1.sequelizeInit.define('Lease', {
    ...baseModelFields_1.BaseModelFields,
    userId: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    propertyId: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    residentId: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    roomId: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    startDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false
    },
    endDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true
    },
    monthlyPrice: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    dueDay: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: sequelize_1.DataTypes.ENUM('ACTIVE', 'ENDED', 'OVERDUE'),
        allowNull: false,
        defaultValue: 'ACTIVE'
    }
}, {
    tableName: 'leases',
    timestamps: true,
    paranoid: true,
    underscored: true
});
exports.LeaseModel.belongsTo(PropertyModel_1.PropertyModel, {
    foreignKey: 'propertyId',
    as: 'property',
    targetKey: 'id'
});
exports.LeaseModel.belongsTo(ResidentModel_1.ResidentModel, {
    foreignKey: 'residentId',
    as: 'resident',
    targetKey: 'id'
});
exports.LeaseModel.belongsTo(RoomModel_1.RoomModel, { foreignKey: 'roomId', as: 'room', targetKey: 'id' });
