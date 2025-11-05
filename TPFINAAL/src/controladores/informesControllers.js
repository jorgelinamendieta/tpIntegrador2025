import InformeServicio from '../servicios/informesServicio.js';

export default class InformesControlador {

    constructor() {
        this.informeServicio = new InformeServicio();
    }

    
     
    informeReservas = async (req, res) => {
        try {
            const { formato } = req.query; // 'pdf' o 'csv'
            if (formato !== 'pdf' && formato !== 'csv') {
                return res.status(400).json({ estado: 'error', mensaje: 'Formato no válido. Usar "pdf" o "csv".' });
            }

            // Llama a la función correcta en el servicio
            const resultado = await this.informeServicio.generarInformeReservas(formato);
            
            // Corregí el typo "Content-Dispositon" que tenías
            res.setHeader('Content-Type', resultado.headers['Content-Type']);
            res.setHeader('Content-Disposition', resultado.headers['Content-Disposition']);

            if (formato === 'pdf') {
                res.send(resultado.buffer);
            } else {
                res.download(resultado.path);
            }

        } catch (error) {
            console.log(error);
            res.status(500).json({ estado: 'error', mensaje: 'Error interno del servidor.' });
        }
    }

   
     
    
     
    obtenerEstadisticas = async (req, res) => {
        try {
            const estadisticas = await this.informeServicio.obtenerEstadisticas();
            
            res.status(200).json({
                estado: 'exito',
                datos: estadisticas
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                estado: 'error',
                mensaje: 'Error interno del servidor al generar estadísticas.'
            });
        }
    }
}