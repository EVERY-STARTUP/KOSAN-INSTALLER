"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeRoom = void 0;
const http_status_codes_1 = require("http-status-codes");
const response_1 = require("../../utilities/response");
const Room_service_1 = require("../../services/Room.service");
const requestHandler_1 = require("../../utilities/requestHandler");
const AppError_1 = require("../../utilities/AppError");
const removeRoom = async (req, res) => {
    try {
        const payload = req.params;
        const userId = req.jwtPayload?.userId;
        if (userId == null) {
            throw new AppError_1.AppError('Unauthorized', http_status_codes_1.StatusCodes.UNAUTHORIZED);
        }
        await Room_service_1.RoomService.remove(userId, payload);
        return res
            .status(http_status_codes_1.StatusCodes.OK)
            .json(response_1.ResponseData.success({ message: 'Room deleted successfully' }));
    }
    catch (serverError) {
        return (0, requestHandler_1.handleError)(res, serverError);
    }
};
exports.removeRoom = removeRoom;
