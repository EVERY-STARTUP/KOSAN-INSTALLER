"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findMyProfile = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const requestHandler_1 = require("../../utilities/requestHandler");
const MyProfile_service_1 = require("../../services/MyProfile.service");
const AppError_1 = require("../../utilities/AppError");
const findMyProfile = async (req, res) => {
    try {
        const userId = req.jwtPayload?.userId;
        if (userId == null) {
            throw new AppError_1.AppError('Unauthorized', http_status_codes_1.StatusCodes.UNAUTHORIZED);
        }
        const result = await MyProfile_service_1.MyProfileService.findByUserId(userId);
        return res.status(http_status_codes_1.StatusCodes.OK).json(response_1.ResponseData.success({ data: result }));
    }
    catch (err) {
        return (0, requestHandler_1.handleError)(res, err);
    }
};
exports.findMyProfile = findMyProfile;
