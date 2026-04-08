const { body, validationResult } = require("express-validator");
const customerResult = [
  body("fullName").notEmpty().withMessage("fullName is require"),
  body("email").isEmail().notEmpty().withMessage("fullName is require"),
  body("password").notEmpty().withMessage("password is require"),
  body("phone")
    .notEmpty()
    .withMessage("Phone is required") // bắt buộc nhập
    .isMobilePhone("vi-VN")
    .withMessage("Phone must be Vietnam number"), // kiểm tra định dạng
  body("address").notEmpty().withMessage("fullName is require"),
];
const customerValidator = (req, res, next) => {
    try {
        const errors = validationResult(req)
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
module.exports = {customerResult, customerValidator};