const { body, validationResult } = require("express-validator");

const orderResult = [
  body("fullName")
    .if((value, { req }) => !req.customer)
    .notEmpty()
    .withMessage("fullName is required"),
  body("email")
    .if((value, { req }) => !req.customer)
    .isEmail()
    .withMessage("invalid email"),
  body("phone")
    .if((value, { req }) => !req.customer)
    .notEmpty()
    .withMessage("phone is required")
    .isMobilePhone("vi-VN")
    .withMessage("invalid phones"),
  body("address")
    .if((value, { req }) => !req.customer)
    .notEmpty()
    .withMessage("address is required"),
];
const orderValidator = (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: "error",
        message: "validator failed",
        errors: errors.array(),
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
module.exports = { orderResult, orderValidator };
