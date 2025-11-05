import Servicios from "../db/servicios.js";

export default class ServiciosServicio {

    constructor(){
        this.servicios = new Servicios();
    }

    /**
     * Llama a la DB para buscar todos los servicios.
     */
    buscarTodos = () => {
        return this.servicios.buscarTodos();
    }

    /**
     * Llama a la DB para buscar un servicio por ID.
     */
    buscarPorId = (servicio_id) => {
        return this.servicios.buscarPorId(servicio_id);
    }

    /**
     * Llama a la DB para crear un servicio.
     */
    crear = (servicio) => {
        return this.servicios.crear(servicio);
    }

    /**
     * Lógica para modificar un servicio.
     */
    modificar = async (servicio_id, servicio) => {
        // Primero verificamos si el servicio existe
        const existe = await this.servicios.buscarPorId(servicio_id);
        if (!existe) {
            return null; // Retorna null si no se encuentra
        }
        // Si existe, lo mandamos a modificar
        return this.servicios.modificar(servicio_id, servicio);
    }

    /**
     * Llama a la DB para el borrado lógico.
     */
    eliminar = (servicio_id) => {
        return this.servicios.eliminar(servicio_id);
    }
}