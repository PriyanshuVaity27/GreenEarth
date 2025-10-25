// src/services/generic.service.js
const User = require('../models/User.model');
const PendingAction = require('../models/PendingAction.model');

// Helper function to build the query filter based on user role (Copied from leads.service for consistency)
const buildVisibilityFilter = async (user) => {
    if (user.role === 'admin') {
        return {}; 
    }

    const adminUser = await User.findOne({ role: 'admin' });
    const adminId = adminUser ? adminUser._id : null;

    return { 
        createdBy: { $in: [user._id, adminId].filter(id => id) }
    };
};

// ==========================================================
// GENERIC CRUD FUNCTIONS
// ==========================================================

const getEntities = async (Model, user) => {
    const filter = await buildVisibilityFilter(user);
    const entities = await Model.find(filter)
        .sort({ createdAt: -1 })
        .populate('createdBy', 'username role');
    return entities;
};

const createEntity = async (Model, data, userId) => {
    const entity = await Model.create({
        ...data,
        createdBy: userId,
    });
    return entity;
};

// ==========================================================
// ADMIN DIRECT ACTIONS
// ==========================================================

const adminUpdateEntity = async (Model, entityId, updateData) => {
    const updatedEntity = await Model.findByIdAndUpdate(entityId, updateData, { new: true, runValidators: true });
    if (!updatedEntity) throw { message: `${Model.modelName} not found.`, statusCode: 404 };
    return updatedEntity;
};

const adminDeleteEntity = async (Model, entityId) => {
    const deletedEntity = await Model.findByIdAndDelete(entityId);
    if (!deletedEntity) throw { message: `${Model.modelName} not found.`, statusCode: 404 };
    return { id: entityId };
};

// ==========================================================
// EMPLOYEE PENDING ACTIONS
// ==========================================================

const employeeRequestAction = async (Model, entityId, requested_data, action_type, userId) => {
    const entityExists = await Model.findById(entityId);
    if (!entityExists) throw { message: `Target ${Model.modelName} not found.`, statusCode: 404 };

    // Find the Admin ID to assign the request to
    const adminUser = await User.findOne({ role: 'admin' });
    if (!adminUser) throw { message: 'Admin user not found for assignment.', statusCode: 500 };

    const pendingAction = await PendingAction.create({
        related_to: Model.modelName, // The model name (e.g., 'ClientContact')
        entity_id: entityId,
        action_type: action_type,
        requested_data: requested_data,
        assigned_to: adminUser._id,
        createdBy: userId,
        remark: `Employee ${userId} requested ${action_type} for ${Model.modelName} ID ${entityId}.`,
    });
    return pendingAction;
};

module.exports = {
    getEntities,
    createEntity,
    adminUpdateEntity,
    adminDeleteEntity,
    employeeRequestAction,
};