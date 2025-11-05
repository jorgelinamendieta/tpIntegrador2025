import express from 'express';
import passport from 'passport';
import autorizarUsuarios from '../middleware/autorizarUsuarios.js';
import ReservasControlador from '../controladores/reservasControllers.js';
import { check } from 'express-validator';
import { validarCampos } from '../middleware/validarCampos.js';

const router = express.Router();
const reservasControlador = new ReservasControlador();
const rolesAdminEmpleado = [1, 2];
const rolAdmin = [1];
const rolesClienteAdmin = [1, 3];

/**
 * @swagger
 * tags:
 *   name: Reservas
 *   description: Gestión de reservas
 */

/**
 * @swagger
 * /reservas:
 *   get:
 *     summary: Listar todas las reservas (Admin y Empleado)
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de reservas obtenida
 */
router.get('/', autorizarUsuarios(rolesAdminEmpleado), reservasControlador.buscarTodos);

/**
 * @swagger
 * /reservas/{reserva_id}:
 *   get:
 *     summary: Obtener reserva por ID
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reserva_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la reserva
 *     responses:
 *       200:
 *         description: Reserva obtenida
 *       404:
 *         description: Reserva no encontrada
 */
router.get('/:reserva_id', autorizarUsuarios([1, 2, 3]), reservasControlador.buscarPorId);

/**
 * @swagger
 * /reservas:
 *   post:
 *     summary: Crear nueva reserva
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Reserva creada
 *       400:
 *         description: Datos inválidos
 */
router.post('/',
    autorizarUsuarios(rolesClienteAdmin),
    reservasControlador.crear);

/**
 * @swagger
 * /reservas/{reserva_id}:
 *   put:
 *     summary: Modificar reserva (Solo Admin)
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reserva_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reserva modificada
 *       403:
 *         description: Acceso denegado
 *       404:
 *         description: Reserva no encontrada
 */
router.put('/:reserva_id',
    autorizarUsuarios(rolAdmin), 
    reservasControlador.modificar);

/**
 * @swagger
 * /reservas/{reserva_id}:
 *   delete:
 *     summary: Eliminar reserva (Solo Admin)
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reserva_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Reserva eliminada
 *       403:
 *         description: Acceso denegado
 */
router.delete('/:reserva_id',
    autorizarUsuarios(rolAdmin),
    reservasControlador.eliminar);

export { router };