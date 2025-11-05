import express from 'express';
import { check } from 'express-validator';
import passport from 'passport';
import autorizarUsuarios from '../middleware/autorizarUsuarios.js';
import { validarCampos } from '../middleware/validarCampos.js';
import TurnosControlador from '../controladores/turnosControllers.js';

const router = express.Router();
const turnosControlador = new TurnosControlador();
const rolesListar = [1, 2, 3];
const rolesModificar = [1, 2];

/**
 * @swagger
 * tags:
 *   name: Turnos
 *   description: Gestión de turnos
 */

/**
 * @swagger
 * /turnos:
 *   get:
 *     summary: Listar todos los turnos
 *     tags: [Turnos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de turnos obtenida correctamente
 */
router.get('/', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolesListar), 
    turnosControlador.buscarTodos
);

/**
 * @swagger
 * /turnos/{turno_id}:
 *   get:
 *     summary: Obtener turno por ID
 *     tags: [Turnos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: turno_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del turno
 *     responses:
 *       200:
 *         description: Turno obtenido correctamente
 *       404:
 *         description: Turno no encontrado
 */
router.get('/:turno_id', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolesListar), 
    turnosControlador.buscarPorId
);

/**
 * @swagger
 * /turnos:
 *   post:
 *     summary: Crear un nuevo turno (Admin y Empleado)
 *     tags: [Turnos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orden
 *               - hora_desde
 *               - hora_hasta
 *             properties:
 *               orden:
 *                 type: integer
 *                 example: 1
 *               hora_desde:
 *                 type: string
 *                 format: time
 *                 example: "12:00:00"
 *               hora_hasta:
 *                 type: string
 *                 format: time
 *                 example: "14:00:00"
 *     responses:
 *       201:
 *         description: Turno creado correctamente
 *       400:
 *         description: Error de validación
 */
router.post(
    '/',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios(rolesModificar),
    [
        check('orden', 'El orden es obligatorio!').notEmpty().isInt(),
        check('hora_desde', 'La hora de inicio es obligatoria!').notEmpty(),
        check('hora_hasta', 'La hora de fin es obligatoria!').notEmpty(),
        validarCampos
    ],
    turnosControlador.crear
);

/**
 * @swagger
 * /turnos/{turno_id}:
 *   put:
 *     summary: Actualizar un turno existente (Admin y Empleado)
 *     tags: [Turnos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: turno_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del turno a actualizar
 *     responses:
 *       200:
 *         description: Turno actualizado correctamente
 *       404:
 *         description: Turno no encontrado
 */
router.put('/:turno_id',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios(rolesModificar),
    turnosControlador.modificar
);

/**
 * @swagger
 * /turnos/{turno_id}:
 *   delete:
 *     summary: Eliminar un turno (Admin y Empleado)
 *     tags: [Turnos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: turno_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del turno a eliminar
 *     responses:
 *       204:
 *         description: Turno eliminado lógicamente
 *       403:
 *         description: Acceso denegado
 */
router.delete('/:turno_id',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios(rolesModificar),
    turnosControlador.eliminar
);

export { router };