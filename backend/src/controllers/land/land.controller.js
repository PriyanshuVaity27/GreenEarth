const { createGenericController } = require('../generic.controller');
const Land = require('../../models/Land.model');
module.exports = createGenericController(Land);