# Proyecto de API REST para la Gestión de Reservas de Salones de Cumpleaños

Este proyecto es una API REST diseñada para gestionar reservas de salones de cumpleaños. La API incluye funcionalidades de autenticación, autorización y validación de datos, permitiendo a los usuarios gestionar reservas, salones, servicios y turnos.

## Estructura del Proyecto

- **src/**: Contiene el código fuente de la aplicación.
  - **config/**: Configuraciones de la aplicación.
  - **controllers/**: Controladores que manejan la lógica de negocio.
  - **db/**: Conexión a la base de datos.
  - **middleware/**: Middleware para autenticación y validación.
  - **models/**: Modelos de datos para las entidades.
  - **routes/**: Definición de rutas de la API.
  - **utils/**: Funciones utilitarias, como notificaciones y validaciones.
  - **app.js**: Punto de entrada de la aplicación.

## Funcionalidades

- **Autenticación y Autorización**: Los usuarios pueden iniciar sesión y acceder a funcionalidades según su rol (Cliente, Empleado, Administrador).
- **Gestión de Reservas**: Los clientes pueden crear y listar reservas.
- **Gestión de Salones, Servicios y Turnos**: Los empleados y administradores pueden realizar operaciones BREAD (Crear, Leer, Editar, Eliminar) sobre estas entidades.
- **Notificaciones Automáticas**: Los usuarios reciben notificaciones cuando se confirma una reserva.

## Requisitos

- Node.js
- MySQL
- Dependencias especificadas en `package.json`

## Instalación

1. Clona el repositorio.
2. Instala las dependencias con `npm install`.
3. Configura las variables de entorno en el archivo `.env`.
4. Inicia la aplicación con `npm start`.

## Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o envía un pull request para discutir cambios.

## Licencia

Este proyecto está bajo la Licencia MIT.