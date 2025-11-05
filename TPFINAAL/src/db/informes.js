import { conexion } from "./conexion.js";

export default class Informes {

    /**
     * Llama al Stored Procedure para obtener estadísticas de reservas por salón.
     * (Este es el SP que creaste en MySQL)
     */
    estadisticasReservasPorSalon = async() => {
        const sql = 'CALL sp_estadisticas_reservas_por_salon()';
        const [resultado] = await conexion.execute(sql);
        
        // El resultado de un SP viene anidado en un array
        return resultado[0]; 
    }

    // Aquí se podrían agregar más funciones que llamen a otros SPs
}