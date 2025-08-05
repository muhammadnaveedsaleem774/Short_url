"use strict";

var express = require('express');

var router = express.Router();

var _require = require('../controllers/user'),
    handleUserSignup = _require.handleUserSignup,
    handleUserLogin = _require.handleUserLogin;

router.post('/', handleUserSignup);
router.post('/login', handleUserLogin);
module.exports = router;