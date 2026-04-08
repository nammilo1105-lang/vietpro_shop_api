const customerModel = require("../../models/customer");
const bcrypt = require("bcrypt");
const {deleteCustomerToken, storeCustomerToken} = require("../../../libs/token.service")
const {addTokenBacklist} = require("../../../libs/redis.token")
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../../../libs/jwt");
const sendMail = require("../../../emails/email");
const config = require("config")
exports.register = async (req, res) => {
  try {
    const { fullName, email, password, phone, address } = req.body;
    const isEmail = await customerModel.findOne({ email});
    if (isEmail) {
      return res.status(400).json({
        status: "error",
        message: "email already exists",
      });
    }
    const isPhone = await customerModel.findOne({ phone });
    if (isPhone) {
      return res.status(400).json({
        status: "error",
        message: "phone already exists",
      });
    }
    const hashesPassword = await bcrypt.hash(password, 10);
    const newCustomer = await customerModel.create({
      fullName,
      email,
      password: hashesPassword,
      phone,
      address,
    });
    await sendMail(`${config.get("mail.mailTemplate")}/mail-user.ejs`, {
      fullName,
      email,
      phone,
      address,
      subject: "Chúc mừng bạn đăng ký tài khoản thành công"
    })
    return res.status(200).json({
      status: "success",
      message: "register successfully",
      data: newCustomer,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const isEmail = await customerModel.findOne({ email });
    if (!isEmail) {
      return res.status(404).json({
        status: "error",
        message: "email not fount",
      });
    }
    const isPassword = await bcrypt.compare(password, isEmail.password);
    if (!isPassword) {
      return res.status(404).json({
        status: "error",
        message: "incorrect password",
      });
    }
    if (isEmail && isPassword) {
      const accessToken = await generateAccessToken(isEmail);
      const refreshToken = await generateRefreshToken(isEmail);
      const { password, ...other } = isEmail.toObject();
      // Inset token to database
      storeCustomerToken(other._id, accessToken, refreshToken)
      // response token & customer
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      });
      return res.status(200).json({
          status: "success",
          message: "login successfully",
          data: other,
          accessToken
        })
    }
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.logout = async (req, res) => {
  try {
    const {customer} = req
    // di chuyển token (accessToken & refreshToken) vào redis
    await addTokenBacklist(customer._id)
    // xóa token trong database
    await deleteCustomerToken(customer.id)
    return res.status(200).json({
      status: "success",
      message: "logout successfully"
    })
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.refresh = async (req, res) => {
  try {
    const {customer} = req
    const accessToken = await generateAccessToken(customer)
    return res.status(200).json({
      status: "success",
      message: "access token successfully",
      accessToken
    })

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.getMe = async (req, res) => {
  try {
    const {customer} = req
    return res.status(200).json({
      status: "success",
      message: "User profile retrieved successfully",
      data: customer
    })
    
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
