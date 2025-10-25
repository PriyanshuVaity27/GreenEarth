const { createGenericController } = require('../generic.controller');
const { IndividualOwner } = require('../../models/contacts');
module.exports = createGenericController(IndividualOwner);