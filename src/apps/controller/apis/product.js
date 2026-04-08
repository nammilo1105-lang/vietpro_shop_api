const productModel = require("../../models/product");
const categoryModel = require("../../models/category");
const paginate = require("../../../libs/paginate");
const path = require("path");
const fs = require("fs");
const config = require("config");
const { default: mongoose } = require("mongoose");
exports.findAll = async (req, res) => {
  try {
    const query = {};
    if (req.query.category_id) query.category_id = req.query.category_id;
    if (req.query.name) query.name = req.query.name;
    if (req.query.is_stock) query.is_stock = req.query.is_stock;
    if (req.query.is_featured) query.is_featured = req.query.is_featured;
    if (req.query.keyword) query.$text = { $search: req.query.keyword };
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = page * limit - limit;
    const product = await productModel
      .find(query)
      .skip(skip)
      .limit(limit)
      .sort({ _id: -1 });
    return res.status(200).json({
      status: "success",
      message: "Get product successfully",
      data: product,
      pages: await paginate(page, limit, query, productModel),
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.findById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productModel.findById(id);
    return res.status(200).json({
      status: "success",
      message: "Get product successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.create = async (req, res) => {
  try {
    const { body, file } = req;
    const {
      category_id,
      name,
      price,
      status,
      accessories,
      promotion,
      details,
      is_stock,
      is_featured,
    } = body;
    const category = await categoryModel.findById(category_id);
    if (!category) {
      return res.status(404).json({
        status: "error",
        message: "category not found",
      });
    }
    const originalname = file.originalname;
    const tmpPath = file.path;
    const targetPath = path.join(
      config.get("app.tmpUpload") + "product/",
      originalname
    );
    fs.renameSync(tmpPath, targetPath);
    const newImage = `product/${file.filename}`;
    const newProduct = {
      category_id: category,
      name,
      image: newImage,
      price,
      status,
      accessories,
      promotion,
      details,
      is_stock,
      is_featured,
    };
    const product = await productModel(newProduct).save();
    return res.status(200).json({
      status: "success",
      message: "product create successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid id",
      });
    }
    const { body, file } = req;
    const {
      category_id,
      name,
      price,
      status,
      accessories,
      promotion,
      details,
      is_stock,
      is_featured,
    } = body;
    const productId = await productModel.findById(id);
    const category = await categoryModel.findById(category_id);
    if (!category) {
      return res.status(404).json({
        status: "error",
        message: "category not found",
      });
    }
    const originalname = file.originalname;
    const tmpPath = file.path;
    const targetPath = path.join(
      config.get("app.tmpUpload") + "product/",
      originalname
    );
    fs.renameSync(tmpPath, targetPath);
    const newImage = file ? `product/${file.filename}` : productId.image;
    const newProduct = {
      category_id: category,
      name,
      image: newImage,
      price,
      status,
      accessories,
      promotion,
      details,
      is_stock,
      is_featured,
    };
    const product = await productModel.findByIdAndUpdate(
      id,
      { $set: newProduct },
      { new: true }
    );
    return res.status(200).json({
      status: "success",
      message: "product update successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.delete = async (req, res) => {
  try {
    const {id} = req.params;
    const product = await productModel.findByIdAndDelete(id);
    if(!product) {
      return res.status(404).json({
        status: "error",
        message: "product not found"
      })
    }
    return res.status(200).json({
      status: "success",
      message: "delete product successfully",
      data: product
    })
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
