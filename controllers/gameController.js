const mongoose = require('mongoose');

const VideoJuegosSchema = new mongoose.Schema({
    titulo: String,
    plataforma: String,
    genero: String,
    fecha_lanzamiento: Date,
    estado: String,
    prioridad: Number,
    fecha_agregado: {type: Date, default: Date.now}
});

const Game = mongoose.model('gameDB', VideoJuegosSchema,'VideoJuegos');

// Crear un juego
exports.crearjuego = async (req, res) => {
    try {
        const game = new Game(req.body);
        await game.save();
        res.status(201).json(game);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Obtener todos los juegos
exports.obtenerjuegos = async (req, res) => {
    try {
        const games = await Game.find();
        res.json(games);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Obtener un juego por ID
exports.obtenerjuegoporid = async (req, res) => {
    try {
        const game = await Game.findById(req.params.id);
        if (!game) return res.status(404).json({ error: 'Game not found' });
        res.json(game);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Actualizar un juego
exports.actualizarjuego = async (req, res) => {
    try {
        const game = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!game) return res.status(404).json({ error: 'Game not found' });
        res.json(game);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Eliminar un juego
exports.borrarjuego = async (req, res) => {
    try {
        const game = await Game.findByIdAndDelete(req.params.id);
        if (!game) return res.status(404).json({ error: 'Game not found' });
        res.json({ message: 'Game deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
