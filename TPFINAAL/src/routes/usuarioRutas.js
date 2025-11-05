import express from 'express';
import passport from 'passport';
import { check } from 'express-validator';
import autorizarUsuarios from '../middleware/autorizarUsuarios.js';
import { validarCampos } from '../middleware/validarCampos.js';
import UsuarioControlador from '../controladores/usuarioControllers.js';

const router = express.Router();
const usuariosControlador = new UsuarioControlador();
const rolAdmin = [1];

/**
 * @swagger
 * tags:
 *   name: Usuarios
 *   description: Gestión de usuarios
 */

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Listar usuarios (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida
 *       403:
 *         description: Acceso denegado
 */
router.get('/', passport.authenticate('jwt', { session: false }), autorizarUsuarios(rolAdmin), usuariosControlador.buscarTodos);

/**
 * @swagger
 * /usuarios/{usuario_id}:
 *   get:
 *     summary: Obtener un usuario por ID (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: usuario_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario obtenido
 *       404:
 *         description: Usuario no encontrado
 */
router.get('/:usuario_id', passport.authenticate('jwt', { session: false }), autorizarUsuarios(rolAdmin), usuariosControlador.buscarPorId);

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Crear nuevo usuario (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Usuario creado
 *       400:
 *         description: Error de validación
 *       409:
 *         description: Nombre de usuario ya existe
 */

/**
 * @swagger
 * /usuarios/clientes:
 *   get:
 *     summary: Listar solo clientes (Empleados y Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de clientes obtenida
 */
router.get('/clientes', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios([1, 2]), 
    usuariosControlador.buscarClientes
);
router.post(
    '/', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolAdmin), 
    [
        check('nombre', 'El nombre es obligatorio.').notEmpty(),
        check('apellido', 'El apellido es obligatorio.').notEmpty(),
        check('nombre_usuario', 'El email es obligatorio').isEmail(),
        check('contrasenia', 'La contraseña debe tener al menos 6 caracteres.').isLength({ min: 6 }),
        check('tipo_usuario', 'El tipo de usuario es obligatorio').isInt().isIn([1, 2, 3]),
        validarCampos
    ],
    usuariosControlador.crear
);

/**
 * @swagger
 * /usuarios/{usuario_id}:
 *   put:
 *     summary: Actualizar usuario (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: usuario_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *       404:
 *         description: Usuario no encontrado
 */
router.put('/:usuario_id', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolAdmin),
    usuariosControlador.modificar
);

/**
 * @swagger
 * /usuarios/{usuario_id}:
 *   delete:
 *     summary: Eliminar usuario (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: usuario_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Usuario eliminado
 *       403:
 *         description: Acceso denegado
 */
router.delete('/:usuario_id', 
    passport.authenticate('jwt', { session: false }), 
    autorizarUsuarios(rolAdmin),
    usuariosControlador.eliminar
);

export { router };