const router = require('express').Router()
const controller = require('../controllers/userControllers')
const { auth } = require('../auth/auth')
const { restrictTo } = require('../auth/auth')

router.post('/', controller.createUser)
router.post('/login', controller.login)
router.post('/refresh', controller.refreshToken)
router.get('/', auth, restrictTo('admin', 'user'), controller.getUsers)
router.patch('/:id', auth, restrictTo('admin'), controller.updateUser)
router.delete('/:id', auth, restrictTo('admin'), controller.deleteUser)

module.exports = router



