import SalonesServicio from '../servicios/salonesServicio.js';

export default class SalonesControlador {

    constructor() {
        this.salonesServicio = new SalonesServicio();
    }

    /**
     * GET /api/v1/salones
     */
    buscarTodos = async (req, res) => {
        try {
            const salones = await this.salonesServicio.buscarTodos();
            res.status(200).json({ estado: 'exito', datos: salones });
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * GET /api/v1/salones/:salon_id
     */
    buscarPorID = async (req, res) => {
        try {
            const salon_id = req.params.salon_id;
            const salon = await this.salonesServicio.buscarPorId(salon_id);

            if (!salon) {
                return res.status(404).json({ estado: 'error', mensaje: 'Salón no encontrado.' });
            }
            res.status(200).json({ estado: 'exito', datos: salon });
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * POST /api/v1/salones
     */
    crear = async (req, res) => {
        try {
            const salonNuevo = req.body;
            const salon = await this.salonesServicio.crear(salonNuevo);
            
            if (!salon) {
                return res.status(400).json({ estado: 'error', mensaje: 'No se pudo crear el salón.' });
            }
            res.status(201).json({ estado: 'exito', datos: salon });
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * PUT /api/v1/salones/:salon_id
     */
    modificar = async (req, res) => {
        try {
            const salon_id = req.params.salon_id;
            const datosSalon = req.body;

            const salon = await this.salonesServicio.modificar(salon_id, datosSalon);

            if (!salon) {
                return res.status(404).json({ estado: 'error', mensaje: 'Salón no encontrado.' });
            }
            res.status(200).json({ estado: 'exito', datos: salon });
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * DELETE /api/v1/salones/:salon_id
     */
    eliminar = async (req, res) => {
        try {
            const salon_id = req.params.salon_id;
            const exito = await this.salonesServicio.eliminar(salon_id);

            if (!exito) {
                return res.status(404).json({ estado: 'error', mensaje: 'Salón no encontrado.' });
            }
            res.status(204).send();
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }
}