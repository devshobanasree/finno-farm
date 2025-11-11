const express = require("express");
const router = express.Router();
const smsRouter = require("./sms");

const couponSchema = require("../mongodb_models/couponModel");

const orderSchema = require("../mongodb_models/OrderModel");
const approvedSchema = require("../mongodb_models/ApprovedOrderModel");
const cancelSchema = require("../mongodb_models/CancelledOrderModel");
const refundSchema = require("../mongodb_models/RefundModel");
const deliverSchema = require("../mongodb_models/DeliveredOrderModel");



const couponsDB = require("../mongodb_connection/connectToCouponsDB");
const ordersDB = require("../mongodb_connection/connectToOrdersDB");


const Coupon = couponsDB.model("coupon", couponSchema);

const Order = ordersDB.model("Order", orderSchema);
const ApprovedOrder = ordersDB.model("ApprovedOrder", approvedSchema);
const CancelledOrder = ordersDB.model("CancelledOrder", cancelSchema);
const RefundOrder = ordersDB.model("RefundOrder", refundSchema);
const DeliveredOrder = ordersDB.model("DeliveredOrder", deliverSchema);


router.post('/coupons/generateCoupon', async (req, res) => {
    
    const newCoupon = await new Coupon(req.body);
    try{
        newCoupon.save().then((e) => {
            res.json({ status: 200, message: "Coupon created successfully!", couponDetails: newCoupon });
        });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ success: false, error: error, });
    };
});

router.post('/coupons/updateCoupon/:couponCode', async (req, res) => {
    try {
        const updatedCoupon = await Coupon.findOneAndUpdate({ couponCode: req.params.couponCode }, req.body, { new: true });
        if (!updatedCoupon) {
            return res.status(404).json({ success: false, message: "Coupon not found!" });
        }
        res.json({ status: 200, message: "Coupon updated successfully!", couponDetails: updatedCoupon });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/coupons/deleteCoupon/:couponCode', async (req, res) => {
    try {
        const deletedCoupon = await Coupon.findOneAndDelete({ couponCode: req.params.couponCode });
        if (!deletedCoupon) {
            return res.status(404).json({ success: false, message: "Coupon not found!" });
        }
        res.json({ status: 200, message: "Coupon deleted successfully!", couponDetails: deletedCoupon });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get("/coupons/showCoupons", async (req, res) => {
    try {
      const coupons = await Coupon.find();
      res.status(200).json({ coupons });
    } catch (error) {
      res.status(500).json({ error: error });
    }
});

router.get("/coupons/showCoupon/:couponCode", async (req, res) => {
    try {
      const coupon = await Coupon.findOne({ couponCode: req.params.couponCode });
      res.status(200).json({ coupon });
    } catch (error) {
      res.status(500).json({ error: error });
    }
});


router.post("/coupons/validateCoupon", async (req, res) => {
    try {
        const { userCode, currentPincode, phoneNumber, totalOrderAmount } = req.body;
        const code = await Coupon.findOne({ couponCode: userCode });
        if (!code || !code.isActive || (code.expiryDate < Date.now())) {
            // console.log("hello1")
            return res.status(404).json({ success: false, discountAmount: 0, message: "Invalid Coupon Code." });
        }
        if (code.selectPincodes.length && !code.selectPincodes.includes(currentPincode)) {
            return res.status(404).json({ success: false, discountAmount: 0, message: "Could not apply Coupon." });
        }
        if (code.selectUsers.length && !code.selectUsers.includes(phoneNumber)) {
            return res.status(404).json({ success: false, discountAmount: 0, message: "Could not apply Coupon." });
        }
        
        const placedOrders = await Order.find({ mobileNo: phoneNumber });
        const approvedOrders = await ApprovedOrder.find({ mobileNo: phoneNumber });
        const cancelledOrders = await CancelledOrder.find({ mobileNo: phoneNumber });
        const refundOrders = await RefundOrder.find({ mobileNo: phoneNumber });
        const deliveredOrders = await DeliveredOrder.find({ mobileNo: phoneNumber });
        const allOrders = [ ...placedOrders, ...approvedOrders, ...cancelledOrders, ...refundOrders, ...deliveredOrders ];

        if (!allOrders.length && code.isFirstOrder) {
            return res.status(201).json({ success: true, discountAmount: code.discountAmount, message: "Coupon Applied Successfully!" });
        } else if (allOrders.length && code.isFirstOrder) {
            return res.status(404).json({ success: false, discountAmount: 0, message: "Coupon only applicable on 1st Order." });
        }

        if (totalOrderAmount > code.activateAmount) {
            return res.status(201).json({ success: true, discountAmount: code.discountAmount, message: "Coupon Applied Successfully!" });
        } else if (totalOrderAmount < code.activateAmount) {
            return res.status(404).json({ success: false, discountAmount: 0, message: `Coupon only applicable on orders above Rs. ${code.activateAmount}.` });
        }

        if (code.selectPincodes.includes(currentPincode) || code.selectUsers.includes(phoneNumber)) {
            return res.status(201).json({ success: true, discountAmount: code.discountAmount, message: "Coupon Applied Successfully!" });
        }

        else {
            // console.log("hello4")
            return res.status(404).json({ success: false, discountAmount: 0, message: "Could not apply Coupon." });
        }


    } catch (error) {
        res.status(500).json({error: "Internal Server Error"})
        // res.status(500).json({error: error})
    }
});


module.exports = router;