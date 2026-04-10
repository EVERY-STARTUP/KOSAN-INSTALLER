"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomService = void 0;
const http_status_codes_1 = require("http-status-codes");
const sequelize_1 = require("sequelize");
const RoomModel_1 = require("../models/RoomModel");
const pagination_1 = require("../utilities/pagination");
const AppError_1 = require("../utilities/AppError");
const logger_1 = __importDefault(require("../utilities/logger"));
const PropertyModel_1 = require("../models/PropertyModel");
class RoomService {
    static async create(userId, payload) {
        try {
            const existingRoom = await RoomModel_1.RoomModel.findOne({
                where: {
                    deleted: 0,
                    userId,
                    propertyId: payload.propertyId,
                    name: payload.name
                }
            });
            if (existingRoom) {
                throw AppError_1.AppError.conflict('Room already exists');
            }
            const room = await RoomModel_1.RoomModel.create({ ...payload, userId });
            return room;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[RoomService] create failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to create room', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findAll(userId, payload) {
        try {
            const { page = 1, size = 10, pagination = true, search, propertyId, status } = payload;
            const pager = new pagination_1.Pagination(Number(page) || 1, Number(size) || 10);
            const where = { deleted: 0, userId };
            if (propertyId)
                Object.assign(where, { propertyId });
            if (status)
                Object.assign(where, { status });
            if (search && search.trim().length > 0) {
                Object.assign(where, {
                    [sequelize_1.Op.or]: [{ name: { [sequelize_1.Op.like]: `%${search}%` } }]
                });
            }
            const result = await RoomModel_1.RoomModel.findAndCountAll({
                where,
                include: [{ model: PropertyModel_1.PropertyModel, as: 'property' }],
                order: [['id', 'desc']],
                ...(pagination === true && {
                    limit: pager.limit,
                    offset: pager.offset
                })
            });
            return pager.formatData(result);
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[RoomService] findAll failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch rooms', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findById(userId, payload) {
        try {
            const room = await RoomModel_1.RoomModel.findOne({
                where: { deleted: 0, userId, id: payload.roomId }
            });
            if (room == null) {
                throw AppError_1.AppError.notFound('Room not found');
            }
            return room;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[RoomService] findById failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch room', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async update(userId, payload) {
        try {
            const { roomId, ...updateFields } = payload;
            const [affectedRows] = await RoomModel_1.RoomModel.update(updateFields, {
                where: { deleted: 0, userId, id: payload.roomId }
            });
            if (affectedRows === 0) {
                throw AppError_1.AppError.notFound('Room not found');
            }
            return affectedRows;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[RoomService] update failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to update room', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async remove(userId, payload) {
        try {
            const room = await RoomModel_1.RoomModel.findOne({
                where: { deleted: 0, userId, id: payload.roomId }
            });
            if (room == null) {
                throw AppError_1.AppError.notFound('Room not found');
            }
            room.deleted = true;
            await room.save();
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[RoomService] remove failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to delete room', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
}
exports.RoomService = RoomService;
