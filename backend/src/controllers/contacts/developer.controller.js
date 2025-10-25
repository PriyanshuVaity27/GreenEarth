const { createGenericController } = require('../generic.controller');
const { DeveloperContact } = require('../../models/contacts');
module.exports = createGenericController(DeveloperContact);