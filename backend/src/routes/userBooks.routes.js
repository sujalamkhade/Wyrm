const express = require('express');
const router = express.Router();
const userBooksController = require('../controllers/userBooks.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.patch('/status',requireAuth, userBooksController.upsertUserBookStatus);

module.exports = router;