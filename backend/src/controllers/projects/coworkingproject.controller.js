const { createGenericController } = require('../generic.controller');
const CoworkingProject = require('../../models/projects/CoworkingProject.model');
module.exports = createGenericController(CoworkingProject);