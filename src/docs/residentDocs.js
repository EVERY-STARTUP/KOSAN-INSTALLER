"use strict";
/**
 * @swagger
 * tags:
 *   name: RESIDENTS
 *   description: Resident management (per user, per property)
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     Resident:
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
 *           example: 1
 *         name:
 *           type: string
 *           example: Budi
 *         phone:
 *           type: string
 *           example: 6281234567890
 *         email:
 *           type: string
 *           nullable: true
 *           example: budi@mail.com
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 */
/**
 * @swagger
 * /api/v1/residents:
 *   post:
 *     summary: Create new resident
 *     description: Create a resident for authenticated user (userId taken from token)
 *     tags: [RESIDENTS]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *               - name
 *               - phone
 *             properties:
 *               propertyId:
 *                 type: number
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Resident created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/residents:
 *   get:
 *     summary: Get all residents (current user)
 *     description: Fetch list of residents for authenticated user; optionally filter by propertyId
 *     tags: [RESIDENTS]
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
 *     responses:
 *       200:
 *         description: Residents fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Resident'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/residents:
 *   patch:
 *     summary: Update resident
 *     description: Update resident data by ID (must belong to authenticated user)
 *     tags: [RESIDENTS]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - residentId
 *             properties:
 *               residentId:
 *                 type: number
 *                 example: 1
 *               propertyId:
 *                 type: number
 *                 example: 1
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Resident updated successfully
 *       404:
 *         description: Resident not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/residents/{residentId}:
 *   delete:
 *     summary: Delete resident
 *     description: Soft delete resident by ID (must belong to authenticated user)
 *     tags: [RESIDENTS]
 *     parameters:
 *       - in: path
 *         name: residentId
 *         required: true
 *         schema:
 *           type: number
 *         example: 1
 *     responses:
 *       200:
 *         description: Resident deleted successfully
 *       404:
 *         description: Resident not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/residents/detail/{residentId}:
 *   get:
 *     summary: Get resident detail
 *     description: Fetch resident detail by ID (must belong to authenticated user)
 *     tags: [RESIDENTS]
 *     parameters:
 *       - in: path
 *         name: residentId
 *         required: true
 *         schema:
 *           type: number
 *         example: 1
 *     responses:
 *       200:
 *         description: Resident detail fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Resident'
 *       404:
 *         description: Resident not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
