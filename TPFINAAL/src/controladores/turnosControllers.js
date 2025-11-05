import TurnosServicio from '../servicios/turnosServicio.js';

export default class TurnosControlador {

    constructor() {
        this.turnosServicio = new TurnosServicio();
    }

    /**
     * GET /api/v1/turnos
     */
    buscarTodos = async (req, res) => {
        try {
            const turnos = await this.turnosServicio.buscarTodos();
            res.status(200).json({ estado: 'exito', datos: turnos });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * GET /api/v1/turnos/:turno_id
     */
    buscarPorId = async (req, res) => {
        try {
            const turno_id = req.params.turno_id;
            const turno = await this.turnosServicio.buscarPorId(turno_id);

            if (!turno) {
                return res.status(404).json({ estado: 'error', mensaje: 'Turno no encontrado.' });
            }
            res.status(200).json({ estado: 'exito', datos: turno });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * POST /api/v1/turnos
     */
    crear = async (req, res) => {
        try {
            const turnoNuevo = req.body;
            const turno = await this.turnosServicio.crear(turnoNuevo);

            if (!turno) {
                return res.status(400).json({ estado: 'error', mensaje: 'No se pudo crear el turno.' });
            }
            res.status(201).json({ estado: 'exito', datos: turno });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * PUT /api/v1/turnos/:turno_id
     */
    modificar = async (req, res) => {
        try {
            const turno_id = req.params.turno_id;
            const datosTurno = req.body;

            const turno = await this.turnosServicio.modificar(turno_id, datosTurno);

            if (!turno) {
                return res.status(404).json({ estado: 'error', mensaje: 'Turno no encontrado o no modificado.' });
            }
            res.status(200).json({ estado: 'exito', datos: turno });
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * DELETE /api/v1/turnos/:turno_id
     */
    eliminar = async (req, res) => {
        try {
            const turno_id = req.params.turno_id;
            const exito = await this.turnosServicio.eliminar(turno_id);

            if (!exito) {
                return res.status(404).json({ estado: 'error', mensaje: 'Turno no encontrado o ya eliminado.' });
            }
            res.status(204).send(); // 204 No Content
        } catch (error) {
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }
}