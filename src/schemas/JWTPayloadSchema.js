"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtPayloadSchema = void 0;
const zod_1 = require("zod");
exports.jwtPayloadSchema = zod_1.z.object({
    userId: zod_1.z.number().optional(),
    role: zod_1.z.enum(['user', 'admin', 'superAdmin']).optional(),
    name: zod_1.z.string().optional(),
    email: zod_1.z.string().optional(),
    iat: zod_1.z.unknown().optional()
});
