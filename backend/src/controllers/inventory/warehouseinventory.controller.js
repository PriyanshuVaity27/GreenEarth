const { createGenericController } = require('../generic.controller');
const WarehouseInventory = require('../../models/inventory/WarehouseInventory.model');
module.exports = createGenericController(WarehouseInventory);