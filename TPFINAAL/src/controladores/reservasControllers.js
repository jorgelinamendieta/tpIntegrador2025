import ReservasServicio from '../servicios/reservasServicio.js';

export default class ReservasControlador {

    constructor() {
        this.reservasServicio = new ReservasServicio();
    }

   
    buscarTodos = async (req, res) => {
        try {
            const reservas = await this.reservasServicio.buscarTodos(req.user);
            res.status(200).json({ estado: 'exito', datos: reservas });
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    
    buscarPorId = async (req, res) => {
        try {
            const reserva_id = req.params.reserva_id;
            const reserva = await this.reservasServicio.buscarPorId(reserva_id);

            if (!reserva) {
                return res.status(404).json({ estado: 'error', mensaje: 'Reserva no encontrada.' });
            }
            res.status(200).json({ estado: 'exito', datos: reserva });
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * POST /api/v1/reservas
     */
    crear = async (req, res) => {
        try {
            // Si es admin, toma el usuario_id del body, si es cliente, usa req.user
            const datosReserva = {
                ...req.body,
                usuario_id: req.user.tipo_usuario === 1 ? req.body.usuario_id : req.user.usuario_id
            };

            const reserva = await this.reservasServicio.crear(datosReserva);

            if (!reserva) {
                return res.status(400).json({ estado: 'error', mensaje: 'No se pudo crear la reserva.' });
            }
            res.status(201).json({ estado: 'exito', datos: reserva });
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * PUT /api/v1/reservas/:reserva_id (SOLO ADMIN)
     */
    modificar = async (req, res) => {
        try {
            const reserva_id = req.params.reserva_id;
            const datosReserva = req.body;

            const reserva = await this.reservasServicio.modificar(reserva_id, datosReserva);

            if (!reserva) {
                return res.status(404).json({ estado: 'error', mensaje: 'Reserva no encontrada.' });
            }
            res.status(200).json({ estado: 'exito', datos: reserva });
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

    /**
     * DELETE /api/v1/reservas/:reserva_id (SOLO ADMIN)
     */
    eliminar = async (req, res) => {
        try {
            const reserva_id = req.params.reserva_id;
            const exito = await this.reservasServicio.eliminar(reserva_id);

            if (!exito) {
                return res.status(404).json({ estado: 'error', mensaje: 'Reserva no encontrada.' });
            }
            res.status(204).send();
        } catch (error) {
            console.error(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }
}