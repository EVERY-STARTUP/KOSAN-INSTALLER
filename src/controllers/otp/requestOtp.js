"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestOtp = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const requestHandler_1 = require("../../utilities/requestHandler");
const Otp_service_1 = require("../../services/Otp.service");
const requestOtp = async (req, res) => {
    try {
        const payload = req.body;
        await Otp_service_1.OtpService.requestOtp(payload);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json(response_1.ResponseData.success({}));
    }
    catch (serverError) {
        return (0, requestHandler_1.handleError)(res, serverError);
    }
};
exports.requestOtp = requestOtp;
