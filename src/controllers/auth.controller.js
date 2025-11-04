/**
 * Controlador de Autenticación
 * Maneja la lógica de negocio para registro, login y perfil
 */
const Usuario = require('../models/usuario');
const Database = require('../utils/database');

/**
 * Registrar nuevo usuario
 * POST /api/auth/register
 */
const register = async (req, res) => {
    try {
        const { username, email, password, fullName } = req.body;
        const nuevoUsuario = new Usuario({ username, email, password, fullName });
        
        const validacion = nuevoUsuario.validar();
        if (!validacion.valido) {
            return res.status(400).json({
                success: false,
                message: 'Datos de registro inválidos',
                errors: validacion.errores
            });
        }

        const emailExistente = await Database.buscarPorEmail(email);
        if (emailExistente) {
            return res.status(409).json({
                success: false,
                message: 'El email ya está registrado',
                error: 'Ya existe una cuenta con este email'
            });
        }

        const usernameExistente = await Database.buscarPorUsername(username);
        if (usernameExistente) {
            return res.status(409).json({
                success: false,
                message: 'El nombre de usuario no está disponible',
                error: 'Ya existe una cuenta con este username'
            });
        }

        await nuevoUsuario.encriptarPassword();
        await Database.crearUsuario(nuevoUsuario);
        const token = nuevoUsuario.generarToken();

        return res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            data: { usuario: nuevoUsuario.toJSON(), token }
        });
    } catch (error) {
        console.error('Error en register:', error);
        return res.status(500).json({
            success: false,
            message: 'Error al registrar usuario',
            error: error.message
        });
    }
};

/**
 * Iniciar sesión
 * POST /api/auth/login
 */
const login = async (req, res) => {
    try {
        // 1. Extraer credenciales del body
        const { identifier, password } = req.body;

        // 2. Validar que se proporcionaron credenciales
        if (!identifier || !password) {
            return res.status(400).json({
                success: false,
                message: 'Credenciales incompletas',
                error: 'Se requiere email/username y contraseña'
            });
        }

        // 3. Buscar usuario por email o username
        const usuarioData = await Database.buscarPorEmailOUsername(identifier);
        
        if (!usuarioData) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas',
                error: 'Email/username o contraseña incorrectos'
            });
        }

        const usuario = new Usuario(usuarioData);
        const passwordCorrecto = await usuario.compararPassword(password);
        
        if (!passwordCorrecto) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas',
                error: 'Email/username o contraseña incorrectos'
            });
        }

        if (!usuario.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Cuenta inactiva',
                error: 'Esta cuenta ha sido desactivada'
            });
        }

        const token = usuario.generarToken();

        return res.status(200).json({
            success: true,
            message: 'Inicio de sesión exitoso',
            data: { usuario: usuario.toJSON(), token }
        });
    } catch (error) {
        console.error('Error en login:', error);
        return res.status(500).json({
            success: false,
            message: 'Error al iniciar sesión',
            error: error.message
        });
    }
};

const getProfile = async (req, res) => {
    try {
        const usuario = new Usuario(req.usuario);
        return res.status(200).json({
            success: true,
            message: 'Perfil obtenido exitosamente',
            data: { usuario: usuario.toJSON() }
        });
    } catch (error) {
        console.error('Error en getProfile:', error);
        return res.status(500).json({
            success: false,
            message: 'Error al obtener perfil',
            error: error.message
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        const { fullName, username } = req.body;
        const usuarioId = req.usuario.id;

        if (!fullName && !username) {
            return res.status(400).json({
                success: false,
                message: 'No se proporcionaron datos para actualizar'
            });
        }

        if (username && username !== req.usuario.username) {
            const usernameExistente = await Database.buscarPorUsername(username);
            if (usernameExistente) {
                return res.status(409).json({
                    success: false,
                    message: 'El nombre de usuario no está disponible'
                });
            }
        }

        const datosActualizados = { updatedAt: new Date() };
        if (fullName) datosActualizados.fullName = fullName;
        if (username) datosActualizados.username = username;

        const usuarioActualizado = await Database.actualizarUsuario(usuarioId, datosActualizados);

        return res.status(200).json({
            success: true,
            message: 'Perfil actualizado exitosamente',
            data: { usuario: new Usuario(usuarioActualizado).toJSON() }
        });
    } catch (error) {
        console.error('Error en updateProfile:', error);
        return res.status(500).json({
            success: false,
            message: 'Error al actualizar perfil',
            error: error.message
        });
    }
};

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const usuarioId = req.usuario.id;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Se requiere contraseña actual y nueva contraseña'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'La nueva contraseña debe tener al menos 6 caracteres'
            });
        }

        const usuario = new Usuario(req.usuario);
        const passwordCorrecto = await usuario.compararPassword(currentPassword);
        
        if (!passwordCorrecto) {
            return res.status(401).json({
                success: false,
                message: 'La contraseña actual es incorrecta'
            });
        }

        const usuarioConNuevaPassword = new Usuario({ ...req.usuario, password: newPassword });
        await usuarioConNuevaPassword.encriptarPassword();

        await Database.actualizarUsuario(usuarioId, {
            password: usuarioConNuevaPassword.password,
            updatedAt: new Date()
        });

        return res.status(200).json({
            success: true,
            message: 'Contraseña actualizada exitosamente'
        });
    } catch (error) {
        console.error('Error en changePassword:', error);
        return res.status(500).json({
            success: false,
            message: 'Error al cambiar contraseña',
            error: error.message
        });
    }
};

module.exports = { register, login, getProfile, updateProfile, changePassword };
