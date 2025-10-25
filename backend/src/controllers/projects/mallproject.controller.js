const { createGenericController } = require('../generic.controller');
const MallProject = require('../../models/projects/MallProject.model');
module.exports = createGenericController(MallProject);