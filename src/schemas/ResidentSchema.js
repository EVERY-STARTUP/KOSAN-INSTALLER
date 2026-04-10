"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAllResidentSchema = exports.removeResidentSchema = exports.findDetailResidentSchema = exports.updateResidentSchema = exports.createResidentSchema = void 0;
const zod_1 = require("zod");
exports.createResidentSchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().positive(),
    name: zod_1.z.string().max(100).min(1),
    phone: zod_1.z.string().max(100).min(1),
    email: zod_1.z.string().email().max(100).nullable().optional()
});
exports.updateResidentSchema = zod_1.z.object({
    residentId: zod_1.z.coerce.number().int().positive(),
    propertyId: zod_1.z.coerce.number().int().positive().optional(),
    name: zod_1.z.string().max(100).min(1).optional(),
    phone: zod_1.z.string().max(100).min(1).optional(),
    email: zod_1.z.string().email().max(100).nullable().optional()
});
exports.findDetailResidentSchema = zod_1.z.object({
    residentId: zod_1.z.coerce.number().int().positive()
});
exports.removeResidentSchema = zod_1.z.object({
    residentId: zod_1.z.coerce.number().int().positive()
});
exports.findAllResidentSchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    size: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    search: zod_1.z.string().optional(),
    propertyId: zod_1.z.coerce.number().int().positive().optional(),
    pagination: zod_1.z
        .string()
        .optional()
        .transform((v) => v === 'true')
});
