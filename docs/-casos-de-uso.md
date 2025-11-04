# Casos de Uso - API de Autenticación

## CU01 - Registrar Usuario

**Actor:** Usuario no registrado

**Precondiciones:**
- El usuario no debe estar registrado previamente
- El email debe ser único

**Flujo Principal:**
1. El usuario envía petición POST a /api/auth/register
2. El sistema valida los datos recibidos
3. El sistema verifica que el email no exista
4. El sistema verifica que el username no exista
5. El sistema encripta la contraseña
6. El sistema guarda el usuario
7. El sistema retorna confirmación con datos del usuario

**Flujo Alternativo 1 - Datos inválidos:**
3a. Si los datos son inválidos
   - El sistema retorna error 400 con detalles de validación

**Flujo Alternativo 2 - Email duplicado:**
4a. Si el email ya existe
   - El sistema retorna error 409 "Email ya registrado"

**Flujo Alternativo 3 - Username duplicado:**
5a. Si el username ya existe
   - El sistema retorna error 409 "Nombre de usuario no disponible"

**Postcondiciones:**
- Usuario creado en la base de datos
- Contraseña almacenada de forma encriptada

---

## CU02 - Iniciar Sesión

**Actor:** Usuario registrado

**Precondiciones:**
- El usuario debe estar registrado

**Flujo Principal:**
1. El usuario envía petición POST a /api/auth/login
2. El sistema busca el usuario por email/username
3. El sistema verifica la contraseña
4. El sistema genera token JWT
5. El sistema retorna token y datos del usuario

**Flujo Alternativo 1 - Usuario no encontrado:**
2a. Si el usuario no existe
   - El sistema retorna error 401 "Credenciales inválidas"

**Flujo Alternativo 2 - Contraseña incorrecta:**
3a. Si la contraseña no coincide
   - El sistema retorna error 401 "Credenciales inválidas"

**Postcondiciones:**
- Token JWT generado y retornado
- Usuario autenticado

---

## CU03 - Obtener Perfil

**Actor:** Usuario autenticado

**Precondiciones:**
- El usuario debe tener un token válido

**Flujo Principal:**
1. El usuario envía petición GET a /api/auth/profile con token
2. El sistema valida el token
3. El sistema extrae el ID del usuario del token
4. El sistema busca y retorna los datos del usuario

**Flujo Alternativo 1 - Token inválido:**
2a. Si el token es inválido
   - El sistema retorna error 401 "Token inválido"

**Flujo Alternativo 2 - Token expirado:**
2b. Si el token expiró
   - El sistema retorna error 401 "Token expirado"

**Postcondiciones:**
- Datos del usuario retornados