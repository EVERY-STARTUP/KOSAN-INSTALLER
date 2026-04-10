"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyOtpSchema = exports.requestOtpSchema = void 0;
const zod_1 = require("zod");
exports.requestOtpSchema = zod_1.z.object({
    whatsappNumber: zod_1.z.string().min(10).max(15),
    otpType: zod_1.z.enum(['register', 'reset'])
});
exports.verifyOtpSchema = zod_1.z.object({
    whatsappNumber: zod_1.z.string().min(10).max(15),
    otpCode: zod_1.z.string().max(100),
    otpType: zod_1.z.enum(['register', 'reset'])
});
