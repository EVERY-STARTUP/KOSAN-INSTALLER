"use strict";
/**
 * @swagger
 * tags:
 *   name: LEASES
 *   description: Lease management (per user)
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     Lease:
 *       type: object
 *       properties:
 *         id:
 *           type: number
 *           example: 10
 *         userId:
 *           type: number
 *           example: 1
 *         propertyId:
 *           type: number
 *           example: 1
 *         residentId:
 *           type: number
 *           example: 12
 *         roomId:
 *           type: number
 *           example: 3
 *         startDate:
 *           type: string
 *           format: date-time
 *         endDate:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         monthlyPrice:
 *           type: number
 *           example: 1500000
 *         dueDay:
 *           type: number
 *           example: 5
 *         status:
 *           type: string
 *           enum: [ACTIVE, ENDED, OVERDUE]
 *           example: ACTIVE
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 */
/**
 * @swagger
 * /api/v1/leases:
 *   post:
 *     summary: Create new lease
 *     description: Create a lease for authenticated user (userId taken from token)
 *     tags: [LEASES]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *               - residentId
 *               - roomId
 *               - startDate
 *               - monthlyPrice
 *               - dueDay
 *             properties:
 *               propertyId:
 *                 type: number
 *                 example: 1
 *               residentId:
 *                 type: number
 *               roomId:
 *                 type: number
 *                 example: 1
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *               monthlyPrice:
 *                 type: number
 *               dueDay:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, ENDED, OVERDUE]
 *     responses:
 *       201:
 *         description: Lease created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/leases:
 *   get:
 *     summary: Get all leases (current user)
 *     description: Fetch list of leases for authenticated user
 *     tags: [LEASES]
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
 *         name: status
 *         schema:
 *           type: string
 *           enum: [ACTIVE, ENDED, OVERDUE]
 *       - in: query
 *         name: propertyId
 *         schema:
 *           type: string
 *       - in: query
 *         name: residentId
 *         schema:
 *           type: number
 *       - in: query
 *         name: roomId
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Leases fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Lease'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/leases:
 *   patch:
 *     summary: Update lease
 *     description: Update lease data by ID (must belong to authenticated user)
 *     tags: [LEASES]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - leaseId
 *             properties:
 *               leaseId:
 *                 type: number
 *                 example: 10
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *               monthlyPrice:
 *                 type: number
 *               dueDay:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, ENDED, OVERDUE]
 *     responses:
 *       200:
 *         description: Lease updated successfully
 *       404:
 *         description: Lease not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/leases/{leaseId}:
 *   delete:
 *     summary: Delete lease
 *     description: Soft delete lease by ID (must belong to authenticated user)
 *     tags: [LEASES]
 *     parameters:
 *       - in: path
 *         name: leaseId
 *         required: true
 *         schema:
 *           type: number
 *         example: 10
 *     responses:
 *       200:
 *         description: Lease deleted successfully
 *       404:
 *         description: Lease not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
/**
 * @swagger
 * /api/v1/leases/detail/{leaseId}:
 *   get:
 *     summary: Get lease detail
 *     description: Fetch detailed information of a lease by ID (must belong to authenticated user)
 *     tags: [LEASES]
 *     parameters:
 *       - in: path
 *         name: leaseId
 *         required: true
 *         schema:
 *           type: number
 *         example: 10
 *     responses:
 *       200:
 *         description: Lease detail fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lease'
 *       404:
 *         description: Lease not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
