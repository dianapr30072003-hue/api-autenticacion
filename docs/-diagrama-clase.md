# Diagrama de Clases

## Clase Usuario

### Atributos:
- `id`: String (único, generado automáticamente)
- `username`: String (único, requerido, min 3 caracteres)
- `email`: String (único, requerido, formato email)
- `password`: String (requerido, encriptado, min 6 caracteres)
- `fullName`: String (requerido)
- `createdAt`: Date (automático)
- `updatedAt`: Date (automático)
- `isActive`: Boolean (default: true)

### Métodos:
- `validar()`: Valida los datos del usuario
- `encriptarPassword()`: Encripta la contraseña usando bcrypt
- `compararPassword(password)`: Compara una contraseña con la almacenada
- `generarToken()`: Genera un JWT para el usuario
- `toJSON()`: Retorna el objeto sin la contraseña

---

## Clase AuthController

### Métodos:
- `register(req, res)`: Maneja el registro de usuarios
- `login(req, res)`: Maneja el inicio de sesión
- `getProfile(req, res)`: Obtiene el perfil del usuario autenticado

---

## Clase AuthMiddleware

### Métodos:
- `verificarToken(req, res, next)`: Valida el token JWT

---

## Clase Validator

### Métodos:
- `validarRegistro(datos)`: Valida datos de registro
- `validarLogin(datos)`: Valida datos de login
- `esEmailValido(email)`: Verifica formato de email
- `esPasswordSeguro(password)`: Verifica seguridad de contraseña