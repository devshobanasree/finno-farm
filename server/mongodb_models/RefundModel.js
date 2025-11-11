// refundOrder.js

const mongoose = require("mongoose");

const refundOrderSchema = new mongoose.Schema({
  order_id: {
    type: String,
    required: true,
    unique: true,
  },
  products: [
    {
      product_id: {
        type: String,
        required: true,
      },
      product_name: {
        type: String,
        required: true,
      },
      product_status: {
        type: String,
        default: "Refund Issued",
      },
      fish_size: {
        type: String,
        default: "NA",
      },
      piece_size: {
        type: String,
        default: "NA",
      },
      cut_type: {
        type: String,
        default: "NA",
      },
      product_image: {
        type: String,
        required: true,
      },
      product_quantity: {
        type: Number,
        required: true,
      },
      product_price: {
        type: Number,
        required: true,
      },
    },
  ],
  refunded_products: [
    {
      product_id: {
        type: String,
      },
    },
  ],
  refund_id: {
    type: String,
  },
  payment_id: {
    type: String,
    required: true,
  },
  paymentMode: {
    type: String,
    required: true,
  },
  refund_amount: {
    type: Number,
  },
  refund_type: {
    type: String,
    enum: ["Full", "Partial", "NA"],
  },
  mobileNo: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  orderPlaced_date: {
    type: String,
    required: true,
  },
  delivery_address: {
    title: {
      type: String,
      required: true,
    },
    phoneNo: {
      type: Number,
      required: true,
    },
    apartmentAddress: {
      type: String,
      required: true,
    },
    street_address: {
      type: String,
      required: true,
    },
    landmark: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },
  },
  bill_details: {
    itemTotal: {
      type: Number,
      required: true,
    },
    deliveryCharge: {
      type: Number,
      required: true,
    },
    processingCharge: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
  },

  totalQty: {
    type: Number,
    required: true,
  },

  pincode: {
    type: String,
    required: true,
  },
  timeSlot: {
    type: String,
    required: true,
  },
  refund_date: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: "Issued",
  },
});

module.exports = refundOrderSchema;
