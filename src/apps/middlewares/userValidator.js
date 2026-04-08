const { body, validationResult } = require("express-validator");

const userResult = [
    body("email").isEmail().withMessage("email is required"),
    body("password").notEmpty().withMessage("password is require"),
]
const userValidator = (req, res, next) => {
    try {
        const errors = validationResult(req);
        if(!errors.isEmpty()) {
            return res.status(400).json({
                status: "error",
                message: "validator failed",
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
module.exports = {userResult, userValidator}