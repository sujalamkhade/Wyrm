const express = require('express');
const router = express.Router();
const authorsController = require('../controllers/authors.controller');

router.get('/', authorsController.getAllAuthors);

router.get('/:id', authorsController.getAuthorById);

router.get('/:id/books', authorsController.getBooksByAuthor);

module.exports = router;