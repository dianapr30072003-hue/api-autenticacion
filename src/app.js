/**
 * Configuración de la aplicación Express
 */
const express = require('express');
const cors = require('cors');
const config = require('./config/config');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    const fecha = new Date().toISOString();
    console.log(`[${fecha}] ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Bienvenido a la API de Autenticación',
        version: config.app.version,
        endpoints: {
            register: 'POST /api/auth/register',
            login: 'POST /api/auth/login',
            profile: 'GET /api/auth/profile (requiere token)',
            updateProfile: 'PUT /api/auth/profile (requiere token)',
            changePassword: 'PUT /api/auth/change-password (requiere token)'
        },
        documentation: '/api/docs'
    });
});

app.get('/api/docs', (req, res) => {
    res.json({
        success: true,
        api: config.app.name,
        version: config.app.version,
        endpoints: [
            {
                method: 'POST',
                path: '/api/auth/register',
                description: 'Registrar nuevo usuario',
                access: 'Público'
            },
            {
                method: 'POST',
                path: '/api/auth/login',
                description: 'Iniciar sesión',
                access: 'Público'
            },
            {
                method: 'GET',
                path: '/api/auth/profile',
                description: 'Obtener perfil',
                access: 'Privado'
            }
        ]
    });
});

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada',
        error: `No se encontró ${req.method} ${req.url}`
    });
});

app.use((error, req, res, next) => {
    console.error('Error no manejado:', error);
    res.status(error.status || 500).json({
        success: false,
        message: 'Error en el servidor',
        error: config.server.env === 'development' ? error.message : 'Error interno del servidor'
    });
});

module.exports = app;