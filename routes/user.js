const express = require('express');
const router = express.Router();

const db = require('../db');
const fs = require('fs');
const md5 = require('md5');
const { exec } = require('child_process');
const path = require('path');

const SECRET_KEY = "123456";

// Home Page
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/index.html'));
});

// SQL Injection
router.get('/login', (req, res) => {

    const username = req.query.username;
    const password = req.query.password;

    const query =
        "SELECT * FROM users WHERE username='" +
        username +
        "' AND password='" +
        password +
        "'";

    db.all(query, (err, rows) => {

        if (err) {
            return res.send(err.message);
        }

        res.send(rows);

    });

});

// Weak Hash
router.get('/hash', (req, res) => {

    const hash = md5(req.query.password || "");

    res.send(hash);

});

// Command Injection
router.get('/ping', (req, res) => {

    exec("ping " + req.query.host, (err, stdout) => {

        if (err) {
            return res.send(err.message);
        }

        res.send(stdout);

    });

});

// Path Traversal
router.get('/read', (req, res) => {

    fs.readFile(req.query.file, 'utf8', (err, data) => {

        if (err) {
            return res.send(err.message);
        }

        res.send(data);

    });

});

// Hardcoded Secret
router.get('/secret', (req, res) => {

    res.send("API KEY = " + SECRET_KEY);

});

module.exports = router;