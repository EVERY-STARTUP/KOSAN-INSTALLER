"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAllLeaseSchema = exports.removeLeaseSchema = exports.findDetailLeaseSchema = exports.updateLeaseSchema = exports.createLeaseSchema = void 0;
const zod_1 = require("zod");
const leaseStatusSchema = zod_1.z.enum(['ACTIVE', 'ENDED', 'OVERDUE']);
exports.createLeaseSchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().positive(),
    residentId: zod_1.z.coerce.number().int().positive(),
    roomId: zod_1.z.coerce.number().int().positive(),
    startDate: zod_1.z.coerce.date(),
    endDate: zod_1.z.coerce.date().nullable().optional(),
    monthlyPrice: zod_1.z.coerce.number().positive(),
    dueDay: zod_1.z.coerce.number().int().min(1).max(31),
    status: leaseStatusSchema.optional()
});
exports.updateLeaseSchema = zod_1.z.object({
    leaseId: zod_1.z.coerce.number().int().positive(),
    propertyId: zod_1.z.coerce.number().int().positive().optional(),
    residentId: zod_1.z.coerce.number().int().positive().optional(),
    roomId: zod_1.z.coerce.number().int().positive().optional(),
    startDate: zod_1.z.coerce.date().optional(),
    endDate: zod_1.z.coerce.date().nullable().optional(),
    monthlyPrice: zod_1.z.coerce.number().positive().optional(),
    dueDay: zod_1.z.coerce.number().int().min(1).max(31).optional(),
    status: leaseStatusSchema.optional()
});
exports.findDetailLeaseSchema = zod_1.z.object({
    leaseId: zod_1.z.coerce.number().int().positive()
});
exports.removeLeaseSchema = zod_1.z.object({
    leaseId: zod_1.z.coerce.number().int().positive()
});
exports.findAllLeaseSchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    size: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    pagination: zod_1.z
        .string()
        .optional()
        .transform((v) => v === 'true'),
    status: leaseStatusSchema.optional(),
    propertyId: zod_1.z.coerce.number().int().positive().optional(),
    residentId: zod_1.z.coerce.number().int().positive().optional(),
    roomId: zod_1.z.coerce.number().int().positive().optional(),
    startDate: zod_1.z.coerce.date().optional(),
    endDate: zod_1.z.coerce.date().optional(),
    search: zod_1.z.string().optional()
});
