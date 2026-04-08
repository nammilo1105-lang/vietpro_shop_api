const { body, validationResult, param } = require("express-validator");
const productImage = (req, res, next) => {
  try {
    const { file } = req;
    if (!file) {
      return res.status(400).json({
        status: "error",
        message: "image is require",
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
const productResult = [
  body("category_id")
    .notEmpty()
    .withMessage("category is require")
  ,
  body("name").notEmpty().withMessage("name is require"),
  body("price")
    .notEmpty()
    .withMessage("price is require"),
  body("status").notEmpty().withMessage("status is require"),
  body("accessories").notEmpty().withMessage("accessories is require"),
  body("promotion").notEmpty().withMessage("promotion is require"),
  body("details").notEmpty().withMessage("details is require"),
  body("is_stock").notEmpty().withMessage("is_stock is require"),
  body("is_featured").notEmpty().withMessage("is_featured is require"),
];
const productValidator = (req, res, next) => {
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
module.exports = { productImage, productResult, productValidator };
