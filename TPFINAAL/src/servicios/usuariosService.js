import Usuarios from "../db/usuarios.js";

export default class UsuariosService {

    constructor(){
        this.usuarios = new Usuarios();
    }

    // --- Funciones de Autenticación (Existentes) ---
    
    buscar = (nombre_usuario, contrasenia) => {
        return this.usuarios.buscar(nombre_usuario, contrasenia);
    }

    buscarPorId = (usuario_id) => {
        return this.usuarios.buscarPorId(usuario_id);
    }

    // --- Funciones del BREAD (Nuevas) ---

    buscarClientes = () => {
    return this.usuarios.buscarClientes();
}

    buscarTodos = () => {
        return this.usuarios.buscarTodos();
    }

    buscarDetallePorId = (usuario_id) => {
        return this.usuarios.buscarDetallePorId(usuario_id);
    }

    crear = (usuario) => {
        return this.usuarios.crear(usuario);
    }

    modificar = async (usuario_id, usuario) => {
        // Verificamos si el usuario existe antes de modificar
        const existe = await this.usuarios.buscarDetallePorId(usuario_id);
        if (!existe) {
            return null;
        }
        return this.usuarios.modificar(usuario_id, usuario);
    }

    eliminar = (usuario_id) => {
        return this.usuarios.eliminar(usuario_id);
    }
}