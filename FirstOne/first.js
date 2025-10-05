const express = require('express');
// import express from 'express'
const app = express()

const port = 3000;

app.get('/', (req, res) => {
    res.send("appaka kya hall chal hai")
})

app.listen(port)