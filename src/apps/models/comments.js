const mongoose = require("../../common/init.mongo")();
const commentsSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            require: true
        },
        email:{
            type: String,
            require: true
        },
        content:{
            type: String,
            require: true
        },
        product_id:{
            type: mongoose.Types.ObjectId,
            default: null
        },
        status: {
            type: String,
            enum: ["pending", "approve", "rejected"],
            default: "pending"
        }
    },
    {timestamps: true}
)
const commentsModel = mongoose.model("Comments", commentsSchema, "comments");
module.exports = commentsModel
