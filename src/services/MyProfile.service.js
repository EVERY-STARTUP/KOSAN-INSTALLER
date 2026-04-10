"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyProfileService = void 0;
const crypto_1 = require("crypto");
const UserModel_1 = require("../models/UserModel");
const AppError_1 = require("../utilities/AppError");
const appConfig_1 = require("../configs/appConfig");
const logger_1 = __importDefault(require("../utilities/logger"));
class MyProfileService {
    static async findByUserId(userId) {
        try {
            const user = await UserModel_1.UserModel.findOne({
                where: { deleted: 0, id: userId },
                attributes: ['name', 'email', 'onboardingStatus', 'createdAt', 'updatedAt']
            });
            if (user == null) {
                throw AppError_1.AppError.notFound('User not found');
            }
            return user;
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[MyProfileService] findByUserId failed: ${String(serviceError)}`);
            throw AppError_1.AppError.badRequest('Failed to fetch profile');
        }
    }
    static async updateProfile(userId, payload) {
        try {
            if (payload.email != null && payload.email !== '') {
                const existing = await UserModel_1.UserModel.findOne({
                    where: { deleted: 0, email: payload.email }
                });
                if (existing != null && existing.id !== userId) {
                    throw AppError_1.AppError.conflict('Email already in use');
                }
            }
            const updateData = {};
            if (payload.name != null && payload.name.length > 0) {
                updateData.name = payload.name;
            }
            if (payload.email != null && payload.email.length > 0) {
                updateData.email = payload.email;
            }
            if (payload.password != null && payload.password.length > 0) {
                const secret = appConfig_1.appConfigs.secret.passwordEncryption ?? '';
                updateData.password = (0, crypto_1.createHash)('sha1')
                    .update(payload.password + secret)
                    .digest('hex');
            }
            if (Object.keys(updateData).length === 0) {
                return;
            }
            const [affectedRows] = await UserModel_1.UserModel.update(updateData, {
                where: { deleted: 0, id: userId }
            });
            if (affectedRows === 0) {
                throw AppError_1.AppError.notFound('User not found');
            }
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[MyProfileService] updateProfile failed: ${String(serviceError)}`);
            throw AppError_1.AppError.badRequest('Failed to update profile');
        }
    }
    static async updateOnboardingStatus(userId, payload) {
        try {
            const [affectedRows] = await UserModel_1.UserModel.update({ onboardingStatus: payload.onboardingStatus }, { where: { deleted: 0, id: userId } });
            if (affectedRows === 0) {
                throw AppError_1.AppError.notFound('User not found');
            }
        }
        catch (serviceError) {
            if (serviceError instanceof AppError_1.AppError)
                throw serviceError;
            logger_1.default.error(`[MyProfileService] updateOnboardingStatus failed: ${String(serviceError)}`);
            throw AppError_1.AppError.badRequest('Failed to update onboarding status');
        }
    }
}
exports.MyProfileService = MyProfileService;
