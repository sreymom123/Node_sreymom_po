"use strict";
const exp = require('express');
const productRouterInstance = require('./routes');
const application = exp();
// Middleware
application.use(exp.json());
// Routes
application.use('/api/products', productRouterInstance);
module.exports = application;
