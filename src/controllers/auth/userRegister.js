"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRegister = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const requestHandler_1 = require("../../utilities/requestHandler");
const Auth_service_1 = require("../../services/Auth.service");
const userRegister = async (req, res) => {
    try {
        const payload = req.body;
        await Auth_service_1.AuthService.register(payload);
        return res
            .status(http_status_codes_1.StatusCodes.CREATED)
            .json(response_1.ResponseData.success({ message: 'Registration successful' }));
    }
    catch (error) {
        return (0, requestHandler_1.handleError)(res, error);
    }
};
exports.userRegister = userRegister;
