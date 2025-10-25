const { createGenericController } = require('../generic.controller');
const CoworkingDeveloper = require('../../models/developers/CoworkingDeveloper.model');
module.exports = createGenericController(CoworkingDeveloper);