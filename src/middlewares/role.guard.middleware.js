export const authorizeRole = (roles) => {
    return (req, res, next) => {
        const userRole = req.user.userrole; // Assuming user info is attached to req.user by auth middleware

        if (!userRole) {
            return res.status(403).json({ message: 'User role not found' });
        }

        if (roles.includes(userRole)) {
            next(); // User has the required role, proceed to the next middleware or route handler
        } else {
            return res.status(403).json({ message: 'Access denied: insufficient permissions' });
        }
    };
}