// src/models/User.model.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['admin', 'employee'], // Define the two main roles
    default: 'employee',
  },
  // Added to link employee entries back to who created them
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null, // Admin won't have a createdBy, employees will
  }
}, { timestamps: true });

// Middleware to hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare passwords
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Seed Admin User (Optional, but good for starting up)
UserSchema.statics.seedAdmin = async function () {
    const adminExists = await this.findOne({ username: 'clayton.reynolds' });
    if (!adminExists) {
        // The password 'Green@7581' will be hashed by the 'pre' middleware
        const adminUser = await this.create({
            username: 'clayton.reynolds',
            password: 'Green@7581',
            role: 'admin',
        });
        console.log('Admin user seeded successfully!');
        return adminUser;
    }
    return adminExists;
};

const User = mongoose.model('User', UserSchema);

module.exports = User;