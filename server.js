const express = require('express');
const session = require('express-session');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const port = 3000;

// MongoDB connect
connectDB();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Session middleware
app.use(
    session({
        secret: 'bookstoresecret',
        resave: false,
        saveUninitialized: false
    })
);

// View engine
app.set('view engine', 'ejs');

// Routes
app.use('/', authRoutes);
app.use('/', bookRoutes);

app.listen(port, () => {
    console.log('Server started on port 3000');
});