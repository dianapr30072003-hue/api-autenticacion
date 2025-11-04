/**
 * Servicio de Base de Datos Simulada
 * Simula operaciones de base de datos usando archivos JSON
 */

const fs = require('fs').promises;
const path = require('path');

// Ruta al archivo de usuarios
const USUARIOS_FILE = path.join(__dirname, '../../data/usuarios.json');

class Database {
    /**
     * Lee todos los usuarios del archivo
     * @returns {Promise<Array>} Array de usuarios
     */
    static async leerUsuarios() {
        try {
            const data = await fs.readFile(USUARIOS_FILE, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            // Si el archivo no existe, retornar array vacío
            if (error.code === 'ENOENT') {
                return [];
            }
            throw new Error('Error al leer usuarios: ' + error.message);
        }
    }

    /**
     * Guarda el array de usuarios en el archivo
     * @param {Array} usuarios - Array de usuarios
     * @returns {Promise<void>}
     */
    static async guardarUsuarios(usuarios) {
        try {
            await fs.writeFile(
                USUARIOS_FILE,
                JSON.stringify(usuarios, null, 2),
                'utf8'
            );
        } catch (error) {
            throw new Error('Error al guardar usuarios: ' + error.message);
        }
    }

    /**
     * Busca un usuario por email
     * @param {string} email - Email del usuario
     * @returns {Promise<Object|null>} Usuario encontrado o null
     */
    static async buscarPorEmail(email) {
        const usuarios = await this.leerUsuarios();
        return usuarios.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
    }

    /**
     * Busca un usuario por username
     * @param {string} username - Nombre de usuario
     * @returns {Promise<Object|null>} Usuario encontrado o null
     */
    static async buscarPorUsername(username) {
        const usuarios = await this.leerUsuarios();
        return usuarios.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
    }

    /**
     * Busca un usuario por ID
     * @param {string} id - ID del usuario
     * @returns {Promise<Object|null>} Usuario encontrado o null
     */
    static async buscarPorId(id) {
        const usuarios = await this.leerUsuarios();
        return usuarios.find(u => u.id === id) || null;
    }

    /**
     * Busca un usuario por email o username
     * @param {string} identificador - Email o username
     * @returns {Promise<Object|null>} Usuario encontrado o null
     */
    static async buscarPorEmailOUsername(identificador) {
        const usuarios = await this.leerUsuarios();
        return usuarios.find(u => 
            u.email.toLowerCase() === identificador.toLowerCase() ||
            u.username.toLowerCase() === identificador.toLowerCase()
        ) || null;
    }

    /**
     * Crea un nuevo usuario
     * @param {Object} usuario - Datos del usuario
     * @returns {Promise<Object>} Usuario creado
     */
    static async crearUsuario(usuario) {
        const usuarios = await this.leerUsuarios();
        usuarios.push(usuario);
        await this.guardarUsuarios(usuarios);
        return usuario;
    }

    /**
     * Actualiza un usuario existente
     * @param {string} id - ID del usuario
     * @param {Object} datosActualizados - Nuevos datos
     * @returns {Promise<Object|null>} Usuario actualizado o null
     */
    static async actualizarUsuario(id, datosActualizados) {
        const usuarios = await this.leerUsuarios();
        const indice = usuarios.findIndex(u => u.id === id);
        
        if (indice === -1) {
            return null;
        }

        usuarios[indice] = { ...usuarios[indice], ...datosActualizados };
        await this.guardarUsuarios(usuarios);
        return usuarios[indice];
    }

    /**
     * Elimina un usuario
     * @param {string} id - ID del usuario
     * @returns {Promise<boolean>} True si se eliminó
     */
    static async eliminarUsuario(id) {
        const usuarios = await this.leerUsuarios();
        const usuariosFiltrados = usuarios.filter(u => u.id !== id);
        
        if (usuarios.length === usuariosFiltrados.length) {
            return false; // No se encontró el usuario
        }

        await this.guardarUsuarios(usuariosFiltrados);
        return true;
    }

    /**
     * Obtiene todos los usuarios
     * @returns {Promise<Array>} Array de usuarios
     */
    static async obtenerTodos() {
        return await this.leerUsuarios();
    }
}

module.exports = Database;