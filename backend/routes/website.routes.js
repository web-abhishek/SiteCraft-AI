// import generateWebsite from '../controllers/website.controllers.js';
// import isAuth from '../middlewares/isAuth.js';

// import express from 'express'

const {generateWebsite, getWebsiteById} = require('../controllers/website.controllers.js');
const isAuth = require('../middlewares/isAuth.js');
const express = require('express');

const websiteRouter = express.Router();

websiteRouter.post('/generate', isAuth, generateWebsite)
websiteRouter.get('/get-by-id/:id', isAuth, getWebsiteById)

module.exports= websiteRouter;