let mongoose = require('mongoose')
let Schema = mongoose.Schema

let VideoJuegosSchema = Schema ({
  titulo: String,
  plataforma: String,
  genero: String,
  fecha_lanzamiento: Date,
  estado: String,
  prioridad: Number,
  fecha_agregado: {type: Date, default: Date.now}
})

module.exports = mongoose.model('gameDB',VideoJuegosSchema, 'VideoJuegos')