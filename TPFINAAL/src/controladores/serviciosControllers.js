import ServiciosServicio from '../servicios/serviciosServicio.js';

export default class ServiciosControlador {

    constructor() {
        this.serviciosServicio = new ServiciosServicio();
    }

    /**
     * GET /api/v1/servicios
     */
    buscarTodos = async (req, res) => {
        try {
            const servicios = await this.serviciosServicio.buscarTodos();
            res.status(200).json({ estado: 'exito', datos: servicios });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * GET /api/v1/servicios/:servicio_id
     */
    buscarPorId = async (req, res) => {
        try {
            const servicio_id = req.params.servicio_id;
            const servicio = await this.serviciosServicio.buscarPorId(servicio_id);

            if (!servicio) {
                return res.status(404).json({ estado: 'error', mensaje: 'Servicio no encontrado.' });
            }
            res.status(200).json({ estado: 'exito', datos: servicio });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * POST /api/v1/servicios
     */
    crear = async (req, res) => {
        try {
            const servicioNuevo = req.body;
            const servicio = await this.serviciosServicio.crear(servicioNuevo);

            if (!servicio) {
                return res.status(400).json({ estado: 'error', mensaje: 'No se pudo crear el servicio.' });
            }
            res.status(201).json({ estado: 'exito', datos: servicio });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * PUT /api/v1/servicios/:servicio_id
     */
    modificar = async (req, res) => {
        try {
            const servicio_id = req.params.servicio_id;
            const datosServicio = req.body;

            const servicio = await this.serviciosServicio.modificar(servicio_id, datosServicio);

            if (!servicio) {
                return res.status(404).json({ estado: 'error', mensaje: 'Servicio no encontrado o no modificado.' });
            }
            res.status(200).json({ estado: 'exito', datos: servicio });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * DELETE /api/v1/servicios/:servicio_id
     */
    eliminar = async (req, res) => {
        try {
            const servicio_id = req.params.servicio_id;
            const exito = await this.serviciosServicio.eliminar(servicio_id);

            if (!exito) {
                return res.status(404).json({ estado: 'error', mensaje: 'Servicio no encontrado o ya eliminado.' });
            }
            res.status(204).send(); // 204 No Content: Éxito, pero no devuelve nada
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }
}