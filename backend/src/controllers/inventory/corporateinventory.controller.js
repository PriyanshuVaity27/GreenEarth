const { createGenericController } = require('../generic.controller');
const CorporateBuilding = require('../../models/inventory/CorporateBuilding.model');
module.exports = createGenericController(CorporateBuilding);