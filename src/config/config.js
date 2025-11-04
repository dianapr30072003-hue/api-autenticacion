/**
 * Configuración de la aplicación
 * Este archivo centraliza todas las variables de configuración
 */

// Importar dotenv para leer variables de entorno
require('dotenv').config();

// Exportar objeto de configuración
module.exports = {
    // Configuración del servidor
    server: {
        port: process.env.PORT || 3000,
        env: process.env.NODE_ENV || 'development'
    },

    // Configuración de JWT
    jwt: {
        secret: process.env.JWT_SECRET || 'secreto_por_defecto_CAMBIAR',
        expiresIn: process.env.JWT_EXPIRES_IN || '24h'
    },

    // Configuración de la aplicación
    app: {
        name: process.env.APP_NAME || 'API Autenticación',
        version: process.env.APP_VERSION || '1.0.0'
    },

    // Configuración de bcrypt (rounds de encriptación)
    bcrypt: {
        saltRounds: 10
    }
};