const mongoose = require('mongoose')
mongoose.set('strictQuery', true)
const { Schema } = mongoose;

const productSchema = new Schema({
  _id:{
    type: String,
  },
  product_id: {
    type: String,
    required: true,
    unique: true,
  },
  product_stock: {
      type: Number,
      default: 250,
  },
  ratings: {
      type: [Number],
      default: [],
  },
  product_name: {
    type: String,
    required: true,
  },
  product_category: {
    type: String,
    required: true,
  },
  product_type: {
    type: String,
    required: true,
  },
  product_quantity: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description:{
    type: String,
    required : true,
  },
  view_more:{
    type: String,
    required: true,
  },
  calories:{
    type : String,
    required : true,
  },
  carbohydrate:{
    type : String,
    required : true,
  },
  fiber:{
    type : String,
    required : true,
  },
  sugar:{
    type : String,
    required : true,
  },
  protein:{
    type : String,
    required : true,
  },
  fat:{
    type : String,
    required : true,
  },
  country: {
    type: String,
    required: true
  },
  images:{
    type : String,
    required : true
  },
  unavailable_pincodes : {
    type: [String],
    default: []
  }
});


module.exports = productSchema;