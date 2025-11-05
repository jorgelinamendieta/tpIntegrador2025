import express from 'express';
import passport from 'passport';
import autorizarUsuarios from '../middleware/autorizarUsuarios.js';
import InformesControlador from '../controladores/informesControllers.js';

const router = express.Router();
const informesControlador = new InformesControlador();

const rolAdmin = [1];
const rolesAdminEmpleado = [1, 2];

/**
 * @swagger
 * tags:
 *   name: Informes
 *   description: Reportes y estadísticas del sistema
 */

router.use(passport.authenticate('jwt', { session: false }));

/**
 * @swagger
 * /informes/reservas:
 *   get:
 *     summary: Generar informe de reservas
 *     tags: [Informes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: formato
 *         required: true
 *         schema:
 *           type: string
 *           enum: [pdf, csv]
 *         description: El formato deseado para el reporte
 *     responses:
 *       200:
 *         description: Informe generado exitosamente
 *       400:
 *         description: Formato no válido
 */
router.get('/reservas', 
    autorizarUsuarios(rolesAdminEmpleado),
    informesControlador.informeReservas
);

/**
 * @swagger
 * /informes/estadisticas:
 *   get:
 *     summary: Obtiene estadísticas de Stored Procedures
 *     tags: [Informes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Estadísticas generadas
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 estado:
 *                   type: string
 *                   example: exito
 *                 datos:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       salon:
 *                         type: string
 *                         example: "Salón Principal"
 *                       cantidad_reservas:
 *                         type: integer
 *                         example: 5
 */
router.get('/estadisticas',
    autorizarUsuarios(rolAdmin),
    informesControlador.obtenerEstadisticas
);

export { router };