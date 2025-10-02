const express = require('express')
const gameDB_routes = require('./routes/gameDB')

const app = express()

// settings
app.set('port', process.env.PORT || 3000)

// middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}))

// routes
app.use('/api/', gameDB_routes)

module.exports = app