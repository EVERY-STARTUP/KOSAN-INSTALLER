"use strict";
/**
 * @swagger
 * tags:
 *   name: PROPERTIES
 *   description: Property management (per user)
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     Property:
 *       type: object
 *       properties:
 *         id:
 *           type: number
 *           example: 1
 *         userId:
 *           type: number
 *           example: 1
 *         name:
 *           type: string
 *           example: Kost Melati
 *         address:
 *           type: string
 *           example: Jl. Melati No. 12, Bandung
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 */
/**
 * @swagger
 * /api/v1/properties:
 *   post:
 *     summary: Create new property
 *     description: Create a property for authenticated user (userId taken from token)
 *     tags: [PROPERTIES]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *             properties:
 *               name:
 *                 type: string
 *                 example: Kost Melati
 *               address:
 *                 type: string
 *                 example: Jl. Melati No. 12, Bandung
 *     responses:
 *       201:
 *         description: Property created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/properties:
 *   get:
 *     summary: Get all properties (current user)
 *     description: Fetch list of properties for authenticated user
 *     tags: [PROPERTIES]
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
 *     responses:
 *       200:
 *         description: Properties fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Property'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/properties:
 *   patch:
 *     summary: Update property
 *     description: Update property data by ID (must belong to authenticated user)
 *     tags: [PROPERTIES]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *             properties:
 *               propertyId:
 *                 type: number
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: Kost Melati (Updated)
 *               address:
 *                 type: string
 *                 example: Jl. Melati No. 99, Bandung
 *     responses:
 *       200:
 *         description: Property updated successfully
 *       404:
 *         description: Property not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/properties/{propertyId}:
 *   delete:
 *     summary: Delete property
 *     description: Soft delete property by ID (must belong to authenticated user)
 *     tags: [PROPERTIES]
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema:
 *           type: number
 *         example: 1
 *     responses:
 *       200:
 *         description: Property deleted successfully
 *       404:
 *         description: Property not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/properties/detail/{propertyId}:
 *   get:
 *     summary: Get property detail
 *     description: Fetch detailed information of a property by ID (must belong to authenticated user)
 *     tags: [PROPERTIES]
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema:
 *           type: number
 *         example: 1
 *     responses:
 *       200:
 *         description: Property detail fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Property'
 *       404:
 *         description: Property not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
