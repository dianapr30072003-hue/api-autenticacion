/**
 * Modelo Usuario
 */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/config');

class Usuario {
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

    generarId() {
        return 'USR-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    validar() {
        const errores = [];
        if (!this.username || this.username.trim().length < 3) {
            errores.push('El nombre de usuario debe tener al menos 3 caracteres');
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!this.email || !emailRegex.test(this.email)) {
            errores.push('El email no tiene un formato válido');
        }
        if (!this.password || this.password.length < 6) {
            errores.push('La contraseña debe tener al menos 6 caracteres');
        }
        if (!this.fullName || this.fullName.trim().length < 3) {
            errores.push('El nombre completo debe tener al menos 3 caracteres');
        }
        return { valido: errores.length === 0, errores };
    }

    async encriptarPassword() {
        try {
            const salt = await bcrypt.genSalt(config.bcrypt.saltRounds);
            this.password = await bcrypt.hash(this.password, salt);
        } catch (error) {
            throw new Error('Error al encriptar la contraseña: ' + error.message);
        }
    }

    async compararPassword(password) {
        try {
            return await bcrypt.compare(password, this.password);
        } catch (error) {
            throw new Error('Error al comparar contraseñas: ' + error.message);
        }
    }

    generarToken() {
        const payload = { id: this.id, username: this.username, email: this.email };
        return jwt.sign(payload, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
    }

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

    actualizarFechaModificacion() {
        this.updatedAt = new Date();
    }
}

module.exports = Usuario;
