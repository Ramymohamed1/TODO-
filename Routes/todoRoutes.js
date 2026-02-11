const router = require('express').Router()
const controller = require('../controllers/todoControllers')
const { auth, restrictTo } = require('../auth/auth')

router.post('/', auth, controller.createTodo)
router.get('/', auth, restrictTo('admin'), controller.getTodos)
router.get('/user/:userId', auth, restrictTo('admin', 'user'), controller.getUserTodos)
router.patch('/:id', auth ,controller.updateTodo)
router.delete('/:id', auth, controller.deleteTodo)

module.exports = route