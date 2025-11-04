/**
 * Punto de entrada de la aplicación
 * Inicia el servidor Express
 */

const app = require('./src/app');
const config = require('./src/config/config');

// Iniciar servidor
app.listen(config.server.port, () => {
    console.log('='.repeat(50));
    console.log(`🚀 Servidor iniciado exitosamente`);
    console.log(`📦 Aplicación: ${config.app.name}`);
    console.log(`🔢 Versión: ${config.app.version}`);
    console.log(`🌍 Entorno: ${config.server.env}`);
    console.log(`🔗 URL: http://localhost:${config.server.port}`);
    console.log(`📚 Documentación: http://localhost:${config.server.port}/api/docs`);
    console.log('='.repeat(50));
});

// Manejo de errores no capturados
process.on('unhandledRejection', (error) => {
    console.error('Error no manejado:', error);
    process.exit(1);
});

process.on('uncaughtException', (error) => {
    console.error('Excepción no capturada:', error);
    process.exit(1);
});