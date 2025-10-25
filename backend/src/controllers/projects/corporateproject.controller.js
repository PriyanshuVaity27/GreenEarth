const { createGenericController } = require('../generic.controller');
const CorporateProject = require('../../models/projects/corporateProject.model');
module.exports = createGenericController(CorporateProject);