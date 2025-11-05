import Turnos from "../db/turnos.js";

export default class TurnosServicio {

    constructor(){
        this.turnos = new Turnos();
    }

    /**
     * Llama a la DB para buscar todos los turnos.
     */
    buscarTodos = () => {
        return this.turnos.buscarTodos();
    }

    /**
     * Llama a la DB para buscar un turno por ID.
     */
    buscarPorId = (turno_id) => {
        return this.turnos.buscarPorId(turno_id);
    }

    /**
     * Llama a la DB para crear un turno.
     */
    crear = (turno) => {
        return this.turnos.crear(turno);
    }

    /**
     * Lógica para modificar un turno.
     */
    modificar = async (turno_id, turno) => {
        // Verificamos si el turno existe
        const existe = await this.turnos.buscarPorId(turno_id);
        if (!existe) {
            return null; // Retorna null si no se encuentra
        }
        return this.turnos.modificar(turno_id, turno);
    }

    /**
     * Llama a la DB para el borrado lógico.
     */
    eliminar = (turno_id) => {
        return this.turnos.eliminar(turno_id);
    }
}