const jwt = require("jsonwebtoken");
const customersModel = require("../models/customer")
const config = require("config")
exports.verifyCustomer = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if(!token) {
            req.customer = null;
            return next()
        }
        jwt.verify(token, config.get("app.jwtAccessKey"), async (err, decode) => {
            if(err) {
                return next()
            }
            const customer = await customersModel.findById(decode.id).select("-password")
            req.customer = customer || null
            return next()
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}