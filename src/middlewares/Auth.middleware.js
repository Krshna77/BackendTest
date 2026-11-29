const jwt = require('jsonwebtoken');
const AsyncHandler = require('../utils/AsyncHandler');
const ApiError = require('../utils/ApiError');
// const ApiError = require("./");
const userSchema = require("../models/user.model")

const verifyJWT = AsyncHandler(async (req, res, next) => {
    const token =
        req.cookies?.accessToken ||
        req.headers.authorization?.replace("Bearer ", "");

    if (!token) throw new ApiError(401, "Unauthorized: access token missing");

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await userSchema.findById(decoded._id);
    if (!user) throw new ApiError(401, "Invalid access token");

    req.user = user;
    next();
});

// Restrict a route to specific roles, e.g. authorizeRoles("admin", "seller")
const authorizeRoles = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
        return next(new ApiError(403, `Role '${req.user?.role}' is not allowed to access this resource`));
    }
    next();
};

module.exports = {

    verifyJWT,
    authorizeRoles

}