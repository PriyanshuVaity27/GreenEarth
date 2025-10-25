const { createGenericController } = require('../generic.controller');
const MallDeveloper = require('../../models/developers/MallDeveloper.model');
module.exports = createGenericController(MallDeveloper);