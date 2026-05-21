const express = require('express');
const Book = require('../models/Book');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
    if (req.session.user) {
        const books = await Book.find();
        res.render('home', {
            books,
            user: req.session.user
        });
    } else {
        res.render('home', {
            books: [],
            user: null
        });
    }
});

router.get('/add-book', auth, (req, res) => {
    res.render('add-book');
});

router.post('/add-book', auth, async (req, res) => {
    const { title, author, price } = req.body;

    const book = new Book({
        title,
        author,
        price
    });

    await book.save();

    res.redirect('/');
});

router.get('/edit/:id', auth, async (req, res) => {
    const book = await Book.findById(req.params.id);

    res.render('edit-book', { book });
});

router.post('/update/:id', auth, async (req, res) => {
    const { title, author, price } = req.body;

    await Book.findByIdAndUpdate(req.params.id, {
        title,
        author,
        price
    });

    res.redirect('/');
});

router.get('/delete/:id', auth, async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);

    res.redirect('/');
});

module.exports = router;