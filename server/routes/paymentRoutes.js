const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const smsRouter = require("./sms");
const { sendMail, invoiceTemplate } = require("./email");


//mongodb database work
const orderSchema = require('../mongodb_models/OrderModel');
const ordersDB = require('../mongodb_connection/connectToOrdersDB');
const Order = ordersDB.model("Order", orderSchema);


function formatDate(dateString) {

  let [datePart, timePart] = dateString.split(' ');
  
  let [day, month, year] = datePart.split('.').map(Number);
  
  let date = new Date(year, month - 1, day);
  
  const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
  ];
  
  let monthName = monthNames[date.getMonth()];
  
  let formattedDate = `${day + 2} ${monthName} ${year}`;
  
  return formattedDate;
}

function generateCustomLengthUniqueId(length) {
  const uuid = uuidv4().replace(/-/g, ''); // Remove dashes
  return uuid.substring(0, length);
}

const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const generateReceipt = () => {
  const id = generateCustomLengthUniqueId(15);
  return `order_${id}`;
}
const generateRefundReceipt = () => {
  const id = generateCustomLengthUniqueId(15);
  return `refund_${id}`;
}
router.get('/payment/generate_order_id', (req, res) => {
  const order_id = generateReceipt();
  res.status(200).json({ order_id: order_id });
})



router.get('/payment/checkout', async (req, res) => {
  const { total, order_id } = req.query;
  const receiptId = generateReceipt();
  let options = {
    amount: total * 100,
    currency: "INR",
    receipt: receiptId
  };
  if (order_id) options.notes = { order_id: "order_" + order_id };
  const order = await instance.orders.create(options);
  res.status(200).json({
    message: "ok",
    order
  });
});

router.post('/payment/verify', async (req, res) => {
  const { razorpay_payment_id, razorpay_signature } = req.body;
  let { razorpay_order_id } = req.body;
  const data = razorpay_order_id + '|' + razorpay_payment_id;
  const generated_signature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(data).digest('hex');
  if (generated_signature === razorpay_signature) {
    const orderDetails = await instance.orders.fetch(razorpay_order_id);
    const originalOrderId = orderDetails.notes.order_id;
    if (originalOrderId) razorpay_order_id = originalOrderId;

    const query = await Order.find({ order_id: razorpay_order_id });
    if (query) {
      const updateQuery = await Order.findOneAndUpdate({ order_id: razorpay_order_id }, { $set: { paymentMode: "Pay Online", payment_id: razorpay_payment_id } }, { new: true });
      
      try {
        
        const orderDetails = await Order.find({ order_id: razorpay_order_id });
        const redirectMessage = `
        <html>
        <head>
          <meta http-equiv="refresh" content="3 ;url=${process.env.ORDERSUCCESS_PAGE_URL}/orders/order-complete/${razorpay_order_id.replace('order_', '')}">
          <link rel="stylesheet" href="https://rsms.me/inter/inter.css">
          <style>
            body {
              display: flex;
              align-items: center;
              justify-content: center;
              height: 100vh;
              margin: 0;
              font-family: 'Inter', sans-serif;
            }
          
            p {
              text-align: center;
              color: #02b290;
              font-weight: 500;
              font-size: 18px;
            }
          </style>
        </head>
        <body>
          <div>
          <p>Redirecting you to the orders page...</p>
          <p> Please don't refresh or hit back.</p>
          </div>
        </body>
      </html>
        `;

        res.send(redirectMessage);

        (async () => {
          try {
            if (query[0].paymentMode != "Pay on Delivery") {  
              const sendSMS = await smsRouter.sendOrderPlaceMessage({
                to: orderDetails[0].mobileNo,
                delivery_date: formatDate(orderDetails[0].orderPlaced_date),
                order_id: orderDetails[0].order_id,
                timeSlot: orderDetails[0].timeSlot,
              });
          
              sendMail({ to: orderDetails[0].user.email, html: invoiceTemplate(orderDetails[0]), subject: "Thank You for your Order!" });
            }
          } catch (error) {
            console.error('Error sending SMS or email:', error);
          }
        })();
        
      } catch (err) {
        console.log(err);
        res.status(500).json({ error: err });
      
      }
    }
    else {
      res.status(404).json({ success: "failed", message: "Order not found in the website!!" });
    }
  }
  else {
    res.status(500).json({ message: "Payment not verified" })
  }
});

router.post('/payment/refund_checkout', async (req, res) => {
  try {
    const { payment_id, amount } = req.body;
    const paymentId = payment_id;
    const refund_order = await instance.payments.refund(paymentId, {
      amount: amount * 100,
      speed: "optimum",
      receipt: generateReceipt()
    });
    res.status(200).json({
      message: "Refund processed",
      refund_order,
      status: 200
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server error" });
  }

})
module.exports = router;