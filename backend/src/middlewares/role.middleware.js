const authorizeRole = (roles = []) => {
  // roles can be a single string or an array of roles allowed
  if (typeof roles === 'string') {
    roles = [roles];
  }

  return (req, res, next) => {
    // Check if the user's role is included in the authorized roles list
    if (!req.user || (roles.length > 0 && !roles.includes(req.user.role))) {
      return res.status(403).json({ 
        message: `Forbidden: User role ${req.user.role} is not authorized to access this resource.` 
      });
    }
    next();
  };
};

module.exports = { authorizeRole };