import {EventEmitter} from 'events';

// Crear una instancia de EventEmitter
const emisor = new EventEmitter();

// Definir un evento personalzado
emisor.on('saludo', (nombre) => {
    console.log(`¡Hola ${nombre}!`);
});

// Emitir el evento 'saludo'
emisor.emit('saludo', 'Mundo');