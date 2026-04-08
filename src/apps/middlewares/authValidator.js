const { body, validationResult } = require("express-validator");

const customerAuthResult = [
    body("email").isEmail().withMessage("invalid email"),
    body("password").isLength({min: 6}).withMessage("Password must be at least 6 characters long")
]
const customerAuthValidator = (req, res, next) => {
    try {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({
            status: "error",
            message: "invalid failed",
            errors: errors.array()
        })
    }       
    next()
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}
module.exports = {customerAuthResult, customerAuthValidator}