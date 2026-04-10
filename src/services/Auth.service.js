"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const http_status_codes_1 = require("http-status-codes");
const sequelize_1 = require("sequelize");
const logger_1 = __importDefault(require("../utilities/logger"));
const AppError_1 = require("../utilities/AppError");
const jwt_1 = require("../utilities/jwt");
const scurePassword_1 = require("../utilities/scurePassword");
const database_1 = require("../configs/database");
const UserModel_1 = require("../models/UserModel");
const PropertyModel_1 = require("../models/PropertyModel");
class AuthService {
    static async loginUser(payload) {
        try {
            const { email, password } = payload;
            const user = await UserModel_1.UserModel.findOne({
                where: {
                    deleted: 0,
                    email
                }
            });
            if (user == null) {
                const message = 'Account not found. Please register first!';
                logger_1.default.info(`Login attempt failed: ${message}`);
                throw AppError_1.AppError.notFound(message);
            }
            const isPasswordValid = (0, scurePassword_1.hashPassword)(password) === user.password;
            if (!isPasswordValid) {
                const message = 'Invalid email numbuer and password combination!';
                logger_1.default.error(`Login attempt failed: ${message}`);
                throw new AppError_1.AppError(message, http_status_codes_1.StatusCodes.UNAUTHORIZED);
            }
            const token = (0, jwt_1.generateAccessToken)({
                userId: user.id,
                role: user.role,
                name: user.name,
                email: user.email
            });
            logger_1.default.info(`User ${user.name} logged in successfully`);
            return {
                accessToken: token,
                refreshToken: ''
            };
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[AuthService] loginUser failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to login', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async register(payload) {
        try {
            await database_1.sequelizeInit.transaction(async (transaction) => {
                const existingUser = await UserModel_1.UserModel.findOne({
                    where: {
                        deleted: { [sequelize_1.Op.eq]: 0 },
                        email: { [sequelize_1.Op.eq]: payload.user.email }
                    },
                    transaction
                });
                if (existingUser != null) {
                    const message = `E-mail ${existingUser.email} sudah terdaftar, gunakan yang lain`;
                    logger_1.default.info(`Registration attempt failed: ${message}`);
                    throw AppError_1.AppError.badRequest(message);
                }
                const userPayload = {
                    name: payload.user.name,
                    email: payload.user.email,
                    password: (0, scurePassword_1.hashPassword)(payload.user.password),
                    role: 'user',
                    onboardingStatus: 'waiting'
                };
                const user = await UserModel_1.UserModel.create(userPayload, { transaction });
                const propertyPayload = {
                    name: payload.property.name,
                    address: payload.property.address,
                    userId: user.id
                };
                await PropertyModel_1.PropertyModel.create(propertyPayload, { transaction });
            });
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[AuthService] registerUser failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to register user', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async updatePassword(payload) {
        try {
            const { password, email } = payload;
            const user = await UserModel_1.UserModel.findOne({
                where: {
                    deleted: 0,
                    email,
                    role: 'user'
                }
            });
            if (user == null) {
                const message = 'User not found!';
                logger_1.default.info('Attempt to update non-existing user');
                throw AppError_1.AppError.notFound(message);
            }
            const updatedData = {
                ...(password && { password: (0, scurePassword_1.hashPassword)(password) })
            };
            await UserModel_1.UserModel.update(updatedData, {
                where: {
                    deleted: { [sequelize_1.Op.eq]: 0 },
                    id: { [sequelize_1.Op.eq]: user.id }
                }
            });
            logger_1.default.info('Password updated successfully');
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[AuthService] updateUserPassword failed: ${String(serviceError)}`);
            throw new AppError_1.AppError('Failed to update password', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
}
exports.AuthService = AuthService;
