"use strict";
/**
 * @swagger
 * components:
 *   schemas:
 *     IRegisterRequest:
 *       type: object
 *       required:
 *         - user
 *         - property
 *       properties:
 *         user:
 *           type: object
 *           required:
 *             - name
 *             - email
 *             - password
 *           properties:
 *             name:
 *               type: string
 *               example: John Doe
 *             email:
 *               type: string
 *               example: admin@mail.com
 *             password:
 *               type: string
 *               example: qwerty
 *         property:
 *           type: object
 *           required:
 *             - name
 *             - address
 *           properties:
 *             name:
 *               type: string
 *               example: Kost Melati
 *             address:
 *               type: string
 *               example: Jl. Melati No. 12, Bandung
 *     ILoginRequest:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *           example: admin@mail.com
 *         password:
 *           type: string
 *           example: qwerty
 */
/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login a user
 *     tags: [AUTH]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ILoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [AUTH]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/IRegisterRequest'
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Invalid input
 */
