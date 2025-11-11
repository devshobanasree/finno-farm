const mongoose = require('mongoose');

const userCartSchema = new mongoose.Schema({
  mobileNo: {
    type: String,
    required: true,
    unique: true,
  },
  products: [
    {
      product_id: {
        type: String,
      },
      product_type: {
        type: String,
        required: true,
      },
      product_name: {
        type: String,
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
      piece_size: {
        type: String,
      },
      fish_size : {
        type : String,
      },
      cut_type: {
        type: String,
      },
      imageUrl: {
        type: String,
        required: true,
      }
    }
  ],
});


module.exports = userCartSchema;
