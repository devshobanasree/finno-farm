const mongoose = require("mongoose");
const moment = require("moment-timezone");

const otpSchema = new mongoose.Schema({
    otpCode: {
        type: Number,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    token: {
        type: String,
        required: true,
        unique: true,
    },
    createdAt: {
        type: Date,
        default: () => moment.tz("Asia/Kolkata").toDate(), // Store as IST
    }
});

module.exports = otpSchema;
