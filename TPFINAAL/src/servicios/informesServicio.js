import { createObjectCsvWriter } from 'csv-writer';
import puppeteer from "puppeteer";
import handlebars from 'handlebars';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Reservas from '../db/reservas.js';
import Informes from '../db/informes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class InformeServicio {
    
    constructor() {
        this.reservasDB = new Reservas();
        this.informesDB = new Informes();
    }

    generarInformeReservas = async (formato) => {
        const datosReporte = await this.reservasDB.buscarDatosReporteCsv();

        if (formato === 'pdf') {
            const pdf = await this.informeReservasPdf(datosReporte);
            return {
                buffer: pdf,
                headers:{
                    'Content-Type' : 'application/pdf',
                    'Content-Disposition' : 'inline; filename="reporte.pdf"'
                }
            }
        } else if (formato === 'csv') {
            const csv = await this.informeReservasCsv(datosReporte);
            return {
                path: csv,
                headers:{
                    'Content-Type' : 'text/csv',
                    'Content-Disposition' : 'attachment; filename="reporte.csv"'
                }
            }
        }
    }

    obtenerEstadisticas = () => {
        return this.informesDB.estadisticasReservasPorSalon();
    }

    informeReservasCsv = async (datosReporte) => {
        try{
            let ruta = path.resolve(__dirname, '..', 'utiles'); 
            
            if (!fs.existsSync(ruta)) {
                fs.mkdirSync(ruta, { recursive: true });
            }
            ruta = path.join(ruta, 'reservas.csv');

            const csvWriter = createObjectCsvWriter({
                path: ruta,
                header: [
                    {id: 'reserva_id', title: 'ID'},
                    {id: 'fecha_reserva', title: 'Fecha Reserva'},
                    {id: 'salon', title: 'Salón'},
                    {id: 'turno', title: 'Turno'},
                    {id: 'cliente', title: 'Cliente'},
                    {id: 'celular', title: 'Celular'},
                    {id: 'tematica', title: 'Temática'},
                    {id: 'servicios', title: 'Servicios'},
                    {id: 'importe_salon', title: 'Importe Salón'},
                    {id: 'importe_total', title: 'Importe Total'}
                ]
            });
            
            await csvWriter.writeRecords(datosReporte);
            return ruta;
            
        }catch (error){
            console.log(`Error generando csv ${error}`);
            throw new Error(`Error generando CSV: ${error.message}`);
        }
    }

    informeReservasPdf = async (datosReporte) => {
        try{
            const plantillaPath  = path.join(__dirname, '..', 'utiles', 'handlebars', 'informe.hbs');
            const plantillaHtml = fs.readFileSync(plantillaPath , 'utf8');
            
            const template = handlebars.compile(plantillaHtml);
            const htmlFinal = template({ reservas: datosReporte });
            
            let browser = await puppeteer.launch({
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            });

            let page = await browser.newPage();
            await page.setContent(htmlFinal);

            const buffer = await page.pdf({
                path: null, 
                format: 'A4', 
                printBackground: true
            });

            await browser.close();
            return buffer;

        }catch(error){
            console.error('Error generando el PDF:', error);
            throw error;
        }
    }
}