const { createGenericController } = require('../generic.controller');
const RetailMall = require('../../models/inventory/RetailMall.model');
module.exports = createGenericController(RetailMall);