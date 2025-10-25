const { createGenericController } = require('../generic.controller');
const { Broker } = require('../../models/contacts');
module.exports = createGenericController(Broker);