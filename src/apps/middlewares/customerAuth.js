const jwt = require("jsonwebtoken");
const config = require("config");
const customerModel = require("../models/customer");
exports.verifyAccessToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "token is required",
      });
    }
    jwt.verify(token, config.get("app.jwtAccessKey"), async (err, decode) => {
      if (err) {
        if (err.name == "TokenExpiredError") {
          return res.status(401).json({
            status: "error",
            message: "token has expired",
          });
        }
        return res.status(401).json({
          status: "error",
          message: "token invalid",
        });
      }
      const customer = await customerModel
        .findById(decode.id)
        .select("-password");
      req.customer = customer;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.verifyRefreshToken = (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "token is required",
      });
    }
    jwt.verify(token, config.get("app.jwtAccessKey"), async (err, decode) => {
      if (err) {
        if (err.name == "TokenExpiredError") {
          return res.status(401).json({
            status: "error",
            message: "token has expired",
          });
        }
        return res.status(401).json({
          status: "error",
          message: "token invalid",
        });
      }
      req.customer = decode;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
