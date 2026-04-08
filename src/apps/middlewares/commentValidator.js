const {body, validationResult} = require("express-validator");
const commentsResult = [
    body("content").notEmpty().withMessage("content is require"),
    body("name").notEmpty().withMessage("name is require"),
    body("email").isEmail().withMessage("email invalid"),
]
const commentValidator = (req, res, next) => {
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
module.exports = {commentsResult, commentValidator}