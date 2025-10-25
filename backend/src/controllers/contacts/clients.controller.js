const { createGenericController } = require('../generic.controller');
const { Client } = require('../../models/contacts'); // Imports Client model from index.js
module.exports = createGenericController(Client);