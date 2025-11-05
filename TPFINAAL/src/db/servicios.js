import { conexion } from "./conexion.js";

export default class Servicios {

    /**
     * Busca todos los servicios activos. (Browse)
     */
    buscarTodos = async() => {
        const sql = 'SELECT servicio_id, descripcion, importe FROM servicios WHERE activo = 1';
        const [servicios] = await conexion.execute(sql);
        return servicios;
    }

    /**
     * Busca un servicio activo por su ID. (Read)
     */
    buscarPorId = async(servicio_id) => {
        const sql = 'SELECT servicio_id, descripcion, importe FROM servicios WHERE activo = 1 AND servicio_id = ?';
        const [servicio] = await conexion.execute(sql, [servicio_id]);

        if(servicio.length === 0){
            return null;
        }
        return servicio[0];
    }

    /**
     * Crea un nuevo servicio. (Add)
     */
    crear = async(servicio) => {
        const { descripcion, importe } = servicio;
        const sql = 'INSERT INTO servicios (descripcion, importe) VALUES (?, ?)';
        const [resultado] = await conexion.execute(sql, [descripcion, importe]);

        if (resultado.affectedRows === 0) {
            return null;
        }
        return this.buscarPorId(resultado.insertId);
    }

    /**
     * Modifica un servicio existente. (Edit)
     */
    modificar = async(servicio_id, servicio) => {
        // Obtenemos solo los campos que vienen en el body para actualizar
        const campos = Object.keys(servicio);
        const valores = Object.values(servicio);
        
        // Creamos la parte SET de la consulta dinámicamente
        const setClause = campos.map(campo => `${campo} = ?`).join(', ');

        const sql = `UPDATE servicios SET ${setClause} WHERE servicio_id = ?`;
        
        const [resultado] = await conexion.execute(sql, [...valores, servicio_id]);

        if (resultado.affectedRows === 0) {
            return null; // No se actualizó ninguna fila
        }
        return this.buscarPorId(servicio_id);
    }

    /**
     * Realiza un borrado lógico (soft delete) de un servicio. (Delete)
     */
    eliminar = async(servicio_id) => {
        const sql = 'UPDATE servicios SET activo = 0 WHERE servicio_id = ?';
        const [resultado] = await conexion.execute(sql, [servicio_id]);
        
        return resultado.affectedRows > 0; // Devuelve true si se borró, false si no
    }
}