const userModel = require("../../models/user");
const bcrypt = require("bcrypt")
const sendMail = require("../../../emails/email");
const config = require("config")
exports.register = async (req, res) => {
    try {
        const {email, password} = req.body;
        const isEmail = await userModel.findOne({email});
        if(isEmail) {
            return res.status(404).json({
                status: "error",
                message: "email already exists"
            })
        }
        const hashesPassword = await bcrypt.hash(password, 10)
        const user = await userModel.create({
            email,
            password: hashesPassword
        })
        await sendMail(`${config.get("mail.mailTemplate")}/mail-register.ejs`, {
            email,
            subject: "Đăng ký tài khoản thành công"
        })
        return res.status(200).json({
            status: "success",
            message: "Account registration successful",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}