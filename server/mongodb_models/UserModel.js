const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required : true
    },
    lastName: {
        type : String,
        required : true,
    },
    email: {
        type : String,
        required : true,
        // unique : true
    },
    mobileNo:{
        type: String,
        required : true,
        unique : true
    },
    address:{
        type:String,
    },
    pincode:{
        type : String,
    },
    verified: {
        type: Boolean,
        required : true
    },
    authToken: {
        type: [String],
        default : null
    }
});
module.exports = UserSchema;