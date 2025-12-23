const router = require('express').Router()
const userController = require('../Controllers/userController')

//⭐ route params routes (/:id) should be defined after specific routes (/search)
router.post('/',userController.createUser)

router.get('/',userController.getAllUsers)
router.get('/search',userController.liveSearch)
router.get('/:id',userController.getUserById)

router.patch('/:id',userController.updateById)
router.delete('/:id',userController.deleteById)

module.exports = router