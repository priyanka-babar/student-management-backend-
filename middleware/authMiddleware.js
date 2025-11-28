const jwt = require("jsonwebtoken");
const response = require("../utils/response");

module.exports = (req, res, next) => {
    const authHeader = req.header("Authorization");

    // 1️⃣ Check if Authorization header exists
    if (!authHeader) {
        return response.error(res, "Access Denied. No Authorization Header Provided", 401);
    }

    // 2️⃣ Check Bearer format
    if (!authHeader.startsWith("Bearer ")) {
        return response.error(res, "Invalid token format. Token must start with 'Bearer '", 401);
    }

    // 3️⃣ Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
        return response.error(res, "Access Denied. No Token Provided", 401);
    }

    // 4️⃣ Verify token
    try {
        const decoded = jwt.verify(token, process.env.MY_SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        return response.error(res, "Invalid or Expired Token", 400);
    }
};
