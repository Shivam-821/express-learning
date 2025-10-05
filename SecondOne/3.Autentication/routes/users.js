const express = require('express');
const router = express.Router();
const mongoose = require("mongoose")
mongoose.connect('mongodb://127.0.0.1:27018/authentication')
const plm = require('passport-local-mongoose')

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
})


userSchema.plugin(plm);

module.exports = mongoose.model('user', userSchema);