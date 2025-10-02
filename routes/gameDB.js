const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');


router.post('/games', gameController.crearjuego);          // Crear
router.get('/games', gameController.obtenerjuegos);        // Obtener todos
router.get('/games/:id', gameController.obtenerjuegoporid);// Obtener uno
router.put('/games/:id', gameController.actualizarjuego);  // Actualizar
router.delete('/games/:id', gameController.borrarjuego);   // Eliminar

module.exports = router;
