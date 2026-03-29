const express = require ('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');
const {requireAuth} = require ('../middleware/auth.middleware');

router.get('/:id/library', usersController.getUsersLibrary);
router.post('/signup', usersController.createUser);

router.get('/me',requireAuth, usersController.getUserData);
router.put('/me',requireAuth, usersController.editUserData)
module.exports = router;