const commentModel = require("../../models/comments")
const paginate = require("../../../libs/paginate")

exports.findAll = async (req, res) => {
    try {
        const {id} = req.params;
        const query = {};
        query.product_id = id;
        if(req.query.email) query.email = req.query.email;
        if(req.query.name) query.name = req.query.name;
        if(req.query.status) query.status = req.query.status;
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = page * limit - limit;
        const comment = await commentModel.find(query).skip(skip).limit(limit)
        return res.status(200).json({
            status: "success",
            message: "Get comment successfully",
            data: comment,
            pages: await paginate(page, limit, query, commentModel)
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
        const {id} = req.params;
        const {email, name, content} = req.body;
        const comment = await commentModel.create({
            product_id: id,
            email,
            name,
            content,
            status: "pending"
        })
        return res.status(200).json({
            status: "success",
            message: "create comment successfully",
            data: comment
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}
exports.approve = async (req, res) => {
    try {
        const {id} = req.params;
        const commentId = await commentModel.findById(id);
        if(commentId.status !== "pending") {
            return res.status(404).json({
                status: "error",
                message: "Comment is not in pending status"
            })
        }
            const comment = await commentModel.findByIdAndUpdate(id, {$set: {status: "approve"}}, {new: true})
            
            return res.status(200).json({
                status: "success",
                message: "comment approve successfully",
                data: comment
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}
exports.remove = async (req, res) => {
    try {
        const {id} = req.params;
        const commentAll = await commentModel.findById(id);
        if(commentAll.status !== "approve") {
            return res.status(409).json({
                status: "error",
                message: "Comment is not in approved status"
            })
        }
        const comment = await commentModel.findByIdAndDelete(id);
        return res.status(200).json({
            status: "success",
            message: "Comments delete successfully", 
            data: comment
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}