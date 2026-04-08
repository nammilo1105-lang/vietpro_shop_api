const bannerModel = require("../../models/banners");
const paginate = require("../../../libs/paginate");
const path = require("path")
const fs = require("fs")
const config = require("config")
exports.findAll = async (req, res) => {
  try {
    const query = {};
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = page * limit - limit;
    if (req.query.target) query.target = req.query.target;
    if (req.query.publish) query.publish = req.query.publish;
    const banner = await bannerModel.find(query).skip(skip).limit(limit);
    return res.status(200).json({
      status: "success",
      message: "Get banner successfully",
      data: banner,
      pages: await paginate(page, limit, query, bannerModel),
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      data: error.message,
    });
  }
};
exports.create = async (req, res) => {
  try {
    const { body, file } = req;
    const { url, target, position, publish } = body;
    const originalname = file.originalname
    const tmpPath = file.path
    const targetPath = path.join(config.get("app.tmpUpload"), originalname)
    fs.renameSync(tmpPath, targetPath)
    const images = `banner/${file.filename}`
    const lastBanner = (await bannerModel.find()).sort({position: 1});
    const newPosition = lastBanner ? Number(lastBanner.position) + 1 : 1
    const newBanner = {
        image: images,
        url,
        target,
        position: newPosition,
        publish
    }
    const banner = await bannerModel(newBanner).save()
    return res.status(200).json({
        status: "success",
        message: "create banner successfully",
        data: banner
    })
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
    const {id} = req.params
    const {body, file} = req;
    const {
      url,
      target,
      position,
      publish

    } = body
    const banner = await bannerModel.findById(id)
    if(!banner) {
      return res.status(404).json({
        status: "error",
        message: "banner not found"
      })
    }
    const originalname = file.originalname;
    const tmpPath = file.path
    const targetPath = path.join(config.get("app.tmpUpload") + "banner/", originalname)
    fs.renameSync(tmpPath, targetPath);
    const newImage = file ? `banner/${file.filename}` : banner.image
        if (req.body.position && Number(req.body.position) !== banner.position) {
      const newPos = Number(body.position);
      const oldPos = banner.position;

      if (newPos < oldPos) {
        // kéo banner lên các banner từ newPos oldPos-1 tăng 1
        await bannerModel.updateMany(
          { position: { $gte: newPos, $lt: oldPos }, _id: { $ne: banner._id } },
          { $inc: { position: 1 } }
        );
      } else {
        // kéo banner xuống các banner từ oldPos+1 newPos giảm 1
        await bannerModel.updateMany(
          { position: { $gt: oldPos, $lte: newPos }, _id: { $ne: banner._id } },
          { $inc: { position: -1 } }
        );
      }

      // Cập nhật vị trí mới cho banner hiện tại
      banner.position = newPos;
    }
    const newBanner = {
      image: newImage,
      url,
      target,
      position,
      publish
    }
    await bannerModel.updateOne({_id: banner.id}, {$set: newBanner})
    const bannerUpdate = await bannerModel.findById(id)
    return res.status(200).json({
      status: "success",
      message: "banner update successfully",
      data: bannerUpdate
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
    const banner = await bannerModel.findByIdAndDelete(id);
    return res.status(200).json({
      status: "success",
      message: "banner delete successfully",
    })
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message
    })
  }
}
