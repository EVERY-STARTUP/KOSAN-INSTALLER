"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAllPropertySchema = exports.removePropertySchema = exports.findDetailPropertySchema = exports.updatePropertySchema = exports.createPropertySchema = void 0;
const zod_1 = require("zod");
exports.createPropertySchema = zod_1.z.object({
    name: zod_1.z.string().max(100).min(1),
    address: zod_1.z.string().max(100).min(1)
});
exports.updatePropertySchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().positive(),
    name: zod_1.z.string().max(100).min(1).optional(),
    address: zod_1.z.string().max(100).min(1).optional()
});
exports.findDetailPropertySchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().positive()
});
exports.removePropertySchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().positive()
});
exports.findAllPropertySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    size: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    search: zod_1.z.string().optional(),
    pagination: zod_1.z
        .string()
        .optional()
        .transform((v) => v === 'true')
});
