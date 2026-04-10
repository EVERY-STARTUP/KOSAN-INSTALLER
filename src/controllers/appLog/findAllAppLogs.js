"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAllAppLogs = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const requestHandler_1 = require("../../utilities/requestHandler");
const AppLog_service_1 = require("../../services/AppLog.service");
const findAllAppLogs = async (req, res) => {
    try {
        const payload = req.query;
        const result = await AppLog_service_1.AppLogService.findAll(payload);
        return res.status(http_status_codes_1.StatusCodes.OK).json(response_1.ResponseData.success({ data: result }));
    }
    catch (error) {
        return (0, requestHandler_1.handleError)(res, error);
    }
};
exports.findAllAppLogs = findAllAppLogs;
