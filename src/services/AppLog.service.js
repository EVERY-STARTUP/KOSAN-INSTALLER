"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppLogService = void 0;
const sequelize_1 = require("sequelize");
const http_status_codes_1 = require("http-status-codes");
const AppLogModel_1 = require("../models/AppLogModel");
const AppError_1 = require("../utilities/AppError");
const pagination_1 = require("../utilities/pagination");
const logger_1 = __importDefault(require("../utilities/logger"));
class AppLogService {
    static async create(payload) {
        console.log(payload);
        try {
            return await AppLogModel_1.AppLogModel.create({
                level: payload.level,
                message: payload.message,
                source: payload.source ?? null,
                meta: payload.meta ?? null
            });
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[LogService] create failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to create log', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async findAll(payload) {
        try {
            const { page = 1, size = 10, level, search, pagination } = payload;
            const pager = new pagination_1.Pagination(page, size);
            const where = {};
            if (level && ['error', 'warn', 'info'].includes(level)) {
                where.level = level;
            }
            if (search && String(search).trim()) {
                const term = `%${String(search).trim()}%`;
                where.message = { [sequelize_1.Op.like]: term };
            }
            const result = await AppLogModel_1.AppLogModel.findAndCountAll({
                where,
                order: [['id', 'DESC']],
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
            logger_1.default.error(`[AppLogService] findAll failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to fetch logs', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
}
exports.AppLogService = AppLogService;
