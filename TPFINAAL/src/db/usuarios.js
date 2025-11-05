import { conexion } from "./conexion.js";

export default class Usuarios {

    // --- FUNCIONES DE AUTENTICACIÓN (Las que ya tenías) ---

    /**
     * Busca un usuario para el login.
     */
    buscar = async (nombre_usuario, contrasenia) => {
        const sql = `SELECT u.usuario_id, CONCAT(u.nombre, ' ', u.apellido) as usuario, u.tipo_usuario
                     FROM usuarios AS u
                     WHERE u.nombre_usuario = ? 
                       AND u.contrasenia = SHA2(?, 256) 
                       AND u.activo = 1;`
        const [result] = await conexion.query(sql, [nombre_usuario, contrasenia]);
        return result[0];
    }

    /**
     * Busca un usuario por ID (para el token JWT).
     */
    buscarPorId = async (usuario_id) => {
        const sql = `SELECT CONCAT(u.nombre, ' ', u.apellido) as usuario, u.tipo_usuario, u.usuario_id
                     FROM usuarios AS u
                     WHERE u.usuario_id = ? AND u.activo = 1;`
        const [result] = await conexion.query(sql, [usuario_id]);
        return result[0];
    }

    // --- FUNCIONES DEL BREAD PARA ADMINISTRADORES ---

    /**
     * (BREAD - Browse) Busca todos los usuarios activos (sin contraseña).
     */
    buscarTodos = async () => {
        const sql = `SELECT usuario_id, nombre, apellido, nombre_usuario, tipo_usuario, celular, foto 
                     FROM usuarios WHERE activo = 1`;
        const [usuarios] = await conexion.execute(sql);
        return usuarios;
    }

    /**
     * (BREAD - Read) Busca el detalle de un usuario activo por ID (sin contraseña).
     */
    buscarDetallePorId = async (usuario_id) => {
        const sql = `SELECT usuario_id, nombre, apellido, nombre_usuario, tipo_usuario, celular, foto 
                     FROM usuarios WHERE activo = 1 AND usuario_id = ?`;
        const [usuario] = await conexion.execute(sql, [usuario_id]);
        
        if (usuario.length === 0) {
            return null;
        }
        return usuario[0];
    }

    /**
     * (BREAD - Add) Crea un nuevo usuario con contraseña encriptada.
     */
    crear = async (usuario) => {
        // --- ¡ESTA ES LA LÍNEA CORREGIDA! ---
        const { nombre, apellido, nombre_usuario, contrasenia, tipo_usuario, celular, foto = null } = usuario;
        
        // Encriptamos la contraseña antes de guardarla
        const sql = `INSERT INTO usuarios (nombre, apellido, nombre_usuario, contrasenia, tipo_usuario, celular, foto) 
                     VALUES (?, ?, ?, SHA2(?, 256), ?, ?, ?)`;
        
        const [resultado] = await conexion.execute(sql, [nombre, apellido, nombre_usuario, contrasenia, tipo_usuario, celular, foto]);

        if (resultado.affectedRows === 0) {
            return null;
        }
        // Devolvemos el usuario creado (sin la contraseña)
        return this.buscarDetallePorId(resultado.insertId);
    }


    /**
    * Busca solo usuarios tipo CLIENTE (tipo_usuario = 3)
    */
    buscarClientes = async () => {
        const sql = `SELECT usuario_id, nombre, apellido, nombre_usuario, celular, foto 
                     FROM usuarios WHERE activo = 1 AND tipo_usuario = 3`;
        const [clientes] = await conexion.execute(sql);
        return clientes;
    }

    /**
     * (BREAD - Edit) Modifica un usuario existente.
     * Si se incluye una contraseña, la encripta.
     */
    modificar = async (usuario_id, usuario) => {
        const campos = Object.keys(usuario);
        const valores = Object.values(usuario);
        
        // Creamos la parte SET dinámicamente
        // Si uno de los campos es 'contrasenia', lo encriptamos
        const setClause = campos.map(campo => {
            if (campo === 'contrasenia') {
                return `contrasenia = SHA2(?, 256)`;
            }
            return `${campo} = ?`;
        }).join(', ');

        const sql = `UPDATE usuarios SET ${setClause} WHERE usuario_id = ?`;
        
        const [resultado] = await conexion.execute(sql, [...valores, usuario_id]);

        if (resultado.affectedRows === 0) {
            return null; 
        }
        return this.buscarDetallePorId(usuario_id);
    }

    /**
     * (BREAD - Delete) Realiza un borrado lógico (soft delete) de un usuario.
     */
    eliminar = async (usuario_id) => {
        // Restricción: No permitimos borrar al usuario administrador principal (ID 1)
        if (parseInt(usuario_id, 10) === 1) {
            return false;
        }
        
        const sql = 'UPDATE usuarios SET activo = 0 WHERE usuario_id = ?';
        const [resultado] = await conexion.execute(sql, [usuario_id]);
        
        return resultado.affectedRows > 0;
    }
}