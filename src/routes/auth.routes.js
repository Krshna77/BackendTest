const express = require('express')
const { authRegisterController, authcontrollerLogin } = require('../controllers/auth.controller')


const router = express.Router()

router.post('/signUp', authRegisterController)
router.post('/Login', authcontrollerLogin)

module.exports = router