"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOnboardingSchema = exports.updateMyProfileSchema = void 0;
const zod_1 = require("zod");
const JWTPayloadSchema_1 = require("./JWTPayloadSchema");
exports.updateMyProfileSchema = zod_1.z.object({
    name: zod_1.z.string().max(30).optional(),
    email: zod_1.z.string().email().optional(),
    password: zod_1.z.string().max(128).optional()
});
exports.updateOnboardingSchema = zod_1.z.object({
    jwtPayload: JWTPayloadSchema_1.jwtPayloadSchema,
    onboardingStatus: zod_1.z.enum(['waiting', 'completed'])
});
