"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userLogin = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const requestHandler_1 = require("../../utilities/requestHandler");
const Auth_service_1 = require("../../services/Auth.service");
const userLogin = async (req, res) => {
    try {
        const payload = req.body;
        const result = await Auth_service_1.AuthService.loginUser(payload);
        return res.status(http_status_codes_1.StatusCodes.OK).json(response_1.ResponseData.success({ data: result }));
    }
    catch (error) {
        return (0, requestHandler_1.handleError)(res, error);
    }
};
exports.userLogin = userLogin;
