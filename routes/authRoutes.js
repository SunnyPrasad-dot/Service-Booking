let router = require('express').Router();
let { signup, login, refresh } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.post('/refresh', refresh);

module.exports = router