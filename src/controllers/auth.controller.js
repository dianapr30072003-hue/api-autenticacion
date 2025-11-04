/**
 * Controlador de Autenticación
 * Maneja la lógica de negocio para registro, login y perfil
 */

const Usuario = require('../models/usario');
const Database = require('../utils/database');

/**
 * Registrar nuevo usuario
 * POST /api/auth/register
 */
const register = async (req, res) => {
    try {
        // 1. Extraer datos del body
        const { username, email, password, fullName } = req.body;

        // 2. Crear instancia de Usuario
        const nuevoUsuario = new Usuario({
            username,
            email,
            password,
            fullName
        });

        // 3. Validar datos
        const validacion = nuevoUsuario.validar();
        if (!validacion.valido) {
            return res.status(400).json({
                success: false,
                message: 'Datos de registro inválidos',
                errors: validacion.errores
            });
        }

        // 4. Verificar que el email no exista
        const emailExistente = await Database.buscarPorEmail(email);
        if (emailExistente) {
            return res.status(409).json({
                success: false,
                message: 'El email ya está registrado',
                error: 'Ya existe una cuenta con este email'
            });
        }

        // 5. Verificar que el username no exista
        const usernameExistente = await Database.buscarPorUsername(username);
        if (usernameExistente) {
            return res.status(409).json({
                success: false,
                message: 'El nombre de usuario no está disponible',
                error: 'Ya existe una cuenta con este username'
            });
        }

        // 6. Encriptar contraseña
        await nuevoUsuario.encriptarPassword();

        // 7. Guardar usuario en la base de datos
        await Database.crearUsuario(nuevoUsuario);

        // 8. Generar token
        const token = nuevoUsuario.generarToken();

        // 9. Retornar respuesta exitosa
        return res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            data: {
                usuario: nuevoUsuario.toJSON(),
                token
            }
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

        // 4. Crear instancia de Usuario con los datos encontrados
        const usuario = new Usuario(usuarioData);