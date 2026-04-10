"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertyService = void 0;
const http_status_codes_1 = require("http-status-codes");
const sequelize_1 = require("sequelize");
const PropertyModel_1 = require("../models/PropertyModel");
const pagination_1 = require("../utilities/pagination");
const AppError_1 = require("../utilities/AppError");
const logger_1 = __importDefault(require("../utilities/logger"));
class PropertyService {
    static async create(userId, payload) {
        try {
            const existingProperty = await PropertyModel_1.PropertyModel.findOne({
                where: {
                    deleted: 0,
                    userId,
                    name: payload.name
                }
            });
            if (existingProperty) {
                throw AppError_1.AppError.conflict('Property already exists');
            }
            const property = await PropertyModel_1.PropertyModel.create({ ...payload, userId });
            return property;
        }
        catch (error) {
            if (error instanceof AppError_1.AppError)
                throw error;
            logger_1.default.error(`[PropertyService] create failed: ${String(error)}`);
            throw new AppError_1.AppError('Failed to create property', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findAll(userId, payload) {
        try {
            const { page = 1, size = 10, pagination = true, search } = payload;
            const pager = new pagination_1.Pagination(Number(page) || 1, Number(size) || 10);
            const where = { deleted: 0, userId };
            if (search && search.trim().length > 0) {
                Object.assign(where, {
                    [sequelize_1.Op.or]: [
                        { name: { [sequelize_1.Op.like]: `%${search}%` } },
                        { address: { [sequelize_1.Op.like]: `%${search}%` } }
                    ]
                });
            }
            const result = await PropertyModel_1.PropertyModel.findAndCountAll({
                where,
                order: [['id', 'desc']],
                ...(pagination === true && {
                    limit: pager.limit,
                    offset: pager.offset
                })
            });
            return pager.formatData(result);
        }
        catch (error) {
            if (error instanceof AppError_1.AppError)
                throw error;
            logger_1.default.error(`[PropertyService] findAll failed: ${String(error)}`);
            throw new AppError_1.AppError('Failed to fetch properties', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findById(userId, payload) {
        try {
            const property = await PropertyModel_1.PropertyModel.findOne({
                where: { deleted: 0, userId, id: payload.propertyId }
            });
            if (property == null) {
                throw AppError_1.AppError.notFound('Property not found');
            }
            return property;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[PropertyService] findById failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch property', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async update(userId, payload) {
        try {
            const { propertyId, ...updateFields } = payload;
            const [affectedRows] = await PropertyModel_1.PropertyModel.update(updateFields, {
                where: { deleted: 0, userId, id: payload.propertyId }
            });
            if (affectedRows === 0) {
                throw AppError_1.AppError.notFound('Property not found');
            }
            return affectedRows;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[PropertyService] update failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to update property', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async remove(userId, payload) {
        try {
            const property = await PropertyModel_1.PropertyModel.findOne({
                where: { deleted: 0, userId, id: payload.propertyId }
            });
            if (property == null) {
                throw AppError_1.AppError.notFound('Property not found');
            }
            property.deleted = true;
            await property.save();
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[PropertyService] remove failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to delete property', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
}
exports.PropertyService = PropertyService;
