"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAppLog = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const requestHandler_1 = require("../../utilities/requestHandler");
const AppLog_service_1 = require("../../services/AppLog.service");
const createAppLog = async (req, res) => {
    try {
        const payload = req.body;
        await AppLog_service_1.AppLogService.create(payload);
        return res
            .status(http_status_codes_1.StatusCodes.CREATED)
            .json(response_1.ResponseData.success({ message: 'AppLog created successfully' }));
    }
    catch (error) {
        return (0, requestHandler_1.handleError)(res, error);
    }
};
exports.createAppLog = createAppLog;
