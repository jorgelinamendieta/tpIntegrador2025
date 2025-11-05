// src/middleware/validaciones.js
import { check } from "express-validator";

// 1 = Admin, 2 = Empleado, 3 = Cliente

export const validarLogin = [
    check('nombre_usuario', 'El nombre_usuario es requerido!').not().isEmpty(),
    check('contrasenia', 'La contrasenia es requerida!').not().isEmpty(),
];

export const validarRegistro = [
    check('nombre', 'El nombre es requerido').notEmpty(),
    check('apellido', 'El apellido es requerido').notEmpty(),
    check('nombre_usuario', 'El nombre_usuario es requerido').notEmpty(),
    check('contrasenia', 'La contrasenia debe tener al menos 6 caracteres').isLength({ min: 6 })
];

export const validarSalon = [
    check('titulo', 'El título es necesario.').notEmpty(),
    check('direccion', 'La dirección es necesaria.').notEmpty(),
    check('capacidad', 'La capacidad debe ser un número.').isInt(),
    check('importe', 'El importe es necesario y debe ser decimal.').isDecimal(),
];

export const validarServicio = [
    check('descripcion', 'La descripción es necesaria.').notEmpty(),
    check('importe', 'El importe es necesario y debe ser decimal.').isDecimal(),
];

export const validarTurno = [
    check('orden', 'El orden es necesario.').isInt(),
    check('hora_desde', 'La hora_desde es necesaria.').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    check('hora_hasta', 'La hora_hasta es necesaria.').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
];

export const validarReserva = [
    check('fecha_reserva', 'La fecha es necesaria.').isDate(),
    check('salon_id', 'El salón es necesario.').isInt(),
    check('usuario_id', 'El usuario es necesario.').isInt(),
    check('turno_id', 'El turno es necesario.').isInt(),
    check('servicios', 'Faltan los servicios de la reserva.').optional().isArray(),
    check('servicios.*.importe').optional().isFloat().withMessage('El importe debe ser numérico.'),
];