const express = require('express')
const router = new express.Router()
const userController = require('../controllers/usersController')

router.post('/register',userController.registerController)
router.post('/login',userController.loginControler)




module.exports=router