const mongoose = require("../../common/init.mongo")();
const orderSchema = new mongoose.Schema(
    {
        customer_id: {
            type: mongoose.Types.ObjectId,
            ref: "Customer",
            default: null
        },
        fullname: {
            type: String,
            trim: true,
            require: true
        },
        email: {
            type: String,
            trim: true,
            lowercase: true,
            require: true
        },
        phone: {
            type: String,
            require: true
        },
        address: {
            type: String,
            require: true
        },
        totalPrice: {
            type: Number,
            require: true,
            min: 0
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "shipping", "delivered", "canceled"],
            default: "pending"
        },
        items: [
            {
                prd_id: {
                    type: mongoose.Types.ObjectId,
                    require: true
                },
                qty: {
                    type: Number,
                    require: true,
                    min: 1
                },
                price: {
                    type: Number,
                    require: true,
                    min: 0
                },
                _id: false 
            }
        ]
    },
    {timestamps: true}
)
const orderModel = mongoose.model("Orders", orderSchema, "orders");
module.exports = orderModel;