import UsuariosService from '../servicios/usuariosService.js';

export default class UsuarioControlador { // Nota: Nombre en singular "UsuarioControlador"

    constructor() {
        this.usuariosService = new UsuariosService();
    }

    /**
 * GET /api/v1/usuarios/clientes
 */
buscarClientes = async (req, res) => {
    try {
        const clientes = await this.usuariosService.buscarClientes();
        res.status(200).json({ estado: 'exito', datos: clientes });
    } catch (error) {
        console.error(error);
        res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
    }
}

    /**
     * GET /api/v1/usuarios
     */
    buscarTodos = async (req, res) => {
        try {
            const usuarios = await this.usuariosService.buscarTodos();
            res.status(200).json({ estado: 'exito', datos: usuarios });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * GET /api/v1/usuarios/:usuario_id
     */
    buscarPorId = async (req, res) => {
        try {
            const usuario_id = req.params.usuario_id;
            // Usamos la nueva función 'buscarDetallePorId'
            const usuario = await this.usuariosService.buscarDetallePorId(usuario_id);

            if (!usuario) {
                return res.status(404).json({ estado: 'error', mensaje: 'Usuario no encontrado.' });
            }
            res.status(200).json({ estado: 'exito', datos: usuario });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * POST /api/v1/usuarios
     */
    crear = async (req, res) => {
        try {
            const usuarioNuevo = req.body;
            const usuario = await this.usuariosService.crear(usuarioNuevo);

            if (!usuario) {
                return res.status(400).json({ estado: 'error', mensaje: 'No se pudo crear el usuario.' });
            }
            res.status(201).json({ estado: 'exito', datos: usuario });
        } catch (error) {
            // Manejo de error de entrada duplicada (ej. email ya existe)
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ estado: 'error', mensaje: 'El nombre de usuario (email) ya existe.' });
            }
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * PUT /api/v1/usuarios/:usuario_id
     */
    modificar = async (req, res) => {
        try {
            const usuario_id = req.params.usuario_id;
            const datosUsuario = req.body;

            // No se puede modificar la contraseña desde esta ruta, para forzar un endpoint de "cambiar contraseña"
            if (datosUsuario.contrasenia) {
                return res.status(400).json({ estado: 'error', mensaje: 'La contraseña no se puede modificar desde esta ruta.' });
            }

            const usuario = await this.usuariosService.modificar(usuario_id, datosUsuario);

            if (!usuario) {
                return res.status(404).json({ estado: 'error', mensaje: 'Usuario no encontrado o no modificado.' });
            }
            res.status(200).json({ estado: 'exito', datos: usuario });
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ estado: 'error', mensaje: 'El nombre de usuario (email) ya existe.' });
            }
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * DELETE /api/v1/usuarios/:usuario_id
     */
    eliminar = async (req, res) => {
        try {
            const usuario_id = req.params.usuario_id;
            const exito = await this.usuariosService.eliminar(usuario_id);

            if (!exito) {
                return res.status(404).json({ estado: 'error', mensaje: 'Usuario no encontrado o no se puede eliminar (¿es el admin principal?).' });
            }
            res.status(204).send(); // 204 No Content
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }
}