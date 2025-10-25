const { createGenericController } = require('../generic.controller');
const WarehouseProject = require('../../models/projects/WarehouseProject.model');
module.exports = createGenericController(WarehouseProject);