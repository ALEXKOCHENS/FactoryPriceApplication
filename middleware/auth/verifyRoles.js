const AuditLog = require('../../models/auditLog');

const authorizeRoles = (...roles) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          status: 'fail',
          message: 'Authentication required.'
        });
      }

      if (!roles.includes(req.user.role)) {
        // Log unauthorized access attempt
        await AuditLog.log({
          user_id: req.user.id,
          action: 'UNAUTHORIZED_ACCESS_ATTEMPT',
          resource: 'ADMIN_ROUTE',
          details: {
            attempted_route: req.originalUrl,
            user_role: req.user.role,
            required_roles: roles
          },
          ip_address: req.ip,
          user_agent: req.get('User-Agent')
        });

        return res.status(403).json({
          status: 'fail',
          message: 'Access denied. Insufficient permissions.'
        });
      }

      next();
    } catch (error) {
      console.error('Role authorization error:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Authorization check failed.'
      });
    }
  };
};

const requireSuperAdmin = authorizeRoles('super_admin');
const requireAdmin = authorizeRoles('super_admin', 'finance_admin', 'product_admin', 'support_admin');
const requireFinanceAdmin = authorizeRoles('super_admin', 'finance_admin');
const requireProductAdmin = authorizeRoles('super_admin', 'product_admin');
const requireSupportAdmin = authorizeRoles('super_admin', 'support_admin');

module.exports = {
  authorizeRoles,
  requireSuperAdmin,
  requireAdmin,
  requireFinanceAdmin,
  requireProductAdmin,
  requireSupportAdmin
};