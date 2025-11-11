const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
    couponCode: {
        type : String,
        required : true,
        unique : true
    },
    discountAmount: {
        type : Number,
        required : true,
    },
    expiryDate: {
        type : Date,
        required : true,
    },
    selectUsers: {
        type : [String],
    },
    selectPincodes: {
        type : [String],
    },
    isFirstOrder: {
        type : Boolean,
        default : false
    },
    activateAmount: {
        type : Number,
    },
    isActive: {
        type : Boolean,
        default : true
    },
}, { timestamps: true });



module.exports = couponSchema;