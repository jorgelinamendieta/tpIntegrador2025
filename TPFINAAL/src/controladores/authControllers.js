import jwt from 'jsonwebtoken';
import UsuariosService from '../servicios/usuariosService.js';
import { JWT_SECRET, JWT_EXPIRATION } from '../config/config.js';

const usuariosServicio = new UsuariosService();

export default class AuthController {
    
    login = async (req, res) => {
       
        const { nombre_usuario, contrasenia } = req.body;
        try {
            const usuario = await usuariosServicio.buscar(nombre_usuario, contrasenia);
            if (!usuario) {
                return res.status(401).json({ 
                    estado: false, 
                    mensaje: 'Credenciales incorrectas!' 
                });
            }
            const payload = { 
                usuario_id: usuario.usuario_id, 
                tipo_usuario: usuario.tipo_usuario 
            };
            const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
            res.json({ 
                estado: true, 
                mensaje: 'Login exitoso',
                token: token,
                usuario: {
                    usuario_id: usuario.usuario_id,
                    nombre: usuario.usuario,
                    tipo_usuario: usuario.tipo_usuario
                }
            });
        } catch (exc) {
            console.error('Error en login:', exc);
            res.status(500).json({ 
                estado: false, 
                mensaje: 'Error interno del servidor.' 
            });
        }
    }

    register = async (req, res) => {
        try {
            const datosUsuario = {
                ...req.body,
                tipo_usuario: 3 // Forzamos el rol a Cliente
            };

           
            const nuevoUsuario = await usuariosServicio.crear(datosUsuario); 
            
            if (!nuevoUsuario) {
                return res.status(500).json({ 
                    estado: false, 
                    mensaje: 'Error al crear el usuario.' 
                });
            }

            // Devolvemos el usuario creado (sin la contraseña)
            res.status(201).json({ 
                estado: true, 
                mensaje: "Usuario cliente registrado con éxito", 
                datos: nuevoUsuario // Devolvemos el objeto usuario
            });

        } catch (error) {
            // Manejamos el error si el email ya existe
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ 
                    estado: false,
                    mensaje: 'El email (nombre_usuario) ya existe.' 
                });
            }
            
            // Para cualquier otro error
            console.error("Error en register:", error);
            res.status(500).json({ 
                estado: false,
                mensaje: 'Error al registrar el usuario' 
            });
        }
    }
}