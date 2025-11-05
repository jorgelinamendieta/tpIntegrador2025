// src/servidor.js
import app from './reservas.js';

process.loadEnvFile();

const PUERTO = process.env.PUERTO || 3000;

app.listen(PUERTO, () => {
    console.log(`Servidor iniciado en http://localhost:${PUERTO}`);
})