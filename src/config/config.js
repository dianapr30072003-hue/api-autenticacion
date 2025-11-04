/**
 * Configuración de la aplicación
 */
require('dotenv').config();

module.exports = {
    server: {
        port: process.env.PORT || 3000,
        env: process.env.NODE_ENV || 'development'
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'secreto_por_defecto_CAMBIAR',
        expiresIn: process.env.JWT_EXPIRES_IN || '24h'
    },
    app: {
        name: process.env.APP_NAME || 'API Autenticación',
        version: process.env.APP_VERSION || '1.0.0'
    },
    bcrypt: {
        saltRounds: 10
    }
};
