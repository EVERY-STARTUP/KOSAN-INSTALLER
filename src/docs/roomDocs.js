"use strict";
/**
 * @swagger
 * tags:
 *   name: ROOMS
 *   description: Room management (per user, per property)
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     Room:
 *       type: object
 *       properties:
 *         id:
 *           type: number
 *           example: 1
 *         userId:
 *           type: number
 *           example: 1
 *         propertyId:
 *           type: number
 *           example: 2f4a2c63-4b6a-4c1d-9c2f-2f2e6c5a8e11
 *         name:
 *           type: string
 *           example: A-01
 *         price:
 *           type: number
 *           example: 1500000
 *         status:
 *           type: string
 *           enum: [AVAILABLE, OCCUPIED, MAINTENANCE]
 *           example: AVAILABLE
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 */
/**
 * @swagger
 * /api/v1/rooms:
 *   post:
 *     summary: Create new room
 *     description: Create a room for authenticated user (userId taken from token)
 *     tags: [ROOMS]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *               - name
 *               - price
 *               - status
 *             properties:
 *               propertyId:
 *                 type: number
 *                 example: 1
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [AVAILABLE, OCCUPIED, MAINTENANCE]
 *     responses:
 *       201:
 *         description: Room created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/rooms:
 *   get:
 *     summary: Get all rooms (current user)
 *     description: Fetch list of rooms for authenticated user; optionally filter by propertyId and status
 *     tags: [ROOMS]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *       - in: query
 *         name: size
 *         schema:
 *           type: number
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: propertyId
 *         schema:
 *           type: number
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [AVAILABLE, OCCUPIED, MAINTENANCE]
 *     responses:
 *       200:
 *         description: Rooms fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Room'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/rooms:
 *   patch:
 *     summary: Update room
 *     description: Update room data by ID (must belong to authenticated user)
 *     tags: [ROOMS]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - roomId
 *             properties:
 *               roomId:
 *                 type: number
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: A-01
 *               price:
 *                 type: number
 *                 example: 1750000
 *               status:
 *                 type: string
 *                 enum: [AVAILABLE, OCCUPIED, MAINTENANCE]
 *     responses:
 *       200:
 *         description: Room updated successfully
 *       404:
 *         description: Room not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/rooms/{roomId}:
 *   delete:
 *     summary: Delete room
 *     description: Soft delete room by ID (must belong to authenticated user)
 *     tags: [ROOMS]
 *     parameters:
 *       - in: path
 *         name: roomId
 *         required: true
 *         schema:
 *           type: number
 *         example: 1
 *     responses:
 *       200:
 *         description: Room deleted successfully
 *       404:
 *         description: Room not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/rooms/detail/{roomId}:
 *   get:
 *     summary: Get room detail
 *     description: Fetch room detail by ID (must belong to authenticated user)
 *     tags: [ROOMS]
 *     parameters:
 *       - in: path
 *         name: roomId
 *         required: true
 *         schema:
 *           type: number
 *         example: 1
 *     responses:
 *       200:
 *         description: Room detail fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
