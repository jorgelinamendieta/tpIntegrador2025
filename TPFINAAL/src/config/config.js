// src/config/config.js
process.loadEnvFile(); // Carga el .env

export const PORT = process.env.PUERTO || 3000;
export const DB_HOST = process.env.DB_HOST || 'localhost';
export const DB_USER = process.env.DB_USER || 'root';
export const DB_PASSWORD = process.env.DB_PASSWORD || '';
export const DB_NAME = process.env.DB_NAME || 'reservas';
export const JWT_SECRET = process.env.JWT_SECRET || 'tu_secreto_jwt';
export const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '1h';
export const CORREO_USER = process.env.CORREO;
export const CORREO_PASS = process.env.CLAVE;