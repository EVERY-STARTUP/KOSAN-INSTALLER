"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAllAppLogsSchema = exports.createAppLogSchema = void 0;
const zod_1 = require("zod");
exports.createAppLogSchema = zod_1.z.object({
    level: zod_1.z.enum(['error', 'warn', 'info']),
    message: zod_1.z.string().min(1),
    source: zod_1.z.string().max(255).optional(),
    meta: zod_1.z.string().optional()
});
exports.findAllAppLogsSchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    size: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    level: zod_1.z.union([zod_1.z.enum(['error', 'warn', 'info']), zod_1.z.literal('')]).optional(),
    search: zod_1.z
        .union([zod_1.z.string(), zod_1.z.literal('')])
        .optional()
        .transform((v) => (v === '' ? undefined : v)),
    pagination: zod_1.z
        .string()
        .optional()
        .transform((v) => v === 'true')
});
