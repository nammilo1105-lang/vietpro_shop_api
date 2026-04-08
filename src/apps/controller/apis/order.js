const orderModel = require("../../models/orders");
const productModel = require("../../models/product");
const sendMail = require("../../../emails/email");
const config = require("config");
const paginate = require("../../../libs/paginate");
exports.findByIdCustomer = async (req, res) => {
  try {
    const {id} = req.params;
    const query = {};
    query.customer = id;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = page * limit - limit;
    const order = await orderModel.find(query).skip(skip).limit(limit)
    return res.status(200).json({
      status: "success",
      message: "Get order successfully",
      data: order,
      pages: await paginate(page, limit, query, orderModel)
    })

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.findOne = async (req, res) => {
  try {
    const {id} = req.params;
    const order = await orderModel.findById(id);
    return res.status(200).json({
      status: "success",
      message: "Get order successfully",
      data: order
    })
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
    let customerInfo = {};
    if(req.customer) {
      customerInfo = {
        customer_id: req.customer._id,
        fullName: req.customer.fullName,
        email: req.customer.email,
        phone: req.customer.phone,
        address: req.customer.address,
      }
    } else {
      const {fullName, email, phone, address} = req.body;
      customerInfo = {fullName, email, phone, address}
    }
    let totalPrice = 0
    let orderItem = [];
    let orderMail = [];
    const {items} = req.body
    for(let item of items) {
      const product = await productModel.findById(item.prd_id)
      if(!product) {
        return res.status(404).json({
          status: "error",
          message: `product ${item.prd_id} not found`
        })
      }
      const itemPrice = product.price
      totalPrice += item.qty * itemPrice
      orderItem.push({
        prd_id: product._id,
        qty: item.qty,
        price: itemPrice 
      })
      orderMail.push({
        name: product.name,
        qty: item.qty,
        price: itemPrice
      })
    }
    // send mail
    await sendMail(`${config.get("mail.mailTemplate")}/mail-order.ejs`,{
      ...customerInfo,
      totalPrice,
      items: orderMail,
      subject: "xác nhận đơn hàng từ Hoàng Nam"
    })
    // create order
    const order = await orderModel.create({
      ...customerInfo,
      items: orderItem,
      totalPrice,
    })
    return res.status(200).json({
      status: "success",
      message: "order create successfully",
      data: order
    })
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.cancel = async (req, res) => {
  try {
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
