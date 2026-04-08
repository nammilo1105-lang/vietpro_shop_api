const {body, validationResult} = require("express-validator");
const checkImage = (req, res, next) => {
    try {
        const image = req.file
        if(!image) {
            return res.status(400).json({
                status: "error",
                message: "image is require",
            })
        }
        next()
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}
const bannerResult = [
    body("url").isURL().withMessage("invalid url").notEmpty().withMessage("url is require"),
    body("target").notEmpty().withMessage("target is require"),
    body("publish").notEmpty().withMessage("publish is require")
]
const bannerValidator = (req, res, next) => {
    try {
        const errors = validationResult(req);
        if(!errors.isEmpty()) {
            return res.status(400).json({
                status: "error",
                message: "invalid failed",
                errors: errors.array()
            })
        }
        next()
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}
module.exports = {checkImage, bannerResult, bannerValidator}