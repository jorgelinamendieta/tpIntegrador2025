import Salones from "../db/salones.js";

export default class SalonesServicio {

    constructor(){
        this.salones = new Salones();
    }

    buscarTodos = () => {
        return this.salones.buscarTodos();
    }

    buscarPorId = (salon_id) => {
        return this.salones.buscarPorId(salon_id);
    }

    crear = (salon) => {
        return this.salones.crear(salon);
    }

    modificar = (salon_id, datos) => {
        // La lógica de verificar existencia ya la tenías
        const existe = this.salones.buscarPorId(salon_id);
        if(!existe){
            return null;
        }
        return this.salones.modificar(salon_id, datos);
    }

    

    /**
     * Llama a la DB para el borrado lógico.
     */
    eliminar = (salon_id) => {
        return this.salones.eliminar(salon_id);
    }
}