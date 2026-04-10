"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaseService = void 0;
const http_status_codes_1 = require("http-status-codes");
const sequelize_1 = require("sequelize");
const LeaseModel_1 = require("../models/LeaseModel");
const pagination_1 = require("../utilities/pagination");
const AppError_1 = require("../utilities/AppError");
const logger_1 = __importDefault(require("../utilities/logger"));
const RoomModel_1 = require("../models/RoomModel");
const ResidentModel_1 = require("../models/ResidentModel");
const PropertyModel_1 = require("../models/PropertyModel");
const database_1 = require("../configs/database");
class LeaseService {
    static async create(userId, payload) {
        try {
            await database_1.sequelizeInit.transaction(async (transaction) => {
                if (payload.endDate != null && payload.endDate < payload.startDate) {
                    throw AppError_1.AppError.badRequest('endDate must be greater than or equal to startDate');
                }
                const existingLease = await LeaseModel_1.LeaseModel.findOne({
                    where: {
                        deleted: 0,
                        userId,
                        propertyId: payload.propertyId,
                        residentId: payload.residentId,
                        roomId: payload.roomId
                    },
                    transaction
                });
                if (existingLease) {
                    throw AppError_1.AppError.conflict('Data sewa sudah ada');
                }
                const createData = {
                    userId,
                    propertyId: payload.propertyId,
                    residentId: payload.residentId,
                    roomId: payload.roomId,
                    startDate: payload.startDate,
                    endDate: payload.endDate ?? null,
                    monthlyPrice: payload.monthlyPrice,
                    dueDay: payload.dueDay,
                    status: payload.status ?? 'ACTIVE'
                };
                await LeaseModel_1.LeaseModel.create(createData, { transaction });
                const [affectedRows] = await RoomModel_1.RoomModel.update({ status: 'OCCUPIED' }, { where: { deleted: 0, userId, id: payload.roomId }, transaction });
                if (affectedRows === 0) {
                    throw AppError_1.AppError.notFound('Room not found');
                }
            });
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[LeaseService] create failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to create lease', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findAll(userId, payload) {
        try {
            const { page = 1, size = 10, pagination = true, search, status, propertyId, residentId, roomId, startDate, endDate } = payload;
            const pager = new pagination_1.Pagination(Number(page) || 1, Number(size) || 10);
            const where = { deleted: 0, userId };
            if (status) {
                where.status = status;
            }
            if (propertyId) {
                where.propertyId = propertyId;
            }
            if (residentId) {
                where.residentId = residentId;
            }
            if (roomId) {
                where.roomId = roomId;
            }
            if (startDate) {
                where.startDate = startDate;
            }
            if (endDate) {
                where.endDate = endDate;
            }
            if (search && String(search).trim()) {
                const term = `%${String(search).trim()}%`;
                where[sequelize_1.Op.or] = [
                    { propertyId: { [sequelize_1.Op.like]: term } },
                    { residentId: { [sequelize_1.Op.like]: term } },
                    { roomId: { [sequelize_1.Op.like]: term } }
                ];
            }
            const result = await LeaseModel_1.LeaseModel.findAndCountAll({
                where,
                include: [
                    { model: PropertyModel_1.PropertyModel, as: 'property' },
                    { model: ResidentModel_1.ResidentModel, as: 'resident' },
                    { model: RoomModel_1.RoomModel, as: 'room' }
                ],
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
            logger_1.default.error(`[LeaseService] findAll failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch leases', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findById(userId, payload) {
        try {
            const lease = await LeaseModel_1.LeaseModel.findOne({
                where: { deleted: 0, userId, id: payload.leaseId }
            });
            if (lease == null) {
                throw AppError_1.AppError.notFound('Lease not found');
            }
            return lease;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[LeaseService] findById failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch lease', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async update(userId, payload) {
        try {
            if (payload.startDate != null &&
                payload.endDate != null &&
                payload.endDate < payload.startDate) {
                throw AppError_1.AppError.badRequest('endDate must be greater than or equal to startDate');
            }
            const { id, ...updateFields } = payload;
            const [affectedRows] = await LeaseModel_1.LeaseModel.update(updateFields, {
                where: { deleted: 0, userId, id: payload.leaseId }
            });
            if (affectedRows === 0) {
                throw AppError_1.AppError.notFound('Lease not found');
            }
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[LeaseService] update failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to update lease', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async remove(userId, payload) {
        try {
            await database_1.sequelizeInit.transaction(async (transaction) => {
                const lease = await LeaseModel_1.LeaseModel.findOne({
                    where: { deleted: 0, userId, id: payload.leaseId },
                    transaction
                });
                if (lease == null) {
                    throw AppError_1.AppError.notFound('Lease not found');
                }
                lease.deleted = true;
                await lease.save({ transaction });
                const [affectedRows] = await RoomModel_1.RoomModel.update({ status: 'AVAILABLE' }, { where: { deleted: 0, userId, id: lease.roomId }, transaction: transaction });
                if (affectedRows === 0) {
                    throw AppError_1.AppError.notFound('Room not found');
                }
            });
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[LeaseService] remove failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to delete lease', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
}
exports.LeaseService = LeaseService;
