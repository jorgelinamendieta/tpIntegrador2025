import express from 'express';
import passport from 'passport';
import morgan from 'morgan';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// --- Importación de Swagger ---
import { swaggerDocsInit } from './config/swagger.js';

// --- Importación de Passport ---
import { estrategia, validacion } from './config/confi-passport.js';

// === CONFIGURAR DIRECTORIOS ===
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// === IMPORTACIÓN DE RUTAS ===
import { router as authRouter } from './routes/authRutas.js';
import { router as salonesRouter } from './routes/salonesRutas.js';
import { router as reservasRouter } from './routes/reservasRutas.js'; 
import { router as informesRouter } from './routes/informesRutas.js'; 
import { router as usuariosRouter } from './routes/usuarioRutas.js'; 
import { router as serviciosRouter } from './routes/serviciosRutas.js';
import { router as turnosRouter } from './routes/turnosRutas.js';

// === CONFIGURACIÓN PRINCIPAL ===
const app = express();

// === MIDDLEWARES ===
app.use(express.json());

// --- Configurar Passport ---
passport.use(estrategia);
passport.use(validacion);
app.use(passport.initialize());

// --- Configurar logs con Morgan ---
const logStream = fs.createWriteStream(path.join(__dirname, '..', 'access.log'), { flags: 'a' });
app.use(morgan('combined'));
app.use(morgan('combined', { stream: logStream }));

// --- Swagger (Documentación) ---
swaggerDocsInit(app); 

// === RUTAS ===
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/salones', salonesRouter); 
app.use('/api/v1/reservas', passport.authenticate('jwt', { session: false }), reservasRouter);
app.use('/api/v1/informes', passport.authenticate('jwt', { session: false }), informesRouter);
app.use('/api/v1/usuarios', passport.authenticate('jwt', { session: false }), usuariosRouter);
app.use('/api/v1/servicios', passport.authenticate('jwt', { session: false }), serviciosRouter);
app.use('/api/v1/turnos', passport.authenticate('jwt', { session: false }), turnosRouter);


app.use((req, res) => {
    res.status(404).json({
        estado: 'error',
        mensaje: 'Ruta no encontrada 🚫',
    });
});

export default app;