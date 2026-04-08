const mongoose = require("../../common/init.mongo")();
const categorySchema = new mongoose.Schema(
    {
        name:{
            type: String,
            require: true
        }
    },
    {timestamps: true}
)
const categoryModel = mongoose.model("Categories", categorySchema, "categories");
module.exports = categoryModel