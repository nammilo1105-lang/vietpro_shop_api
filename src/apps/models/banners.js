const mongoose = require("../../common/init.mongo")();
const bannerSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            require: true
        },
        url: {
            type: String,
            require: true
        },
        target: {
            type: Boolean,
            require: true
        },
        position: {
            type: Number,
            require: true
        },
        publish: {
            type: Boolean,
            require: true
        },
    },
    {timestamps: true}
)
const bannerModel = mongoose.model("Banners", bannerSchema, "banners");
module.exports = bannerModel;