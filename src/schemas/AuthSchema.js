"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePasswordSchema = exports.registerSchema = exports.loginSchema = void 0;
const zod_1 = require("zod");
exports.loginSchema = zod_1.z.object({
    email: (0, zod_1.email)(),
    password: zod_1.z.string().min(1)
});
exports.registerSchema = zod_1.z.object({
    user: zod_1.z.object({
        name: zod_1.z.string().max(100).min(1),
        email: zod_1.z.string().email().max(100).min(1),
        password: zod_1.z.string().min(6)
    }),
    property: zod_1.z.object({
        name: zod_1.z.string().max(100).min(1),
        address: zod_1.z.string().max(100).min(1)
    })
});
exports.updatePasswordSchema = zod_1.z.object({
    password: zod_1.z.string().min(6),
    email: (0, zod_1.email)()
});
