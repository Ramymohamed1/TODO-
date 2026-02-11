const Todo = require('../models/todo')

exports.createTodo = async (req, res) => {
    try {
        const todo = await Todo.create({ ...req.body, userId: req.userId })
        res.status(201).json(todo)
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}

exports.getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({ userId: req.userId })
        res.json(todos)
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}

exports.getUserTodos = async (req, res) => {
    try {
        const todos = await Todo.find({ userId: req.params.userId })
        res.json(todos)
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}

exports.updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id)
        if (!todo) {
            return res.status(404).json({ error: 'Todo not found' })
        }
        if (todo.userId.toString() !== req.userId) {
            return res.status(403).json({ error: 'You are not authorized to update this todo' })
        }
        const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.json(updatedTodo)
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}

exports.deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id)
        if (!todo) {
            return res.status(404).json({ error: 'Todo not found' })
        }
        if (todo.userId.toString() !== req.userId) {
            return res.status(403).json({ error: 'You are not authorized to delete this todo' })
        }
        await Todo.findByIdAndDelete(req.params.id)
        res.json({ message: 'Todo deleted' })
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
}
