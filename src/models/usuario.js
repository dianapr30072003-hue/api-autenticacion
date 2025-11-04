/**
 * Modelo Usuario
 * Define la estructura y métodos para el manejo de usuarios
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/config');

class Usuario {
    /**
     * Constructor de la clase Usuario
     * @param {Object} datos - Datos del usuario
     */
    constructor(datos) {
        this.id = datos.id || this.generarId();
        this.username = datos.username;
        this.email = datos.email;
        this.password = datos.password;
        this.fullName = datos.fullName;
        this.isActive = datos.isActive !== undefined ? datos.isActive : true;
        this.createdAt = datos.createdAt || new Date();
        this.updatedAt = datos.updatedAt || new Date();
    }

    /**
     * Genera un ID único para el usuario
     * @returns {string} ID único
     */
    generarId() {
        return 'USR-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * Valida los datos del usuario
     * @returns {Object} { valido: boolean, errores: array }
     */
    validar() {
        const errores = [];

        // Validar username
        if (!this.username || this.username.trim().length < 3) {
            errores.push('El nombre de usuario debe tener al menos 3 caracteres');
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!this.email || !emailRegex.test(this.email)) {
            errores.push('El email no tiene un formato válido');
        }

        // Validar contraseña
        if (!this.password || this.password.length < 6) {
            errores.push('La contraseña debe tener al menos 6 caracteres');
        }

        // Validar nombre completo
        if (!this.fullName || this.fullName.trim().length < 3) {
            errores.push('El nombre completo debe tener al menos 3 caracteres');
        }

        return {
            valido: errores.length === 0,
            errores
        };
    }

    /**
     * Encripta la contraseña del usuario
     * @returns {Promise<void>}
     */
    async encriptarPassword() {
        try {
            // Generar salt y hash de la contraseña
            const salt = await bcrypt.genSalt(config.bcrypt.saltRounds);
            this.password = await bcrypt.hash(this.password, salt);
        } catch (error) {
            throw new Error('Error al encriptar la contraseña: ' + error.message);
        }
    }

    /**
     * Compara una contraseña con la almacenada
     * @param {string} password - Contraseña a comparar
     * @returns {Promise<boolean>} True si coinciden
     */
    async compararPassword(password) {
        try {
            return await bcrypt.compare(password, this.password);
        } catch (error) {
            throw new Error('Error al comparar contraseñas: ' + error.message);
        }
    }

    /**
     * Genera un token JWT para el usuario
     * @returns {string} Token JWT
     */
    generarToken() {
        // Payload del token (datos que se incluyen)
        const payload = {
            id: this.id,
            username: this.username,
            email: this.email
        };

        // Generar y retornar token
        return jwt.sign(payload, config.jwt.secret, {
            expiresIn: config.jwt.expiresIn
        });
    }

    /**
     * Convierte el usuario a JSON sin incluir la contraseña
     * @returns {Object} Usuario sin contraseña
     */
    toJSON() {
        return {
            id: this.id,
            username: this.username,
            email: this.email,
            fullName: this.fullName,
            isActive: this.isActive,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }

    /**
     * Actualiza la fecha de modificación
     */
    actualizarFechaModificacion() {
        this.updatedAt = new Date();
    }
}

module.exports = Usuario;