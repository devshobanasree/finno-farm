const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
    mobileNo: {
      type: String,
      required: true,
      unique: true,
    },
    addresses: [
      {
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
        }
      }
    ],
  });
  
module.exports = addressSchema;