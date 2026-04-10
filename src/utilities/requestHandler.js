"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleServerError = handleServerError;
exports.handleError = handleError;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("./response");
const logger_1 = __importDefault(require("./logger"));
const AppError_1 = require("./AppError");
const AppLog_service_1 = require("../services/AppLog.service");
function handleServerError(res, err) {
    if (err instanceof Error) {
        const message = `Unable to process request!: ${err.message}`;
        logger_1.default.error(message, { stack: err.stack });
        AppLog_service_1.AppLogService.create({
            level: 'error',
            message: message,
            source: 'handleServerError',
            meta: err.stack ?? undefined
        });
        const response = response_1.ResponseData.error({
            message: 'Unable to process request! Error code 1T33'
        });
        return res.status(http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR).json(response);
    }
    const message = 'Unable to process request! Unknown error';
    logger_1.default.error(message);
    AppLog_service_1.AppLogService.create({
        level: 'error',
        message: message,
        source: 'handleServerError',
        meta: undefined
    });
    const response = response_1.ResponseData.error({ message: 'Unable to process request!' });
    return res.status(http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR).json(response);
}
function handleError(res, err) {
    if (err instanceof AppError_1.AppError) {
        logger_1.default.warn(`[AppError] ${err.statusCode}: ${err.message}`);
        return res.status(err.statusCode).json(response_1.ResponseData.error({ message: err.message }));
    }
    return handleServerError(res, err);
}
