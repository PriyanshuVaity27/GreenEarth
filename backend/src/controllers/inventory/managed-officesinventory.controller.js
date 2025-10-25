const { createGenericController } = require('../generic.controller');
const ManagedOffice = require('../../models/inventory/ManagedOffice.model');
module.exports = createGenericController(ManagedOffice);