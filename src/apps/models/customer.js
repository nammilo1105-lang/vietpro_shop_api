const mongoose = require("../../common/init.mongo")();
const customerSchema = new mongoose.Schema(
    {
        fullName:{
            type: String,
            require: true,
        },
        email:{
            type: String,
            require: true
        },
        password:{
            type: String,
            require: true
        },
        phone:{
            type: Number,
            require: true
        },
        address:{
            type: String,
            require: true
        },
    },
    {timestamps: true}
)
const customerModel = mongoose.model("Customers", customerSchema, "customers");
module.exports = customerModel