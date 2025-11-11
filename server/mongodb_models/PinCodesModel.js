const mongoose = require('mongoose')
mongoose.set('strictQuery', true)
const { Schema } = mongoose;

const PinCodesSchema = new Schema({
    Pincode : {
        type: String,
        required : true,
        uniqued : true,
    },
    Division: {
        type : String,
        required : true,
    },
    DeliveryCharge:{
        type : Number,
        required : true,
    },
    ProcessingCharge:{
        type : Number,
        required : true,
    },
    DeliveryTime:{
        type: Number,
        required: true,
    },
    TimeSlot:{
        type:String,
        required : true,
    },
    MinimumCartValue:{
        type:Number,
        required:true,
    }
});
module.exports = PinCodesSchema;