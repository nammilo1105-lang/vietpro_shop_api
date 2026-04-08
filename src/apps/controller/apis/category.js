const categoryModel = require("../../models/category")
exports.findAll = async (req, res) => {
    try {
        const category = await categoryModel.find()
        return res.status(200).json({
            status: "success",
            message: "Get category successfully",
            data: category
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}
exports.create = async (req, res) => {
    try {
        const {name} = req.body
        const category = await categoryModel.create({name})
        return res.status(201).json({
            status: "success",
            message: "create category successfully",
            data: category
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}
exports.update = async (req, res) => {
    try {
        const {id} = req.params
        const {name} = req.body
        const category = await categoryModel.findByIdAndUpdate(id, {name}, {new: true})
        return res.status(201).json({
            status: "success",
            message: "update category successfully",
            data: category
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}
exports.delete = async (req, res) => {
    try {
        const {id} = req.params
        const category = await categoryModel.findByIdAndDelete(id)
        return res.status(200).json({
            status: "success",
            message: "delete category successfully",
            data: category
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}