"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAllRoomSchema = exports.removeRoomSchema = exports.findDetailRoomSchema = exports.updateRoomSchema = exports.createRoomSchema = void 0;
const zod_1 = require("zod");
const roomStatusSchema = zod_1.z.enum(['AVAILABLE', 'OCCUPIED', 'MAINTENANCE']);
exports.createRoomSchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().positive(),
    name: zod_1.z.string().max(100).min(1),
    price: zod_1.z.coerce.number().positive(),
    status: roomStatusSchema
});
exports.updateRoomSchema = zod_1.z.object({
    roomId: zod_1.z.coerce.number().int().positive(),
    propertyId: zod_1.z.coerce.number().int().positive().optional(),
    name: zod_1.z.string().max(100).min(1).optional(),
    price: zod_1.z.coerce.number().positive().optional(),
    status: roomStatusSchema.optional()
});
exports.findDetailRoomSchema = zod_1.z.object({
    roomId: zod_1.z.coerce.number().int().positive()
});
exports.removeRoomSchema = zod_1.z.object({
    roomId: zod_1.z.coerce.number().int().positive()
});
exports.findAllRoomSchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    size: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    search: zod_1.z.string().optional(),
    propertyId: zod_1.z.coerce.number().int().positive().optional(),
    status: roomStatusSchema.optional(),
    pagination: zod_1.z
        .string()
        .optional()
        .transform((v) => v === 'true')
});
