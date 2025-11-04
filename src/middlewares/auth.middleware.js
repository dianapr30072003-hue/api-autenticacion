/**
 * Middleware de Autenticación
 */
const jwt = require('jsonwebtoken');
const config = require('../config/config');
const Database = require('../utils/database');

const verificarToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'No se proporcionó token de autenticación',
                error: 'Token requerido en header Authorization'
            });
        }

        if (!authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Formato de token inválido',
                error: 'El header debe tener formato: Bearer TOKEN'
            });
        }

        const token = authHeader.substring(7);

        let decoded;
        try {
            decoded = jwt.verify(token, config.jwt.secret);
        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({
                    success: false,
                    message: 'Token expirado',
                    error: 'Por favor, inicia sesión nuevamente'
                });
            }
            return res.status(401).json({
                success: false,
                message: 'Token inválido',
                error: error.message
            });
        }

        const usuario = await Database.buscarPorId(decoded.id);

        if (!usuario) {
            return res.status(401).json({
                success: false,
                message: 'Usuario no encontrado',
                error: 'El usuario del token no existe'
            });
        }

        if (!usuario.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Usuario inactivo',
                error: 'Esta cuenta ha sido desactivada'
            });
        }

        req.usuario = usuario;
        next();

    } catch (error) {
        console.error('Error en middleware de autenticación:', error);
        return res.status(500).json({
            success: false,
            message: 'Error en el servidor',
            error: error.message
        });
    }
};

module.exports = { verificarToken };
