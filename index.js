const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
const dotenv = require('dotenv')
const swaggerUi = require('swagger-ui-express')
const swaggerDocument = require('./swagger.json')
const userRoutes = require('./Routes/userRoutes.js')
const todoRoutes = require('./Routes/todoRoutes.js')

dotenv.config()

const app = express()
app.use(express.json())

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/todoapp'
console.log('Connecting to MongoDB with URI:', mongoUri)
mongoose.connect(mongoUri)
    .then(() => console.log('DB connected'))
    .catch(err => console.error(err))

app.set('view engine', 'pug')
app.set('views', path.join(__dirname, 'views'))

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
app.use('/users', userRoutes)
app.use('/todos', todoRoutes)


const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
