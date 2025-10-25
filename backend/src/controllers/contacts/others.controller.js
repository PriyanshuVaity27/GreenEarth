const { createGenericController } = require('../generic.controller');
const { OtherContact } = require('../../models/contacts');
module.exports = createGenericController(OtherContact);