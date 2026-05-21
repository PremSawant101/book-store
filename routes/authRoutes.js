const express = require('express');
const User = require('../models/User');

const router = express.Router();

router.get('/signup', (req, res) => {
    res.render('signup');
});

router.get('/login', (req, res) => {
    res.render('login');
});

router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;

    const user = new User({
        name,
        email,
        password
    });

    await user.save();

    res.redirect('/login');
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({
        email,
        password
    });

    if (user) {
        req.session.user = user;
        res.redirect('/');
    } else {
        res.send('Invalid Credentials');
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

module.exports = router;