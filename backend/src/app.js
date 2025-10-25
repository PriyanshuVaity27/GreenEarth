// src/app.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const { errorHandler, notFound } = require('./middlewares/error.middleware');
const { generalLimiter } = require('./middlewares/rateLimiter.middleware');

// ==========================================================
// 1. ROUTE IMPORTS (23 Entities + Auth/Core)
// ==========================================================

// Core System Routes (3)
const authRoutes = require('./routes/auth.routes'); 
const leadsRoutes = require('./routes/leads/leads.routes');
const pendingActionsRoutes = require('./routes/pendingActions.routes'); 

// Contact Routes (5)
const clientRoutes = require('./routes/contacts/clients.routes');
const developerContactRoutes = require('./routes/contacts/developers.routes');
const individualOwnerRoutes = require('./routes/contacts/individual-owners.routes');
const brokerRoutes = require('./routes/contacts/brokers.routes');
const otherContactRoutes = require('./routes/contacts/others.routes');

// Developer Company Routes (4)
const corporateDeveloperRoutes = require('./routes/developers/corporate.routes');
const coworkingDeveloperRoutes = require('./routes/developers/coworking.routes');
const warehouseDeveloperRoutes = require('./routes/developers/warehouse.routes');
const mallDeveloperRoutes = require('./routes/developers/mall.routes');

// Project Routes (4)
const corporateProjectRoutes = require('./routes/projects/corporate.routes');
const coworkingProjectRoutes = require('./routes/projects/coworking.routes');
const warehouseProjectRoutes = require('./routes/projects/warehouse.routes');
const mallProjectRoutes = require('./routes/projects/mall.routes');

// Inventory Routes (4)
const corporateBuildingRoutes = require('./routes/inventory/corporate-buildings.routes');
const managedOfficeRoutes = require('./routes/inventory/managed-offices.routes');
const warehouseInventoryRoutes = require('./routes/inventory/warehouse.routes');
const retailMallRoutes = require('./routes/inventory/retail-mall.routes');

// Land Route (1)
const landRoutes = require('./routes/land/land.routes');

const app = express();

// ==========================================================
// 2. GLOBAL MIDDLEWARES
// ==========================================================
app.use(cors()); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: false }));
app.use(generalLimiter); 

// Serve static files (uploaded files)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Root Route
app.get('/', (req, res) => {
  res.send('BuildFlowCRM API is running...');
});

// ==========================================================
// 3. ROUTE MOUNTING (23 Entity APIs)
// ==========================================================

// Core System
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadsRoutes);
app.use('/api/pending-actions', pendingActionsRoutes);

// Contacts (5)
app.use('/api/contacts/clients', clientRoutes);
app.use('/api/contacts/developers', developerContactRoutes);
app.use('/api/contacts/individual-owners', individualOwnerRoutes);
app.use('/api/contacts/brokers', brokerRoutes);
app.use('/api/contacts/others', otherContactRoutes);

// Developer Companies (4)
app.use('/api/developers/corporate', corporateDeveloperRoutes);
app.use('/api/developers/coworking', coworkingDeveloperRoutes);
app.use('/api/developers/warehouse', warehouseDeveloperRoutes);
app.use('/api/developers/mall', mallDeveloperRoutes);

// Projects (4)
app.use('/api/projects/corporate', corporateProjectRoutes);
app.use('/api/projects/coworking', coworkingProjectRoutes);
app.use('/api/projects/warehouse', warehouseProjectRoutes);
app.use('/api/projects/mall', mallProjectRoutes);

// Inventory (4)
app.use('/api/inventory/corporate-buildings', corporateBuildingRoutes);
app.use('/api/inventory/managed-offices', managedOfficeRoutes);
app.use('/api/inventory/warehouse', warehouseInventoryRoutes);
app.use('/api/inventory/retail-mall', retailMallRoutes);

// Land (1)
app.use('/api/land', landRoutes);

// ==========================================================
// 4. ERROR HANDLERS (MUST BE LAST)
// ==========================================================
app.use(notFound);
app.use(errorHandler);

module.exports = app;