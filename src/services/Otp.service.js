"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtpService = void 0;
const http_status_codes_1 = require("http-status-codes");
const sequelize_1 = require("sequelize");
const crypto_1 = require("crypto");
const redis_1 = __importDefault(require("../configs/redis"));
const UserModel_1 = require("../models/UserModel");
const AppError_1 = require("../utilities/AppError");
const logger_1 = __importDefault(require("../utilities/logger"));
class OtpService {
    static OTP_TTL_MINUTES = 5;
    static buildOtpKey(whatsappNumber, otpType) {
        return `otp:${otpType}:${whatsappNumber}`;
    }
    static generateOtpCode() {
        return String((0, crypto_1.randomInt)(100000, 1000000));
    }
    static async requestOtp(payload) {
        try {
            const existingUser = await UserModel_1.UserModel.findOne({
                where: {
                    deleted: { [sequelize_1.Op.eq]: 0 },
                    email: { [sequelize_1.Op.eq]: payload.whatsappNumber }
                }
            });
            if (payload.otpType === 'reset' && existingUser == null) {
                throw AppError_1.AppError.badRequest(`whatsapp number ${payload.whatsappNumber} is not registered.`);
            }
            if (payload.otpType === 'register' && existingUser != null) {
                throw AppError_1.AppError.badRequest(`whatsapp number ${payload.whatsappNumber} is already registered.`);
            }
            const otpCode = this.generateOtpCode();
            const ttlSeconds = this.OTP_TTL_MINUTES * 60;
            const otpKey = this.buildOtpKey(payload.whatsappNumber, payload.otpType);
            await redis_1.default.setex(otpKey, ttlSeconds, otpCode);
            const message = encodeURIComponent(`*${otpCode}* adalah kode verifikasi Anda.\n\n` +
                `Pengingat keamanan: Untuk memastikan keamanan akun Anda, mohon jangan bagikan informasi apa pun tentang akun Anda kepada siapa pun. kode ini akan expire dalam ${this.OTP_TTL_MINUTES} menit`);
            logger_1.default.info(`[OtpService] OTP prepared: type=${payload.otpType} to=${payload.whatsappNumber}`);
            logger_1.default.debug?.(`[OtpService] encodedMessage=${message}`);
        }
        catch (error) {
            if (error instanceof AppError_1.AppError)
                throw error;
            logger_1.default.error(`[OtpService] requestOtp failed: ${String(error)}`);
            throw new AppError_1.AppError('Failed to request OTP', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
    static async verifyOtp(payload) {
        try {
            const otpKey = this.buildOtpKey(payload.whatsappNumber, payload.otpType);
            const storedOtp = await redis_1.default.get(otpKey);
            if (!storedOtp || storedOtp !== payload.otpCode) {
                throw new AppError_1.AppError('Invalid or expired OTP!', http_status_codes_1.StatusCodes.UNAUTHORIZED);
            }
            await redis_1.default.del(otpKey);
        }
        catch (error) {
            if (error instanceof AppError_1.AppError)
                throw error;
            logger_1.default.error(`[OtpService] verifyOtp failed: ${String(error)}`);
            throw new AppError_1.AppError('Failed to verify OTP', http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
}
exports.OtpService = OtpService;
