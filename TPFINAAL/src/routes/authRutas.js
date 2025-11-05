import express from 'express';
import AuthController from '../controladores/authControllers.js';
import { check } from 'express-validator';
import { validarCampos } from '../middleware/validarCampos.js';

const router = express.Router();
const authController = new AuthController();

/**
 * @swagger
 * tags:
 *   name: Autenticación
 *   description: Endpoints para login y registro
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Inicia sesión de usuario
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre_usuario
 *               - contrasenia
 *             properties:
 *               nombre_usuario:
 *                 type: string
 *                 format: email
 *                 example: test@usuario.com
 *               contrasenia:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login exitoso
 *       400:
 *         description: Datos inválidos o faltantes
 *       401:
 *         description: Credenciales incorrectas
 */
router.post(
    '/login',
    [
        check('nombre_usuario', 'El correo electrónico es requerido!').notEmpty(),
        check('nombre_usuario', 'Formato de correo inválido!').isEmail(),
        check('contrasenia', 'La contraseña es requerida!').notEmpty(),
        validarCampos
    ],
    authController.login
);

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registra un nuevo cliente
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - apellido
 *               - nombre_usuario
 *               - contrasenia
 *               - celular
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Test
 *               apellido:
 *                 type: string
 *                 example: Usuario
 *               nombre_usuario:
 *                 type: string
 *                 format: email
 *                 example: test@usuario.com
 *               contrasenia:
 *                 type: string
 *                 minLength: 6
 *                 example: password123
 *               celular:
 *                 type: string
 *                 example: "11223344"
 *     responses:
 *       201:
 *         description: Usuario registrado exitosamente
 *       400:
 *         description: Error de validación
 *       500:
 *         description: Error interno del servidor
 */
router.post(
    '/register',
    [
        check('nombre', 'El nombre es requerido').notEmpty(),
        check('apellido', 'El apellido es requerido').notEmpty(),
        check('nombre_usuario', 'El email es requerido').isEmail(),
        check('contrasenia', 'La contraseña debe tener al menos 6 caracteres').isLength({ min: 6 }),
        validarCampos
    ],
    authController.register
);

export { router };