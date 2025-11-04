/**
 * Servicio de Base de Datos Simulada
 */
const fs = require('fs').promises;
const path = require('path');

const USUARIOS_FILE = path.join(__dirname, '../../data/usuarios.json');

class Database {
    static async leerUsuarios() {
        try {
            const data = await fs.readFile(USUARIOS_FILE, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            if (error.code === 'ENOENT') return [];
            throw new Error('Error al leer usuarios: ' + error.message);
        }
    }

    static async guardarUsuarios(usuarios) {
        try {
            await fs.writeFile(USUARIOS_FILE, JSON.stringify(usuarios, null, 2), 'utf8');
        } catch (error) {
            throw new Error('Error al guardar usuarios: ' + error.message);
        }
    }

    static async buscarPorEmail(email) {
        const usuarios = await this.leerUsuarios();
        return usuarios.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
    }

    static async buscarPorUsername(username) {
        const usuarios = await this.leerUsuarios();
        return usuarios.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
    }

    static async buscarPorId(id) {
        const usuarios = await this.leerUsuarios();
        return usuarios.find(u => u.id === id) || null;
    }

    static async buscarPorEmailOUsername(identificador) {
        const usuarios = await this.leerUsuarios();
        return usuarios.find(u => 
            u.email.toLowerCase() === identificador.toLowerCase() ||
            u.username.toLowerCase() === identificador.toLowerCase()
        ) || null;
    }

    static async crearUsuario(usuario) {
        const usuarios = await this.leerUsuarios();
        usuarios.push(usuario);
        await this.guardarUsuarios(usuarios);
        return usuario;
    }

    static async actualizarUsuario(id, datosActualizados) {
        const usuarios = await this.leerUsuarios();
        const indice = usuarios.findIndex(u => u.id === id);
        if (indice === -1) return null;
        usuarios[indice] = { ...usuarios[indice], ...datosActualizados };
        await this.guardarUsuarios(usuarios);
        return usuarios[indice];
    }

    static async eliminarUsuario(id) {
        const usuarios = await this.leerUsuarios();
        const usuariosFiltrados = usuarios.filter(u => u.id !== id);
        if (usuarios.length === usuariosFiltrados.length) return false;
        await this.guardarUsuarios(usuariosFiltrados);
        return true;
    }

    static async obtenerTodos() {
        return await this.leerUsuarios();
    }
}

module.exports = Database;
