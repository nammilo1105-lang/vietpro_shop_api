const mongoose = require("../../common/init.mongo")();
const tokenSchema = new mongoose.Schema(
    {
        accessToken:{
            type: String,
            require: true
        },
        refreshToken:{
            type: String,
            require: true
        },
        customerId:{
            type: mongoose.Types.ObjectId,
            require: true
        },
    },
    {timestamps: true}
)
const tokenModel = mongoose.model("Tokens", tokenSchema, "tokens")
module.exports = tokenModel