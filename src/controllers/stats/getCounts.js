"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCounts = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const Stats_service_1 = require("../../services/Stats.service");
const requestHandler_1 = require("../../utilities/requestHandler");
const AppError_1 = require("../../utilities/AppError");
const getCounts = async (req, res) => {
    try {
        const userId = req.jwtPayload?.userId;
        const payload = req.query;
        if (!userId) {
            throw new AppError_1.AppError('Unauthorized', http_status_codes_1.StatusCodes.UNAUTHORIZED);
        }
        const result = await Stats_service_1.StatsService.getCounts(userId, payload);
        return res.status(http_status_codes_1.StatusCodes.OK).json(response_1.ResponseData.success({ data: result }));
    }
    catch (serverError) {
        return (0, requestHandler_1.handleError)(res, serverError);
    }
};
exports.getCounts = getCounts;
