const response = require("../utils/response");

module.exports = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return response.error(res, "Access Denied. No Permission", 403);
        }
        next();
    };
};



