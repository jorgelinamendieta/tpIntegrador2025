import express from 'express';
import { check } from 'express-validator';
import SalonesControlador from '../controladores/salonesControllers.js';
import autorizarUsuarios from '../middleware/autorizarUsuarios.js';
import { validarCampos } from '../middleware/validarCampos.js';
import passport from 'passport';

const router = express.Router();
const salonesControlador = new SalonesControlador();
const rolesAdminEmpleado = [1, 2];
const rolesTodos = [1, 2, 3];

/**
 * @swagger
 * tags:
 *   name: Salones
 *   description: Gestión de salones
 */

/**
 * @swagger
 * /salones:
 *   get:
 *     summary: Listar todos los salones
 *     tags: [Salones]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de salones obtenida
 */
router.get('/', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolesTodos), 
    salonesControlador.buscarTodos
);

/**
 * @swagger
 * /salones/{salon_id}:
 *   get:
 *     summary: Obtener un salón por ID
 *     tags: [Salones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: salon_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Salón obtenido
 *       404:
 *         description: Salón no encontrado
 */
router.get('/:salon_id', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolesTodos), 
    salonesControlador.buscarPorID
);

/**
 * @swagger
 * /salones:
 *   post:
 *     summary: Crear un nuevo salón
 *     tags: [Salones]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Salón creado
 *       400:
 *         description: Error de validación
 */
router.post(
    '/',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios(rolesAdminEmpleado),
    [
        check('titulo', 'El título es obligatorio!').notEmpty(),
        check('direccion', 'La dirección es obligatoria!').notEmpty(),
        check('capacidad', 'La capacidad es obligatoria!').notEmpty().isInt(),
        check('importe', 'El importe es obligatorio!').notEmpty().isFloat(),
        validarCampos
    ],
    salonesControlador.crear
);

/**
 * @swagger
 * /salones/{salon_id}:
 *   put:
 *     summary: Actualizar un salón
 *     tags: [Salones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: salon_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Salón actualizado
 *       404:
 *         description: Salón no encontrado
 */
router.put('/:salon_id',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios(rolesAdminEmpleado),
    salonesControlador.modificar
);

/**
 * @swagger
 * /salones/{salon_id}:
 *   delete:
 *     summary: Eliminar un salón (Solo Admin)
 *     tags: [Salones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: salon_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Salón eliminado
 *       403:
 *         description: Acceso denegado
 */
router.delete('/:salon_id',
    passport.authenticate('jwt', { session: false }),
    autorizarUsuarios([1]),
    salonesControlador.eliminar
);

export { router };