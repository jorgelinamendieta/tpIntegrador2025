import express from 'express';
import { check } from 'express-validator';
import ServiciosControlador from '../controladores/serviciosControllers.js';
import autorizarUsuarios from '../middleware/autorizarUsuarios.js';
import { validarCampos } from '../middleware/validarCampos.js';
import passport from 'passport';

const router = express.Router();
const serviciosControlador = new ServiciosControlador();
const rolesListar = [1, 2, 3];
const rolesModificar = [1, 2];

/**
 * @swagger
 * tags:
 *   name: Servicios
 *   description: Gestión de servicios
 */

/**
 * @swagger
 * /servicios:
 *   get:
 *     summary: Listar todos los servicios
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de servicios obtenida correctamente
 */
router.get('/', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolesListar), 
    serviciosControlador.buscarTodos
);

/**
 * @swagger
 * /servicios/{servicio_id}:
 *   get:
 *     summary: Obtener servicio por ID
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: servicio_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio
 *     responses:
 *       200:
 *         description: Servicio obtenido correctamente
 *       404:
 *         description: Servicio no encontrado
 */
router.get('/:servicio_id', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolesListar), 
    serviciosControlador.buscarPorId
);

/**
 * @swagger
 * /servicios:
 *   post:
 *     summary: Crear un nuevo servicio (Admin y Empleado)
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - descripcion
 *               - importe
 *             properties:
 *               descripcion:
 *                 type: string
 *                 example: Sonido profesional
 *               importe:
 *                 type: number
 *                 format: float
 *                 example: 15000.00
 *     responses:
 *       201:
 *         description: Servicio creado correctamente
 *       400:
 *         description: Error de validación
 */
router.post(
    '/',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios(rolesModificar),
    [
        check('descripcion', 'La descripción es obligatoria!').notEmpty(),
        check('importe', 'El importe es obligatorio!').notEmpty().isFloat(),
        validarCampos
    ],
    serviciosControlador.crear
);

/**
 * @swagger
 * /servicios/{servicio_id}:
 *   put:
 *     summary: Actualizar un servicio existente (Admin y Empleado)
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: servicio_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio a actualizar
 *     responses:
 *       200:
 *         description: Servicio actualizado correctamente
 *       404:
 *         description: Servicio no encontrado
 */
router.put('/:servicio_id',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios(rolesModificar),
    serviciosControlador.modificar
);

/**
 * @swagger
 * /servicios/{servicio_id}:
 *   delete:
 *     summary: Eliminar un servicio (Admin y Empleado)
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: servicio_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio a eliminar
 *     responses:
 *       204:
 *         description: Servicio eliminado lógicamente
 *       403:
 *         description: Acceso denegado
 */
router.delete('/:servicio_id',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios(rolesModificar),
    serviciosControlador.eliminar
);

export { router };