const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const protect = async (req, res, next) => {

    try {

        let token = null;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {

            token = req.headers.authorization.split(" ")[1];

        }

        if (!token) {

            return res.status(401).json({
                success: false,
                message: "Access denied. Token missing."
            });

        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const admin = await Admin.findById(decoded.id).select("-password");

        if (!admin) {

            return res.status(401).json({
                success: false,
                message: "Unauthorized user."
            });

        }

        if (!admin.isActive) {

            return res.status(403).json({
                success: false,
                message: "Account is inactive."
            });

        }

        req.admin = admin;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });

    }

};

const authorize = (...roles) => {

    return (req, res, next) => {

        if (!roles.includes(req.admin.role)) {

            return res.status(403).json({
                success: false,
                message: "Permission denied."
            });

        }

        next();

    };

};

module.exports = {
    protect,
    authorize
};