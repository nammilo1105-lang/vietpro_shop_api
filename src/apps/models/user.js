const mongoose = require("../../common/init.mongo")();
const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            require: true
        },
        password: {
            type: String,
            require: true
        },
        role: {
            type: String,
            default: "admin" 
        },
    },
    {timestamps: true}
)
const userModel = mongoose.model("Users", userSchema, "users")
module.exports = userModel;