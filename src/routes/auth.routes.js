/**
 * Rutas de Autenticación
 * Define los endpoints de la API relacionados con autenticación
 */

const express = require('express');
const router = express.Router();

// Importar controlador y middleware
const authController = require('../controllers/auth.controller');
const { verificarToken } = require('../middlewares/auth.middleware');

/**
 * @route   POST /api/auth/register
 * @desc    Registrar nuevo usuario
 * @access  Público
 */
router.post('/register', authController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Iniciar sesión
 * @access  Público
 */
router.post('/login', authController.login);

/**
 * @route   GET /api/auth/profile
 * @desc    Obtener perfil del usuario autenticado
 * @access  Privado (requiere token)
 */
router.get('/profile', verificarToken, authController.getProfile);

/**
 * @route   PUT /api/auth/profile
 * @desc    Actualizar perfil del usuario autenticado
 * @access  Privado (requiere token)
 */
router.put('/profile', verificarToken, authController.updateProfile);

/**
 * @route   PUT /api/auth/change-password
 * @desc    Cambiar contraseña del usuario autenticado
 * @access  Privado (requiere token)
 */
router.put('/change-password', verificarToken, authController.changePassword);

module.exports = router;