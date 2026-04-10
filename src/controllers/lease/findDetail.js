"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findDetailLease = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const Lease_service_1 = require("../../services/Lease.service");
const requestHandler_1 = require("../../utilities/requestHandler");
const AppError_1 = require("../../utilities/AppError");
const findDetailLease = async (req, res) => {
    const payload = req.params;
    try {
        const userId = req.jwtPayload?.userId;
        if (userId == null) {
            throw new AppError_1.AppError('Unauthorized', http_status_codes_1.StatusCodes.UNAUTHORIZED);
        }
        const result = await Lease_service_1.LeaseService.findById(userId, payload);
        return res.status(http_status_codes_1.StatusCodes.OK).json(response_1.ResponseData.success({ data: result }));
    }
    catch (serverError) {
        return (0, requestHandler_1.handleError)(res, serverError);
    }
};
exports.findDetailLease = findDetailLease;
