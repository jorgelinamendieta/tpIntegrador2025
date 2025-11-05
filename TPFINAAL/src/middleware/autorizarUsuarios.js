// src/middleware/autorizarUsuarios.js
export default function autorizarUsuarios(perfilAutorizados = []) {

    return (req, res, next) => {
        // Passport ya puso la info del usuario en req.user
        const usuario = req.user;

        // Si no hay usuario o el rol no está permitido
        if (!usuario || !perfilAutorizados.includes(usuario.tipo_usuario)) {
            return res.status(403).json({
                estado: "Falla",
                mensaje: "Acceso denegado. No tiene permisos suficientes."
            })
        }
        next();
    }
}