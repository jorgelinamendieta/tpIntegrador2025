import { conexion } from "./conexion.js";

export default class Reservas {

    buscarPropias = async(usuario_id) => {
        const sql = 'SELECT * FROM reservas WHERE activo = 1 AND usuario_id = ?';
        const [reservas] = await conexion.execute(sql, [usuario_id]);
        return reservas;
    }
    
    buscarTodos = async() => {
        const sql = 'SELECT * FROM reservas WHERE activo = 1';
        const [reservas] = await conexion.execute(sql);
        return reservas;
    }

    buscarPorId = async(reserva_id) => {
        const sql = 'SELECT * FROM reservas WHERE activo = 1 AND reserva_id = ?';
        const [reserva] = await conexion.execute(sql, [reserva_id]);
        if(reserva.length === 0){
            return null;
        }
        return reserva[0];
    }

    // --- FUNCIÓN CORREGIDA ---
    crear = async(reserva) => {
        const {
            fecha_reserva,
            salon_id,
            usuario_id,
            turno_id,
            foto_cumpleaniero = null, // <-- ¡CORREGIDO!
            tematica = null,          // <-- ¡CORREGIDO!
            importe_salon,
            importe_total 
        } = reserva;
        
        const sql = `INSERT INTO reservas 
                     (fecha_reserva, salon_id, usuario_id, turno_id, foto_cumpleaniero, tematica, importe_salon, importe_total) 
                     VALUES (?,?,?,?,?,?,?,?)`;
        
        const [result] = await conexion.execute(sql, 
            [fecha_reserva, salon_id, usuario_id, turno_id, foto_cumpleaniero, tematica, importe_salon, importe_total]);

        if (result.affectedRows === 0){
            return null;
        }

        return this.buscarPorId(result.insertId);
    }

    /**
     * MODIFICAR reserva
     */
    modificar = async(reserva_id, datosReserva) => {
        const campos = Object.keys(datosReserva);
        const valores = Object.values(datosReserva);
        
        const setClause = campos.map(campo => `${campo} = ?`).join(', ');
        const sql = `UPDATE reservas SET ${setClause} WHERE reserva_id = ? AND activo = 1`;
        
        const [resultado] = await conexion.execute(sql, [...valores, reserva_id]);

        if (resultado.affectedRows === 0) {
            return null;
        }
        return this.buscarPorId(reserva_id);
    }

    /**
     * ELIMINAR (soft delete)
     */
    eliminar = async(reserva_id) => {
        const sql = 'UPDATE reservas SET activo = 0 WHERE reserva_id = ? AND activo = 1';
        const [resultado] = await conexion.execute(sql, [reserva_id]);
        return resultado.affectedRows > 0;
    }
    
    datosParaNotificacion = async(reserva_id) => {
        const sql = `CALL obtenerDatosNotificacion(?)`;
        const [reserva] = await conexion.execute(sql, [reserva_id]);
        if(reserva.length === 0){
            return null;
        }
        return reserva;
    }

    buscarDatosReporteCsv = async() => {
        // (Tu código para buscar datos de CSV)
        const sql = `
            SELECT 
                r.reserva_id,
                r.fecha_reserva,
                s.titulo as salon,
                t.orden as turno,
                CONCAT(u.nombre, ' ', u.apellido) as cliente,
                u.celular,
                r.tematica,
                r.importe_salon,
                r.importe_total,
                GROUP_CONCAT(serv.descripcion SEPARATOR ', ') as servicios
            FROM reservas r
            INNER JOIN salones s ON r.salon_id = s.salon_id
            INNER JOIN turnos t ON r.turno_id = t.turno_id
            INNER JOIN usuarios u ON r.usuario_id = u.usuario_id
            LEFT JOIN reservas_servicios rs ON r.reserva_id = rs.reserva_id
            LEFT JOIN servicios serv ON rs.servicio_id = serv.servicio_id
            WHERE r.activo = 1
            GROUP BY r.reserva_id
            ORDER BY r.fecha_reserva DESC
        `;
        const [result] = await conexion.query(sql);
        return result;
    }
}