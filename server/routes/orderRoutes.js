const express = require("express");
const router = express.Router();
const moment = require('moment-timezone');
const axios = require("axios");

const orderSchema = require("../mongodb_models/OrderModel");
const approvedSchema = require("../mongodb_models/ApprovedOrderModel");
const cancelSchema = require("../mongodb_models/CancelledOrderModel");
const refundSchema = require("../mongodb_models/RefundModel");
const deliverSchema = require("../mongodb_models/DeliveredOrderModel");

const UserSchema = require("../mongodb_models/UserModel");

const { sendMail, invoiceTemplate } = require("./email");

//connection to MongoDB database
const ordersDB = require("../mongodb_connection/connectToOrdersDB");

const userDB = require("../mongodb_connection/connectToUserDB");

const Order = ordersDB.model("Order", orderSchema);
const ApprovedOrder = ordersDB.model("ApprovedOrder", approvedSchema);
const CancelledOrder = ordersDB.model("CancelledOrder", cancelSchema);
const RefundOrder = ordersDB.model("RefundOrder", refundSchema);
const DeliveredOrder = ordersDB.model("DeliveredOrder", deliverSchema);

const User = userDB.model("User", UserSchema);

//importing the sms router
const smsRouter = require("./sms");


const { v4: uuidv4 } = require("uuid");

function generateCustomLengthUniqueId(length) {
  const uuid = uuidv4().replace(/-/g, "");
  return uuid.substring(0, length);
}

//-----------------------ROUTE FOR PLACING ORDERS ----------------------------

router.post("/order/place-order", async (req, res) => {
  try {
    const {
      order_id,
      products,
      mobileNo,
      delivery_address,
      paymentMode,
      timeSlot,
      pincode,
      payment_id,
      deliveryTime,
      bill_details,
      totalQty,
    } = req.body;

    const user = await User.findOne({ mobileNo: mobileNo });
    const newOrder = new Order({
      order_id,
      products,
      mobileNo,
      user,
      delivery_address,
      pincode,
      paymentMode,
      payment_id,
      timeSlot,
      bill_details,
      totalQty,
      orderPlaced_date: moment().tz("Asia/Kolkata").format("DD.MM.YYYY HH:mm:ss"),
      status: "placed",
    });
    const savedOrder = await newOrder.save();
    products.forEach(async (product) => {
      await fetch(`${process.env.BACKEND_URL}/decreaseStock`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ product_id: product.product_id, quantity: product.product_quantity }),
      });
    });
    const sendSMS = await smsRouter.sendOrderPlaceMessage({
      to: mobileNo,
      delivery_date: deliveryTime,
      order_id,
      timeSlot,
    });

    sendMail({ to: user.email, html: invoiceTemplate(savedOrder), subject: "Thank You for your Order!" });

    if (savedOrder) res.status(200).json({ message: "ok", order: savedOrder });
    else res.status(400).json({ message: "Order not placed" });
  } catch (error) {
    console.log(error)
    res.status(400).json({ error: error.message });
  }
});

router.post("/order/place-online-order", async (req, res) => {
  try {
    const {
      order_id,
      products,
      mobileNo,
      delivery_address,
      paymentMode,
      timeSlot,
      pincode,
      payment_id,
      deliveryTime,
      bill_details,
      totalQty,
    } = req.body;

    const user = await User.findOne({ mobileNo: mobileNo });
    const newOrder = new Order({
      order_id,
      products,
      mobileNo,
      user,
      delivery_address,
      pincode,
      paymentMode,
      payment_id,
      timeSlot,
      bill_details,
      totalQty,
      orderPlaced_date: moment().tz("Asia/Kolkata").format("DD.MM.YYYY HH:mm:ss"),
      status: "placed",
    });
    const savedOrder = await newOrder.save();
    products.forEach(async (product) => {
      await fetch(`${process.env.BACKEND_URL}/decreaseStock`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ product_id: product.product_id, quantity: product.product_quantity }),
      });
    });
    if (savedOrder) res.status(200).json({ message: "ok", order: savedOrder });
    else res.status(400).json({ message: "Order not placed" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

//----------------------ROUTE FOR APPROVING ORDERS--------------------------
//This endpoint moves the order from the list of current orders to the list of approved orders

router.post("/order/approve-order", async (req, res) => {
  try {
    const order_id = req.query.order_id;
    const existingOrder = await Order.findOne({ order_id });
    if (!existingOrder) {
      return res.status(404).json({ error: "Order not found" });
    }

    existingOrder.products.forEach((product) => {
      product.product_status = "Approved";
    });

    const approvedOrder = new ApprovedOrder({
      ...existingOrder.toObject(),
      approved_date: moment().tz("Asia/Kolkata").format("DD.MM.YYYY HH:mm:ss"),
      status: "approved",
    });

    await approvedOrder.save();

    await Order.deleteOne({ order_id });

    res.status(200).json({ message: "Order approved successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//-------------------------ROUTE FOR CANCELLING ORDERS--------------------------
//This route help to move the order details from the current orders list to the list of rejected/cancelled orders

router.post("/order/cancel-order", async (req, res) => {
  try {
    const order_id = req.query.order_id;

    let existingOrder = await Order.findOne({ order_id });
    let order = "Order";

    if (!existingOrder) {
      existingOrder = await ApprovedOrder.findOne({ order_id });
      order = "Approved Order";
      if (!existingOrder)
        return res.status(404).json({ error: "Order not found" });
    }
    existingOrder.products.forEach((product) => {
      product.product_status = "Cancelled";
    });
    const cancelledOrder = new CancelledOrder({
      ...existingOrder.toObject(),
      cancelled_date: moment().tz("Asia/Kolkata").format("DD.MM.YYYY HH:mm:ss"),
      status: "cancelled",
    });

    await cancelledOrder.save();

    if (order == "Order")
      await Order.deleteOne({ order_id });
    else if (order == "Approved Order")
      await ApprovedOrder.deleteOne({ order_id });
    const SMS = await smsRouter.sendOrderCancelMessage({
      to: existingOrder.mobileNo,
      order_id,
    });
    res.status(200).json({ message: "Order cancelled successfully" });
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

//------------------ROUTE FOR SHOWING THE ORDERS -----------------
//This is a route for showing current orders

router.get("/order/show-orders", async (req, res) => {
  try {
    // Fetch all orders from the Orders table
    const orders = await Order.find();
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//----------------ROUTE FOR FETCHING ALL THE APPROVED ORDERS ---------------------

router.get("/order/show-approved-orders", async (req, res) => {
  try {
    // Fetch all approved from the ApprovedOrders table
    const orders = await ApprovedOrder.find();
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//--------------------ROUTE FOR FETCHING ALL THE CANCELLED ORDERS --------------------

router.get("/order/show-cancelled-orders", async (req, res) => {
  try {
    // Fetch all cancelled from the cancelled table
    const orders = await CancelledOrder.find();
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//--------------- ROUTE FOR MOVING AN  ORDERED TO THE DELIVERED ORDER LIST------------------

router.post("/order/deliver-order", async (req, res) => {
  try {
    const order_id = req.query.order_id;

    const existingOrder = await ApprovedOrder.findOne({ order_id });

    if (!existingOrder) {
      return res.status(404).json({ error: "Order not found" });
    }
    existingOrder.products.forEach((product) => {
      product.product_status = "Delivered";
    });

    const deliveredOrder = new DeliveredOrder({
      ...existingOrder.toObject(),
      delivery_date: moment().tz("Asia/Kolkata").format("DD.MM.YYYY HH:mm:ss"),
      status: "Delivered",
    });

    await deliveredOrder.save();

    await ApprovedOrder.deleteOne({ order_id });
    const SMS = await smsRouter.sendOrderDeliveryMessage({
      to: existingOrder.mobileNo,
      order_id,
    });
    res
      .status(200)
      .json({ message: "Order marked as delivered", success: true });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//--------------------ROUTE FOR FETCHING ALL THE DELIVERED ORDERS --------------------

router.get("/order/show-delivered-orders", async (req, res) => {
  try {
    // Fetch all delivered orders from the delivered orders table
    const orders = await DeliveredOrder.find();
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//----------------------------ROUTE FOR FETCHING THE PRODUCT DETAILS OF ALL THE PRODUCTS OF A PARTICULAR ORDER
router.post("/fetch/orderproductdetails", async (req, res) => {
  try {
    const productIds = req.body.product_ids;

    const fetchProductDetailsPromises = productIds.map(async (product_id) => {
      const response = await axios.get(
        `${process.env.BACKEND_URL}/search/${product_id}`
      );
      const data = await response.data;
      console.log(data);
      if (data.success) {
        return {
          product_id: data.productData._id,
          product_name: data.productData.product_name,
          product_image: data.productData.images,
        };
      }

      return null;
    });

    const productDetails = await Promise.all(fetchProductDetailsPromises);
    const filteredProductDetails = productDetails.filter(Boolean);

    if (filteredProductDetails.length === 0) {
      return res
        .status(404)
        .json({ error: "No products found for the given product_ids" });
    }

    res
      .status(200)
      .json({ success: true, productDetails: filteredProductDetails });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//-------------------ROUTE FOR FETCHING THE DETAILS OF A SINGLE ORDER FROM THE REFUNDORDERDB -----------------------
router.get("/order/fetch-refund-order-details", async (req, res) => {
  try {
    const order_id = req.query.order_id;
    const order = await RefundOrder.find({ order_id });
    if (order) res.status(200).json({ message: "ok", order });
    else res.status(404).json({ message: "Order not found!!" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

//-------------REFUND ORDERS ROUTES---------------------

router.post("/order/move-to-refund-list", async (req, res) => {
  try {
    const { order_id } = req.query; 

    let orderQuery = await DeliveredOrder.findOne({ order_id });
    let order = "Delivered Order";

    if (!orderQuery) {
      orderQuery = await ApprovedOrder.findOne({ order_id });
      order = "Approved Order";

      if (!orderQuery) {
        orderQuery = await Order.findOne({ order_id });
        order = "Order";
        if (!orderQuery) {
          res.status(404).json({ error: "Order not found!!" });
        }
      }
    } 
    orderQuery.products.forEach((product) => {
      product.product_status = "Refund Issued";
    });
    const newRefundOrder = new RefundOrder({
      ...orderQuery.toObject(),
      refund_date: moment().tz("Asia/Kolkata").format("DD.MM.YYYY HH:mm:ss"),
      status: "refund issued",
      refund_type: "NA",
    });
    const newRefund = await newRefundOrder.save();

    if (order == "Delivered Order")
      await DeliveredOrder.deleteOne({ order_id });

    else if (order == "Approved Order")
      await ApprovedOrder.deleteOne({ order_id });

    else if (order == "Order")
      await Order.deleteOne({ order_id });

    res.status(200).json({
        message: "Order moved to Refund List",
        success: true,
        newRefund,
    });
    if (order == "Approved Order" || order == "Order") {
      const SMS = await smsRouter.sendOrderCancelMessage({
        to: orderQuery.mobileNo,
        order_id,
      });
    }
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error", error });
  }
});

//route for fetching all the orders to be refunded from the RefundOrder DB

router.get("/order/get-refund-list", async (req, res) => {
  try {
    const orders = await RefundOrder.find({ status: "refund issued" });
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/order/order-refunded-list", async (req, res) => {
  try {
    const orders = await RefundOrder.find({ status: "Refunded" });
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//route for fetching all the orders which have been refunded

router.get("/order/get-refunded-list", async (req, res) => {
  try {
    const orders = await RefundOrder.find({ status: "Refund Processed" });
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Route for updating the refund order value after the refund has been processed by RazorPay

router.post("/order/update-refund-list", async (req, res) => {
  try {
    // console.log(req.body);
    const {
      order_id,
      refund_id,
      status,
      refund_type,
      refund_amount,
      refunded_products,
    } = req.body;
    const updateOrder = await RefundOrder.findOne({ order_id });
    const updatedProducts = updateOrder.products;
    updatedProducts.forEach((product) => {
      refunded_products.forEach((refunded_product) => {
        if (product.product_id === refunded_product.product_id)
          product.product_status = "Refunded";
      })
    });

    updatedProducts.forEach((product) => {
      if (product.product_status !== "Refunded") product.product_status = "Delivered";
    });
    const updateQuery = await RefundOrder.findOneAndUpdate(
      { order_id },
      { refund_id, products: updatedProducts, status, refund_type, refunded_products, refund_amount }
    );



    const refundSMS = await smsRouter.sendRefundOrderMessage({
      to: updateQuery.mobileNo,
      order_id,
      refund_id,
    });
    if (updateQuery) res.status(200).json({ message: "ok", updateQuery });
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

router.get("/order/myorders/:id", async (req, res) => {
  const orderId = req.params.id;
  try {
    const orderCollections = [
      Order,
      ApprovedOrder,
      CancelledOrder,
      RefundOrder,
      DeliveredOrder
    ];
    let foundOrder = null;
    for (const OrderModel of orderCollections) {
      foundOrder = await OrderModel.findOne({ order_id: orderId });
      if (foundOrder) {
        break;
      }
    }
    if (!foundOrder) {
      return res.status(404).json({ success: false, error: "Order not found" });
    }
    res.status(200).json({ success: true, order: foundOrder });
  } catch (err) {
    res.status(400).json(err);
  }
});

function parseDate(dateString) {
  const [day, month, year, hours, minutes, seconds] = dateString
    .split(/[\.\s:]/)
    .map(Number);
  return new Date(year, month - 1, day, hours, minutes, seconds);
}

router.get("/order/myorders", async (req, res) => {
  const userMobileNo = req.query.mobileNo;
  try {
    // Fetch orders from different collections
    const placedOrders = await Order.find({ mobileNo: userMobileNo }).sort({ orderPlaced_date: -1 });
    const approvedOrders = await ApprovedOrder.find({ mobileNo: userMobileNo }).sort({ orderPlaced_date: -1 });
    const cancelledOrders = await CancelledOrder.find({
      mobileNo: userMobileNo,
    }).sort({ orderPlaced_date: -1 });
    const refundOrders = await RefundOrder.find({ mobileNo: userMobileNo }).sort({ orderPlaced_date: -1 });
    const deliveredOrders = await DeliveredOrder.find({
      mobileNo: userMobileNo,
    }).sort({ orderPlaced_date: -1 });


    const allOrders = [
      ...placedOrders,
      ...approvedOrders,
      ...cancelledOrders,
      ...refundOrders,
      ...deliveredOrders,
    ];

    const sortedOrders = allOrders.sort((a, b) => parseDate(b.orderPlaced_date) - parseDate(a.orderPlaced_date));


    if (sortedOrders.length < 1) res.status(404).json({ success: false });
    else res.status(200).json({ success: true, orders: sortedOrders });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

module.exports = router;
