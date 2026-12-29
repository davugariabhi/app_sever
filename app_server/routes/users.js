const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.list);
router.get('/new', userController.createForm);
router.post('/', userController.create);
router.get('/:id', userController.details);

module.exports = router;
