const User = require('../models/user')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body)
        const { password, ...userWithoutPassword } = user.toObject()
        res.status(201).json(userWithoutPassword)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
}

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body
        const user = await User.findOne({ username })
        if (!user) return res.status(401).json({ error: 'Invalid User' })

        const valid = await bcrypt.compare(password, user.password)
        if (!valid) return res.status(401).json({ error: 'Invalid password' })

        const accessToken = jwt.sign({ id: user._id, role: user.role }, process.env.ACCESS_SECRET, { expiresIn: '24h' })
        const refreshToken = jwt.sign({ id: user._id }, process.env.REFRESH_SECRET, { expiresIn: '7d' })

        res.json({ accessToken, refreshToken })
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}

exports.refreshToken = (req, res) => {
    const { token } = req.body
    if (!token) return res.status(400).json({ error: 'Refresh token is required' })

    jwt.verify(token, process.env.REFRESH_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ error: 'Invalid or expired refresh token' })

        const accessToken = jwt.sign(
            { id: decoded.id, role: decoded.role },
            process.env.ACCESS_SECRET,
            { expiresIn: '6h' }
        )

        res.json({ accessToken })
    })
}

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('firstName username role')
        res.json(users)
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}

exports.updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!user) return res.status(404).json({ error: 'User not found' })
        res.json(user)
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) return res.status(404).json({ error: 'User not found' })
        res.json({ message: 'User deleted' })
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}

const Todo = require('../models/todo.js')

exports.renderHome = async (req, res) => {
    try {
        const todos = await Todo.find().select('title')
        res.render('home', { todos: todos || [] })
    } catch (error) {
        res.status(500).send('Error loading todos')
    }
}