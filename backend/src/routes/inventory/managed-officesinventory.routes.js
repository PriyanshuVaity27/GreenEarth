const express = require('express');
const { getEntities, createEntity, updateEntity, deleteEntity } = require('../../controllers/inventory/managed-officesinventory.controller');
const { protect } = require('../../middlewares/auth.middleware');

const router = express.Router();
router.use(protect);
router.route('/').get(getEntities).post(createEntity);
router.route('/:id').put(updateEntity).delete(deleteEntity);
module.exports = router;