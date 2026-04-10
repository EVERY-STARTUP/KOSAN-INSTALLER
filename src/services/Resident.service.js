"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResidentService = void 0;
const http_status_codes_1 = require("http-status-codes");
const sequelize_1 = require("sequelize");
const ResidentModel_1 = require("../models/ResidentModel");
const pagination_1 = require("../utilities/pagination");
const AppError_1 = require("../utilities/AppError");
const logger_1 = __importDefault(require("../utilities/logger"));
class ResidentService {
    static async create(userId, payload) {
        try {
            const existingResident = await ResidentModel_1.ResidentModel.findOne({
                where: {
                    deleted: 0,
                    userId,
                    propertyId: payload.propertyId,
                    phone: payload.phone
                }
            });
            if (existingResident) {
                throw AppError_1.AppError.conflict('Resident already exists');
            }
            const resident = await ResidentModel_1.ResidentModel.create({ ...payload, userId });
            return resident;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[ResidentService] create failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to create resident', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findAll(userId, payload) {
        try {
            const { page = 1, size = 10, pagination = true, search, propertyId } = payload;
            const pager = new pagination_1.Pagination(Number(page) || 1, Number(size) || 10);
            const where = { deleted: 0, userId };
            if (propertyId)
                Object.assign(where, { propertyId });
            if (search && search.trim().length > 0) {
                Object.assign(where, {
                    [sequelize_1.Op.or]: [
                        { name: { [sequelize_1.Op.like]: `%${search}%` } },
                        { phone: { [sequelize_1.Op.like]: `%${search}%` } },
                        { email: { [sequelize_1.Op.like]: `%${search}%` } }
                    ]
                });
            }
            const result = await ResidentModel_1.ResidentModel.findAndCountAll({
                where,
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
            logger_1.default.error(`[ResidentService] findAll failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch residents', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findById(userId, payload) {
        try {
            const resident = await ResidentModel_1.ResidentModel.findOne({
                where: { deleted: 0, userId, id: payload.residentId }
            });
            if (resident == null) {
                throw AppError_1.AppError.notFound('Resident not found');
            }
            return resident;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[ResidentService] findById failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch resident', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async update(userId, payload) {
        try {
            const { residentId, ...updateFields } = payload;
            const [affectedRows] = await ResidentModel_1.ResidentModel.update(updateFields, {
                where: { deleted: 0, userId, id: payload.residentId }
            });
            if (affectedRows === 0) {
                throw AppError_1.AppError.notFound('Resident not found');
            }
            return affectedRows;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[ResidentService] update failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to update resident', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async remove(userId, payload) {
        try {
            const resident = await ResidentModel_1.ResidentModel.findOne({
                where: { deleted: 0, userId, id: payload.residentId }
            });
            if (resident == null) {
                throw AppError_1.AppError.notFound('Resident not found');
            }
            resident.deleted = true;
            await resident.save();
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[ResidentService] remove failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to delete resident', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
}
exports.ResidentService = ResidentService;
