import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import handlebars from 'handlebars';
import { CORREO_USER, CORREO_PASS } from '../config/config.js';

export default class NotificacionesServicio {

    enviarCorreo = async (datosCorreo) => {
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        const plantillaPath = path.join(__dirname, '../utiles/handlebars/plantilla.hbs'); 
        const plantilla = fs.readFileSync(plantillaPath, 'utf-8');

        const template = handlebars.compile(plantilla);
        
        const datos = {
            fecha: datosCorreo[0].map(a => a.fecha),
            salon: datosCorreo[0].map(a => a.salon),
            turno: datosCorreo[0].map(a => a.turno)
        };

        const correoHtml = template(datos);
        
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: CORREO_USER,
                pass: CORREO_PASS
            }
        });

        // CORREOS DE ADMINS
        const correosAdmin = datosCorreo[1].map(a => a.correoAdmin);
        
        // CORREO DEL CLIENTE (NUEVO)
        const correoCliente = datosCorreo[0][0].correoCliente;
        
        // DESTINATARIOS: admins + cliente
       const destinatarios = [...correosAdmin, correoCliente, 'tamisavoiardo15@gmail.com'].join(', ');

        const mailOptions = {
            from: CORREO_USER,
            to: destinatarios,
            subject: "Nueva Reserva - Confirmación",
            html: correoHtml
        };
        
        transporter.sendMail(mailOptions, (error, info) => {
            if(error){
                console.log(`Error enviando el correo`, error);       
                return false;
            }
            console.log('✅ Correo enviado a:', destinatarios);
            return true;
        });
    }

    enviarMensaje = async (datos) => {} 
    enviarWhatsapp = async (datos) => {} 
    enviarNotificacionPush = async (datos) => {} 
}