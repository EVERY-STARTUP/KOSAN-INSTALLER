"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatsService = void 0;
const http_status_codes_1 = require("http-status-codes");
const AppLogModel_1 = require("../models/AppLogModel");
const UserModel_1 = require("../models/UserModel");
const AppError_1 = require("../utilities/AppError");
const logger_1 = __importDefault(require("../utilities/logger"));
const PropertyModel_1 = require("../models/PropertyModel");
const RoomModel_1 = require("../models/RoomModel");
const ResidentModel_1 = require("../models/ResidentModel");
const LeaseModel_1 = require("../models/LeaseModel");
class StatsService {
    static async getCounts(userId, payload) {
        try {
            const [users, appLogs, properties, rooms, residents, leases] = await Promise.all([
                UserModel_1.UserModel.count(),
                AppLogModel_1.AppLogModel.count(),
                PropertyModel_1.PropertyModel.count({ where: { deleted: 0, userId } }),
                RoomModel_1.RoomModel.count({
                    where: { deleted: 0, userId, propertyId: payload.propertyId }
                }),
                ResidentModel_1.ResidentModel.count({
                    where: { deleted: 0, userId, propertyId: payload.propertyId }
                }),
                LeaseModel_1.LeaseModel.count({
                    where: { deleted: 0, userId, propertyId: payload.propertyId }
                })
            ]);
            return {
                users,
                appLogs,
                properties,
                rooms,
                residents,
                leases
            };
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[StatsService] getCounts failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch stats counts', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
}
exports.StatsService = StatsService;
