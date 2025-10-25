const { createGenericController } = require('../generic.controller');
const WarehouseDeveloper = require('../../models/developers/WarehouseDeveloper.model');
module.exports = createGenericController(WarehouseDeveloper);