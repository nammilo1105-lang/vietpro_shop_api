const express = require("express");
const router = express.Router()

const multer = require("../apps/middlewares/upload")
const {customerResult, customerValidator} = require("../apps/middlewares/customerValidator")
const {customerAuthResult, customerAuthValidator} = require("../apps/middlewares/authValidator");
const {verifyAccessToken} = require("../apps/middlewares/customerAuth")
const {checkImage, bannerResult, bannerValidator} = require("../apps/middlewares/bannerValidator")
const {productImage, productResult, productValidator} = require("../apps/middlewares/productValidator");
const {commentsResult, commentValidator} = require("../apps/middlewares/commentValidator");
const filter = require("../apps/middlewares/filterComment")
const {verifyCustomer} = require("../apps/middlewares/orderAuth")
const {orderResult, orderValidator} = require("../apps/middlewares/orderValidator");
const {userResult, userValidator} = require("../apps/middlewares/userValidator")

const category = require("../apps/controller/apis/category");
const product = require("../apps/controller/apis/product");
const customer = require("../apps/controller/apis/authCustomer");
const banner = require("../apps/controller/apis/banners");
const comment = require("../apps/controller/apis/comments");
const order = require("../apps/controller/apis/order");
const user = require("../apps/controller/apis/user")

router.get("/category", category.findAll)
router.post("/category", category.create)
router.put("/category/:id", category.update)
router.delete("/category/:id", category.delete)

router.get("/product", product.findAll);
router.get("/product/:id", product.findById);
router.post("/product",multer.single("image"), productImage, productResult, productValidator, product.create);
router.put("/product/:id",multer.single("image"), productImage, productResult, productValidator, product.update);
router.delete("/product/:id", product.delete);

router.post("/register",customerResult, customerValidator, customer.register);
router.post("/login",customerAuthResult, customerAuthValidator, customer.login);
router.post("/logout",verifyAccessToken, customer.logout);
router.post("/refresh", customer.refresh);
router.get("/me",verifyAccessToken, customer.getMe);

router.get("/banner", banner.findAll)
router.post("/banner",multer.single("image"),checkImage, bannerResult, bannerValidator, banner.create)
router.put("/banner/:id",multer.single("image"),checkImage, bannerResult, bannerValidator, banner.update)
router.delete("/banner/:id", banner.remove);

router.get("/product/:id/comment", comment.findAll)
router.post("/product/:id/comment",commentsResult, commentValidator, filter, comment.create)
router.patch("/product/comment/:id/approve", comment.approve)
router.delete("/product/comment/:id/delete", comment.remove)

router.get("/order",verifyCustomer, order.findByIdCustomer);
router.post("/order",verifyCustomer,orderResult, orderValidator, order.create);
router.get("/order/:id",verifyCustomer, order.findOne);
router.patch("/order",verifyCustomer, order.cancel);

router.post("/user", userResult, userValidator, user.register)


module.exports = router