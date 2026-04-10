"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePassword = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const requestHandler_1 = require("../../utilities/requestHandler");
const Auth_service_1 = require("../../services/Auth.service");
const updatePassword = async (req, res) => {
    try {
        const payload = req.body;
        await Auth_service_1.AuthService.updatePassword(payload);
        const response = response_1.ResponseData.success({ message: 'Password updated successfully' });
        return res.status(http_status_codes_1.StatusCodes.OK).json(response);
    }
    catch (serverError) {
        return (0, requestHandler_1.handleError)(res, serverError);
    }
};
exports.updatePassword = updatePassword;
