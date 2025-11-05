// src/db/conexion.js
import mysql from 'mysql2/promise';
import { DB_HOST, DB_USER, DB_NAME, DB_PASSWORD } from '../config/config.js';

process.loadEnvFile(); // Asegura que el .env se lea

export const conexion = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    database: DB_NAME,
    password: DB_PASSWORD
});

console.log('Conexión a la base de datos (DB) establecida.');