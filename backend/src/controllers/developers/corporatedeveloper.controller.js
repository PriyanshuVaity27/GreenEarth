
const { createGenericController } = require('../generic.controller');
const CorporateDeveloper = require('../../models/developers/CorporateDeveloper.model');
module.exports = createGenericController(CorporateDeveloper);