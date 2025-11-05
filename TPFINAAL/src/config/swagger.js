import swaggerJsDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import path from 'path';
import { fileURLToPath } from 'url';

// === RUTA ABSOLUTA AL DIRECTORIO ACTUAL ===
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// === CONFIGURACIÓN DE SWAGGER ===
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API - Sistema de Reservas de Salones',
      version: '1.0.0',
      description:
        'Documentación interactiva de la API REST para la gestión de usuarios, salones, reservas, servicios, turnos e informes.',
      contact: {
        name: 'Tu nombre o empresa',
        email: 'contacto@tusitio.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000/api/v1', // <-- ¡CORREGIDO!
        description: 'Servidor local de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      // --- TODOS LOS SCHEMAS DE TU API VAN AQUÍ ---
      schemas: {
        Salon: {
            type: "object",
            properties: {
                salon_id: { type: "integer", example: 1 },
                titulo: { type: "string", example: "Salón Principal" },
                direccion: { type: "string", example: "San Lorenzo 1000" },
                capacidad: { type: "integer", example: 200 },
                importe: { type: "number", format: "float", example: 95000.00 }
            }
        },
        Servicio: {
            type: "object",
            properties: {
                servicio_id: { type: "integer", example: 1 },
                descripcion: { type: "string", example: "Sonido" },
                importe: { type: "number", format: "float", example: 15000.00 }
            }
        },
        Turno: {
            type: "object",
            properties: {
                turno_id: { type: "integer", example: 1 },
                orden: { type: "integer", example: 1 },
                hora_desde: { type: "string", format: "time", example: "12:00:00" },
                hora_hasta: { type: "string", format: "time", example: "14:00:00" }
            }
        },
        Usuario: {
            type: "object",
            properties: {
                usuario_id: { type: "integer", example: 1 },
                nombre: { type: "string", example: "Alberto" },
                apellido: { type: "string", example: "López" },
                nombre_usuario: { type: "string", format: "email", example: "alblop@correo.com" },
                tipo_usuario: { type: "integer", example: 3 },
                celular: { type: "string", example: "3442-123456" }
            }
        },
        UsuarioNuevo: {
            type: "object",
            properties: {
                nombre: { type: "string", example: "Nuevo" },
                apellido: { type: "string", example: "Usuario" },
                nombre_usuario: { type: "string", format: "email", example: "nuevo@correo.com" },
                contrasenia: { type: "string", format: "password", example: "nueva123" },
                tipo_usuario: { type: "integer", example: 3 },
                celular: { type: "string", example: "11-5555-4444" }
            }
        },
        Reserva: {
            type: "object",
            properties: {
                reserva_id: { type: "integer", example: 1 },
                fecha_reserva: { type: "string", format: "date", example: "2025-10-08" },
                salon_id: { type: "integer", example: 1 },
                usuario_id: { type: "integer", example: 1 },
                turno_id: { type: "integer", example: 1 },
                tematica: { type: "string", example: "Plim plim" },
                importe_total: { type: "number", format: "float", example: 200000.00 }
            }
        },
        ReservaNueva: {
            type: "object",
            properties: {
                fecha_reserva: { type: "string", format: "date", example: "2025-11-20" },
                salon_id: { type: "integer", example: 2 },
                usuario_id: { type: "integer", description: "Requerido solo si el rol es Admin (1)", example: 3 },
                turno_id: { type: "integer", example: 1 },
                tematica: { type: "string", example: "Superhéroes" },
                importe_salon: { type: "number", example: 95000.00 },
                importe_total: { type: "number", example: 110000.00 },
                servicios: {
                    type: "array",
                    items: {
                        type: "object",
                        properties: {
                            servicio_id: { type: "integer", example: 1 },
                            importe: { type: "number", example: 15000.00 }
                        }
                    }
                }
            }
        }
      }
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  // === RUTAS DONDE BUSCAR LOS COMENTARIOS @swagger ===
  apis: [
    path.join(__dirname, '../routes/*.js'), // <-- ¡CORREGIDO! Solo leemos las rutas
  ],
};

// === GENERAR DOCUMENTACIÓN ===
const swaggerDocs = swaggerJsDoc(swaggerOptions);

// === FUNCIÓN PARA MONTAR SWAGGER EN EXPRESS ===
export const swaggerDocsInit = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
  console.log('📘 Swagger Docs disponible en: http://localhost:3000/api-docs');
};