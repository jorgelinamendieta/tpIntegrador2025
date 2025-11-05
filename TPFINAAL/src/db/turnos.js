import { conexion } from "./conexion.js";

export default class Turnos {

    /**
     * Busca todos los turnos activos, ordenados por el campo 'orden'. (Browse)
     */
    buscarTodos = async() => {
        const sql = 'SELECT turno_id, orden, hora_desde, hora_hasta FROM turnos WHERE activo = 1 ORDER BY orden ASC';
        const [turnos] = await conexion.execute(sql);
        return turnos;
    }

    /**
     * Busca un turno activo por su ID. (Read)
     */
    buscarPorId = async(turno_id) => {
        const sql = 'SELECT turno_id, orden, hora_desde, hora_hasta FROM turnos WHERE activo = 1 AND turno_id = ?';
        const [turno] = await conexion.execute(sql, [turno_id]);

        if(turno.length === 0){
            return null;
        }
        return turno[0];
    }

    /**
     * Crea un nuevo turno. (Add)
     */
    crear = async(turno) => {
        const { orden, hora_desde, hora_hasta } = turno;
        const sql = 'INSERT INTO turnos (orden, hora_desde, hora_hasta) VALUES (?, ?, ?)';
        const [resultado] = await conexion.execute(sql, [orden, hora_desde, hora_hasta]);

        if (resultado.affectedRows === 0) {
            return null;
        }
        return this.buscarPorId(resultado.insertId);
    }

    /**
     * Modifica un turno existente. (Edit)
     */
    modificar = async(turno_id, turno) => {
        const campos = Object.keys(turno);
        const valores = Object.values(turno);
        
        const setClause = campos.map(campo => `${campo} = ?`).join(', ');

        const sql = `UPDATE turnos SET ${setClause} WHERE turno_id = ?`;
        
        const [resultado] = await conexion.execute(sql, [...valores, turno_id]);

        if (resultado.affectedRows === 0) {
            return null; 
        }
        return this.buscarPorId(turno_id);
    }

    /**
     * Realiza un borrado lógico (soft delete) de un turno. (Delete)
     */
    eliminar = async(turno_id) => {
        const sql = 'UPDATE turnos SET activo = 0 WHERE turno_id = ?';
        const [resultado] = await conexion.execute(sql, [turno_id]);
        
        return resultado.affectedRows > 0; // Devuelve true si se borró, false si no
    }
}