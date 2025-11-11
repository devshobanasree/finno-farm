const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const mongodb = require("mongodb");
const cloudinary = require("cloudinary").v2;
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const smsRouter = require("./sms");

dotenv.config();
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const productSchema = require("../mongodb_models/ProductModel");
const fishProductSchema = require("../mongodb_models/FishProductModel");
const finnoSpecialSchema = require("../mongodb_models/FinnoSpecialModel");
const UserSchema = require("../mongodb_models/UserModel");
const AdminSchema = require("../mongodb_models/AdminModel");
const userCartSchema = require("../mongodb_models/UserCartModel");
const PinCodesSchema = require("../mongodb_models/PinCodesModel");
const addressSchema = require("../mongodb_models/AddressModel");
const deliverSchema = require("../mongodb_models/DeliveredOrderModel");

// connection to MongoDB database
const productDB = require("../mongodb_connection/connectToProductDB");
const userDB = require("../mongodb_connection/connectToUserDB");
const adminDB = require("../mongodb_connection/connectToAdminDB");
const cartDB = require("../mongodb_connection/connectToCartDB");
const pincodeDB = require("../mongodb_connection/connectToPinCodesDB");
const addressDB = require("../mongodb_connection/connectToAddressDB");
const ordersDB = require("../mongodb_connection/connectToOrdersDB");

// connecting the DB with the models
const Product = productDB.model("Product", productSchema);
const FishProduct = productDB.model("FishProduct", fishProductSchema);
const FinnoSpecial = productDB.model("FinnoSpecial", finnoSpecialSchema);
const User = userDB.model("User", UserSchema);
const Admin = adminDB.model("Admin", AdminSchema);
const Cart = cartDB.model("Cart", userCartSchema);
const PinCode = pincodeDB.model("PinCode", PinCodesSchema);
const Address = addressDB.model("Address", addressSchema);
const DeliveredOrder = ordersDB.model("DeliveredOrder", deliverSchema);

function generateUniqueToken(length) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

//fruit and veggies upload
router.post("/productUpload", async (req, res) => {
  try {
    // Access text-based data directly from req.body
    const {
      product_id,
      product_name,
      product_category,
      product_type,
      product_quantity,
      price,
      description,
      view_more,
      calories,
      carbohydrate,
      fiber,
      sugar,
      protein,
      fat,
      country,
      images,
    } = req.body;

    // Create a new product with text-based data
    const product = await new Product({
      _id: product_id,
      product_id: product_id,
      product_name: product_name,
      product_category: product_category,
      product_type: product_type,
      product_quantity: product_quantity,
      price: price,
      description: description,
      view_more: view_more,
      calories: calories,
      carbohydrate: carbohydrate,
      fiber: fiber,
      sugar: sugar,
      protein: protein,
      fat: fat,
      country: country,
      images: images,
    });
    product.save().then((e) => {
      res.send({ status: 200, message: "Product upload successful!!" });
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
});

router.post("/finnospecialproductupload", async (req, res) => {
  try {
    // Access text-based data directly from req.body
    const {
      product_id,
      product_name,
      product_category,
      product_type,
      product_quantity,
      price,
      description,
      view_more,
      calories,
      carbohydrate,
      sugar,
      protein,
      fat,
      country,
      images,
    } = req.body;

    // Create a new product with text-based data
    const product = await new FinnoSpecial({
      _id: product_id,
      product_id: product_id,
      product_name: product_name,
      product_category: product_category,
      product_type: product_type,
      product_quantity: product_quantity,
      price: price,
      description: description,
      view_more: view_more,
      calories: calories,
      carbohydrate: carbohydrate,
      sugar: sugar,
      protein: protein,
      fat: fat,
      country: country,
      images: images,
    });
    product.save().then((e) => {
      res.send({ status: 200, message: "Product upload successful!!" });
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
});

//fish product upload
router.post("/fishUpload", async (req, res) => {
  try {
    // Access text-based data directly from req.body
    const {
      product_id,
      product_name,
      product_category,
      product_type,
      product_quantity,
      isWhole,
      fishSize,
      description,
      view_more,
      calories,
      carbohydrate,
      protein,
      fat,
      country,
      images,
      cuttings,
      size_price,
    } = req.body;
    // Create a new product with text-based data
    const size_price_new = size_price.map((item) => {
      return {
        size: item[0],
        price: item[1],
      };
    });
    const fishProduct = await new FishProduct({
      _id: product_id,
      product_id: product_id,
      product_name: product_name,
      product_category: product_category,
      product_type: product_type,
      product_quantity: product_quantity,
      isWhole: isWhole,
      fish_sizes: fishSize,
      description: description,
      view_more: view_more,
      calories: calories,
      carbohydrate: carbohydrate,
      protein: protein,
      fat: fat,
      country: country,
      images: images,
      cuttings: cuttings,
      size_price: size_price_new,
    });
    fishProduct.save().then((e) => {
      res.send({
        status: 200,
        message: "New Fish Product upload successful!!",
      });
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      error: error,
    });
  }
});

//acessing the products
router.get(`/products/:type`, async (req, res) => {
  try {
    const type = req.params.type;
    // Fetch products from the database based on the type
    // const products = await Product.find({ product_type: type });

    // Fetch products from the database based on the type and in alphabetical order
    const products = await Product.find({ product_type: type }).sort({
      product_name: 1,
    });

    if (!products || products.length === 0) {
      return res.status(404).json({
        success: false,
        error: "No products found for the specified category",
      });
    }
    res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
});

//accessing the fish products
router.get(`/fishproducts/:category`, async (req, res) => {
  try {
    const category = req.params.category;
    const query = {
      product_category: { $regex: `^${category}`, $options: "i" },
    };
    // Fetch products from the database based on the type
    // const products = await FishProduct.find(query);

    // Fetch products from the database based on the type and in alphabetical order
    const products = await FishProduct.find(query).sort({ product_name: 1 });

    if (!products || products.length === 0) {
      return res.status(404).json({
        success: false,
        error: "No products found for the specified category",
      });
    }
    res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
});

//route for the details on the specific product
router.get("/products/:type/:productName/:_id", async (req, res) => {
  try {
    const { type, productName, _id } = req.params;
    let productDetails;
    if (type === "Fruit" || type === "Vegetable") {
      productDetails = await Product.findOne({
        product_type: type,
        _id: _id,
      });
    } else if (type === "FinnoSpecial") {
      productDetails = await FinnoSpecial.findOne({
        product_type: type,
        _id: _id,
      });
    } else {
      productDetails = await FishProduct.findOne({
        product_category: type,
        _id: _id,
      });
    }
    // Assuming you want to find a product by category and name in the database
    if (!productDetails) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      productDetails,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
});

//route for searching a product by the productId
router.get("/search/:productID", async (req, res) => {
  const product_id = req.params.productID;
  try {
    const productData = await Product.findOne({ _id: product_id }).exec();
    if (productData) {
      return res.status(200).json({
        success: true,
        productData: productData,
      });
    }

    const fishProductData = await FishProduct.findOne({
      _id: product_id,
    }).exec();
    if (fishProductData) {
      return res.status(200).json({
        success: true,
        productData: fishProductData,
      });
    }
    const specialProductData = await FinnoSpecial.findOne({
      _id: product_id,
    }).exec();
    if (specialProductData) {
      return res.status(200).json({
        success: true,
        productData: specialProductData,
      });
    }

    return res.json({ message: "Product not found" });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

//route for getting the list of product of a particular product type
router.get("/search/type/:productType", async (req, res) => {
  const product_type = req.params.productType;
  if (
    product_type === "Freshwater Fish" ||
    product_type === "Seawater Fish" ||
    product_type === "Shell Fish"
  ) {
    const productList = await FishProduct.find({
      product_category: product_type,
    });
    return res.status(200).json({
      success: true,
      productData: productList,
    });
  } else if (product_type === "Fruit" || product_type === "Vegetable") {
    const productList = await Product.find({ product_type: product_type });
    return res.status(200).json({
      success: true,
      productData: productList,
    });
  } else if (product_type === "FinnoSpecial") {
    const productList = await FinnoSpecial.find({ product_type: product_type });
    return res.status(200).json({
      success: true,
      productData: productList,
    });
  }
});

//route for deleting a specific product
router.post(`/deleteproduct/:type/:id`, async (req, res) => {
  const product_type = req.params.type;
  const product_id = req.params.id;
  if (product_type === "Fruit" || product_type === "Vegetable") {
    const data = await Product.findOne({ _id: product_id }).exec();
    if (data) {
      const url = data.images;
      const urlArray = url.split("/");
      const imgFileName = urlArray[urlArray.length - 1];
      const imgName = imgFileName.split(".")[0];
      await Product.findByIdAndDelete({ _id: product_id })
        .then((result) => {
          cloudinary.uploader.destroy(imgName, (error, result) => {
            if (result.result === "ok") {
              res.status(200).json({
                success: true,
                message: result.result,
              });
            } else { throw new Error("Cloudinary Error"); }
          });
        })
        .catch((err) => {
          res.status(500).json({
            message: err,
          });
        });
    }
  } else if (product_type === "Fish") {
    const data = await FishProduct.findOne({ _id: product_id });
    if (data) {
      const url = data.images;
      const urlArray = url.split("/");
      const imgFileName = urlArray[urlArray.length - 1];
      const imgName = imgFileName.split(".")[0];
      await FishProduct.findByIdAndDelete({ _id: product_id })
        .then((result) => {
          cloudinary.uploader.destroy(imgName, (error, result) => {
            if (result.result === "ok") {
              res.status(200).json({
                success: true,
                message: result.result,
              });
            } else { throw new Error("Cloudinary Error"); }
          });
        })
        .catch((err) => {
          res.status(500).json({
            message: err,
          });
        });
    }
  } else {
    try {
      const data = await FinnoSpecial.findOne({ _id: product_id });
      if (data) {
        await FinnoSpecial.findByIdAndDelete({ _id: product_id });
        return res.status(200).json({
          success: true,
          message: "Deleted FinnoSpecial Product",
        });
      } else {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
});

//route for decreasing stock by one of a product by the productId
router.post("/decreaseStock", async (req, res) => {
  const { product_id, quantity } = req.body;
  try {
    const productData = await Product.findOne({ _id: product_id }).exec();
    if (productData) {
      productData.product_stock -= quantity;
      await productData.save();
      return res.status(200).json({
        success: true,
        message: "Stock Updated",
      });
    }

    const fishProductData = await FishProduct.findOne({
      _id: product_id,
    }).exec();
    if (fishProductData) {
      fishProductData.product_stock -= quantity;
      await fishProductData.save();
      return res.status(200).json({
        success: true,
        message: "Stock Updated",
      });
    }
    const specialProductData = await FinnoSpecial.findOne({
      _id: product_id,
    }).exec();
    if (specialProductData) {
      specialProductData.product_stock -= quantity;
      await specialProductData.save();
      return res.status(200).json({
        success: true,
        message: "Stock Updated",
      });
    }

    return res.json({ message: "Product not found" });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/setstockany", async (req, res) => {
  const { token, quantity } = req.body;
  const TOKEN = "finno_sojrm298330";
  if (token !== TOKEN) {
    return res.status(403).json({ success: false, message: "Invalid token" });
  }
  try {
    await Product.updateMany({}, { product_stock: quantity });
    await FishProduct.updateMany({}, { product_stock: quantity });
    await FinnoSpecial.updateMany({}, { product_stock: quantity });

    res
      .status(200)
      .json({
        success: true,
        message: `Stock set to ${quantity} for all collections`,
      });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({
        success: false,
        message: "An error occurred while updating stock",
      });
  }
});


router.post("/ratings", async (req, res) => {
  const { order_id, productIds, rating } = req.body;
  if (rating == 0) return res.status(400).json({ message: "Invalid Rating!" });
  try {

    const order = await DeliveredOrder.findOne({ order_id: order_id });
    if (order) {
      await DeliveredOrder.findOneAndUpdate({ order_id: order_id }, { rating: rating }, { new: true })
    } else {
      return res.status(400).json({ message: "Invalid Order Id!" });
    }   
    const updatePromises = productIds.map(async productId => {

      let product = await FishProduct.findById(productId);
      if (product) {
        return FishProduct.findByIdAndUpdate(productId, { $push: { ratings: rating } }, { new: true });
      }

      product = await Product.findById(productId);
      if (product) {
        return Product.findByIdAndUpdate(productId, { $push: { ratings: rating } }, { new: true });
      }
      product = await FinnoSpecial.findById(productId);
      if (product) {
        return FinnoSpecial.findByIdAndUpdate(productId, { $push: { ratings: rating } }, { new: true });
      }
    });

    const updatedProducts = await Promise.all(updatePromises);
    return res.status(200).json({ message: "Ratings updated successfully!" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
});




//route get stock of a product by the productId
router.post("/getStock/:productID", async (req, res) => {
  const product_id = req.params.productID;
  try {
    const productData = await Product.findOne({ _id: product_id }).exec();
    if (productData) {
      return res.status(200).json({
        success: true,
        product_stock: productData.product_stock,
      });
    }

    const fishProductData = await FishProduct.findOne({
      _id: product_id,
    }).exec();
    if (fishProductData) {
      return res.status(200).json({
        success: true,
        product_stock: fishProductData.product_stock,
      });
    }
    const specialProductData = await FinnoSpecial.findOne({
      _id: product_id,
    }).exec();
    if (specialProductData) {
      return res.status(200).json({
        success: true,
        product_stock: specialProductData.product_stock,
      });
    }

    return res.json({ message: "Product not found" });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

//edit for editing the existing product in the database
router.post(`/editproduct/:type/:id`, async (req, res) => {
  const product_type = req.params.type;
  const product_id = req.params.id;
  const editedData = req.body;
  try {
    if (product_type === "Fruit" || product_type === "Vegetable") {
      const updatedProduct = await Product.findByIdAndUpdate(
        product_id,
        editedData,
        { new: true }
      );

      if (updatedProduct) {
        res.status(200).json({
          success: true,
          data: updatedProduct,
          message: "Product updated successfully",
        });
      } else {
        res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }
    } else if (product_type === "Fish") {
      const updatedFishProduct = await FishProduct.findByIdAndUpdate(
        product_id,
        editedData,
        { new: true }
      );

      if (updatedFishProduct) {
        res.status(200).json({
          success: true,
          data: updatedFishProduct,
          message: "Fish product updated successfully",
        });
      } else {
        res.status(404).json({
          success: false,
          message: "Fish product not found",
        });
      }
    } else {
      res.status(400).json({
        success: false,
        message: "Invalid product type",
      });
    }
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

//route for signup verify operation send otp
router.post("/signup/verify", async (req, res) => {
  try {
    const { firstName, lastName, email, mobileNo } = req.body;
    let formattedMobileNo = mobileNo;
    if ( !firstName || !lastName || !email || !mobileNo ) {
    }
    if (mobileNo.length > 10) {
      formattedMobileNo = mobileNo.slice(-10);
    }
    const query_res = await User.findOne({ mobileNo: formattedMobileNo });
    if (!query_res) {
      // Generate and send OTP
      const generateOTPQuery = await fetch(
        `${process.env.BACKEND_URL}/generateOtp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Add any other headers if needed
          },
          body: JSON.stringify({
            phoneNumber: `${formattedMobileNo}`,
          }),
        }
      );
      const response = await generateOTPQuery.json();

      if (!response.success) {
        return res
          .status(500)
          .json({ success: false, message: "Failed to send OTP" });
      } else {
        return res
          .status(200)
          .json({ success: true, token: response.token.toString() });
      }
    } else {
      return res
        .status(400)
        .json({ sucess: false, message: "Mobile No. already registered" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
});

//route for signup operation for verifying user otp
router.post("/signup", async (req, res) => {
  const { firstName, lastName, email, mobileNo, token, inputOTP } = req.body;
  let formattedMobileNo = mobileNo;
  if (mobileNo.length > 10) {
    formattedMobileNo = mobileNo.slice(-10);
  }
  const query_res = await User.findOne({ mobileNo: formattedMobileNo });
  if (!query_res && inputOTP) {
    const verifyOTPQuery = await fetch(`${process.env.BACKEND_URL}/verifyOtp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Add any other headers if needed
      },
      body: JSON.stringify({ token, inputOTP }),
    });
    const response = await verifyOTPQuery.json();
    
    if (response.success) {
      const uniqueId = generateUniqueToken(20);  
      const userToken = await jwt.sign(firstName + lastName + mobileNo + uniqueId, process.env.JWT_SIGN);
      
      const newUser = new User({
        firstName,
        lastName,
        email,
        mobileNo: formattedMobileNo,
        address: "",
        verified: true,
        authToken: [userToken],
      });
      await newUser.save();
      return res.status(200).json({
        success: true,
        message: "User registered successfully",
        userToken: userToken,
        mobileNo: formattedMobileNo,
      });
    } else {
      return res
        .status(400)
        .json({ success: false, message: "Registration failed!! Try Again" });
    }
  } else {
    return res
      .status(400)
      .json({ success: false, message: "Registration failed!! Try Again" });
  }
});

//route for sigin otp verification
router.post("/signin/verify", async (req, res) => {
  try {
    const { mobileNo } = req.body;
    let formattedMobileNo = mobileNo;
    if (mobileNo.length > 10) {
      formattedMobileNo = mobileNo.slice(-10);
    }
    if (mobileNo.length === 10) formattedMobileNo = mobileNo;
    const query_res = await User.findOne({ mobileNo: formattedMobileNo });
    if (query_res) {
      // Generate and send OTP
      const generateOTPQuery = await fetch(
        `${process.env.BACKEND_URL}/generateOtp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Add any other headers if needed
          },
          body: JSON.stringify({
            phoneNumber: `${formattedMobileNo}`,
          }),
        }
      );
      const response = await generateOTPQuery.json();

      if (!response.success) {
        return res
          .status(200)
          .json({ success: false, message: "Failed to send OTP" });
      } else {
        return res
          .status(200)
          .json({ success: true, token: response.token.toString() });
      }
    } else {
      return res
        .status(404)
        .json({ sucess: false, message: "Mobile No. not registered!" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
});

//route for signin
router.post("/signin", async (req, res) => {
  const { mobileNo, token, inputOTP } = req.body;
  let formattedMobileNo = mobileNo;
  if (mobileNo.length > 10) {
    formattedMobileNo = mobileNo.slice(-10);
  } else if (mobileNo.length === 10) formattedMobileNo = mobileNo;
  const query_res = await User.findOne({ mobileNo: formattedMobileNo });
  if (query_res && inputOTP) {
    const verifyOTPQuery = await fetch(`${process.env.BACKEND_URL}/verifyOtp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Add any other headers if needed
      },
      body: JSON.stringify({ token, inputOTP }),
    });
    const response = await verifyOTPQuery.json();
    if (response.success) {
      const uniqueId = generateUniqueToken(20);  
      const userToken = await jwt.sign(mobileNo + uniqueId, process.env.JWT_SIGN);
      await User.findOneAndUpdate(
        { mobileNo: formattedMobileNo },
        { $push: { authToken: userToken } }
      );
      return res.status(200).json({
        success: true,
        message: "verified",
        userToken: userToken,
        mobileNo: formattedMobileNo,
      });
    } else {
      return res.status(400).json({ success: false, message: `Not verified! Invalid OTP. ${response.message}` });
    }
  } else {
    return res.status(404).json({ success: false, message: "Not verified! Could not verify OTP!" });
  }
});

router.post('/checkAuth', async (req, res) => {
  const { userToken, mobileNo } = req.body;
  let formattedMobileNo = mobileNo;
  if (mobileNo.length > 10) {
    formattedMobileNo = mobileNo.slice(-10);
  } else if (mobileNo.length === 10) {
    formattedMobileNo = mobileNo;
  }
  const user = await User.findOne({ mobileNo: formattedMobileNo });
  if (user) {
    if (user.authToken.includes(userToken)) {
      return res.status(200).json({ success: true, message: "Authenticated" });
    } else {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }
  } else {
    return res.status(404).json({ success: false, message: "User not found" });
  }
});

router.post('/signout', async (req, res) => {
  const { userToken, mobileNo } = req.body;
  let formattedMobileNo = mobileNo;
  if (mobileNo.length > 10) {
    formattedMobileNo = mobileNo.slice(-10);
  } else if (mobileNo.length === 10) {
    formattedMobileNo = mobileNo;
  }
  const user = await User.findOne({ mobileNo: formattedMobileNo });
  if (user) {
    const updatedUser = await User.findOneAndUpdate(
      { mobileNo: formattedMobileNo },
      { $pull: { authToken: userToken } },
      { new: true }
    );
    if (updatedUser) {
      return res.status(200).json({ success: true, message: "Signed out" });
    } else {
      return res.status(401).json({ success: false, message: "Token not found" });
    }
  } else {
    return res.status(404).json({ success: false, message: "User not found" });
  }
});

router.post('/signout-all', async (req, res) => {
  const {  mobileNo } = req.body;
  let formattedMobileNo = mobileNo;
  if (mobileNo.length > 10) {
    formattedMobileNo = mobileNo.slice(-10);
  } else if (mobileNo.length === 10) {
    formattedMobileNo = mobileNo;
  }
  const user = await User.findOne({ mobileNo: formattedMobileNo });
  if (user) {
    const updatedUser = await User.findOneAndUpdate(
      { mobileNo: formattedMobileNo },
      { $set: { authToken: [] } },
      { new: true }
    );
    if (updatedUser) {
      return res.status(200).json({ success: true, message: "Signed out" });
    } else {
      return res.status(401).json({ success: false, message: "Token not found" });
    }
  } else {
    return res.status(404).json({ success: false, message: "User not found" });
  }
});



//admin login and signin routes
router.post("/admin/signup", async (req, res) => {
  const { username, password } = req.body;
  const salt = bcrypt.genSaltSync(10);
  const hashPassword = bcrypt.hashSync(password, salt);
  const query = await new Admin({
    username: username,
    password: hashPassword,
  });
  const result = await query.save();
  if (result) res.status(200).json({ success: "Signup successful!!" });
  else
    res.status(500).json({ success: false, message: "Some error occured!!!" });
});

router.post("/admin/signin", async (req, res) => {
  const { username, password } = req.body;
  const query = await Admin.findOne({ username: username });
  if (query) {
    const pwd_cmp = await bcrypt.compare(password, query.password);
    if (pwd_cmp) {
      const authToken = await jwt.sign(query.username, process.env.JWT_SIGN);
      res.status(200).json({ success: true, authToken: authToken });
    }
  } else {
    res.status(404).json({ success: false, message: "Not found!!" });
  }
});

//routes for cart value updation
router.post("/add-to-cart", async (req, res) => {
  try {
    // console.log("Entered add to cart");
    const {
      productType,
      productName,
      quantity,
      fishSize,
      cutType,
      pieceSize,
      imageUrl,
      id,
      price,
      userMobileNo,
    } = req.body;
    const mobileNo = userMobileNo;
    // console.log(req.body);
    let productDetails = {
      product_name: productName,
      product_id: id,
      product_type: productType,
      quantity: quantity,
      price: price,
      fish_size: "NA",
      piece_size: "NA",
      cut_type: "NA",
      imageUrl: imageUrl,
    };
    if (productType.toLowerCase() === "fish") {
      productDetails = {
        ...productDetails,
        piece_size: pieceSize,
        cut_type: cutType,
        fish_size: fishSize,
      };
    }
    const cart_query = await Cart.findOne({ mobileNo: mobileNo });
    // console.log("CQ", cart_query);
    if (!cart_query) {
      //Adding the product inside the cart
      const cart = new Cart({ mobileNo, products: [productDetails] });
      try {
        const result = await cart.save();
        return res.status(200).json({ success: true, cart: result });
      } catch (err) {
        res.status(400).json({ success: false, error: err.message });
      }
    } else {
      const existingProductIndex = cart_query.products.findIndex(
        (p) =>
          p.product_id === productDetails.product_id &&
          p.piece_size === productDetails.piece_size &&
          p.cut_type === productDetails.cut_type
      );
      // console.log(existingProductIndex);

      if (existingProductIndex === -1) {
        console.log("entered existingProductIndex");
        if (
          productDetails.product_type === "Vegetable" ||
          productDetails.product_type === "Fruit"
        ) {
          // console.log(productDetails);
          const queryTest = await Cart.find({
            mobileNo: mobileNo,
            "products.product_id": productDetails.product_id,
          });
          // console.log("After query test");
          // console.log("queryTest", queryTest.length);
          if (queryTest.length === 0) {
            await cart_query.products.push(productDetails);
            const result = await cart_query.save();
            return res.status(200).json({
              success: true,
              cart: result,
            });
          }
        } else if (productDetails.product_type === "FinnoSpecial") {
          console.log("entered finnospecial");
          console.log(productDetails);
          productDetails.product_id = "00051F";
          // Find the cart by mobileNo
          let cart = await Cart.findOne({ mobileNo });
          console.log(cart);
          if (cart) {
            // If the cart exists, store it and then delete it
            const deletedCart = cart;
            await Cart.deleteOne({ mobileNo });

            // Modify the stored cart by adding the new product details along with the older products
            deletedCart.products.push(productDetails);
            const products_arr = deletedCart.products;
            console.log(products_arr);

            // Create a new cart object with the modified product details
            cart = new Cart({ mobileNo, products: products_arr });
          } else {
            // If the cart doesn't exist, create a new cart object with only the new product details
            cart = new Cart({ mobileNo, products: [productDetails] });
          }

          // Re-insert the modified cart into the database
          const updatedCart = await cart.save();
          console.log(updatedCart);
        } else {
          const updatedCart = await Cart.findOneAndUpdate(
            { mobileNo },
            { $push: { products: productDetails } },
            { new: true }
          );
          // console.log("upatedCart");
          // console.log(updatedCart);
          return res.status(200).json({ success: true, cart: updatedCart });
        }
      } else {
        console.log(cart_query);
        return res.status(200).json({
          success: false,
          cart: cart_query,
          message: "Product Already exsists",
        });
      }
    }
  } catch (error) {
    console.error(error);
  }
});

//route for updating the cart value ( only quantity )
router.post("/update-cart", async (req, res) => {
  const {
    userMobileNo,
    product_id,
    product_quantity,
    piece_size,
    cut_type,
    imageUrl,
  } = req.body;
  if (!userMobileNo) res.status(404).json({ message: "Mobile no undefined" });
  const mobileNo = userMobileNo;
  try {
    const cart_query = await Cart.findOne({
      mobileNo: mobileNo,
      "products.product_id": product_id,
      "products.piece_size": piece_size,
      "products.cut_type": cut_type,
    });
    if (cart_query) {
      const matchedProduct = cart_query.products.find(
        (p) =>
          p.product_id === product_id &&
          p.piece_size === piece_size &&
          p.cut_type === cut_type
      );

      if (matchedProduct) {
        matchedProduct.quantity = product_quantity;
        await cart_query.save();

        return res.status(200).json({ success: true, cart: cart_query });
      } else {
        return res
          .status(404)
          .json({ success: false, message: "Product not found in the cart" });
      }
    } else {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal Server Error" });
  }
});

//route for getting the cart of a specific user
router.get("/get-cart-items", async (req, res) => {
  const mobileNo = req.query.userMobileNo.slice(-10);
  const findCart = await Cart.find({ mobileNo: mobileNo });
  if (findCart.length > 0) {
    const products = await Promise.all(
      findCart[0].products.map(async (item) => {
        const stockReq = await fetch(
          `${process.env.BACKEND_URL}/getStock/${item.product_id}`,
          {
            method: "POST",
          }
        );
        const stockData = await stockReq.json();
        const productItem = {
          productType: item.product_type,
          productName: item.product_name,
          product_stock: stockData.product_stock,
          quantity: item.quantity,
          cutType: item.cut_type,
          fishSize: item.fish_size,
          pieceSize: item.piece_size,
          imageUrl: item.imageUrl,
          id: item.product_id,
          price: item.price,
        };
        return productItem;
      })
    );
    if (products.length === 0) res.status(200).json({ message: "NOT FOUND" });
    else res.status(200).json({ message: "ok", products: products });
  } else {
    res.status(200).json({ message: "NOT FOUND" });
  }
});

router.post("/check-cart-product",
  async (req, res) => {
    try {
      const { mobileNo, product_id, cutType, selectedSize, fishSize } = req.body;

      if (mobileNo === "null") {
        return res.json({ exists: false });
      }


      const userCart = await Cart.findOne({ mobileNo });
      if (!userCart) {
        return res.status(200).json({ exists: false });
      }

      const cartQuery = await Cart.findOne(
        {
          mobileNo,
          "products.product_id": product_id,
          "products.cut_type": cutType,
          "products.piece_size": selectedSize,
          "products.fish_size": fishSize
        },
        {
          "products.$": 1 
        }
      );

      if (cartQuery && cartQuery.products.length === 1) {
        return res.json({
          exists: true,
          message: "Product exists in the cart",
        });
      } else {
        return res.json({
          exists: false,
          message: "Product does not exist in the cart",
        });
      }
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

//route for deleting a product
router.post("/delete-cart", async (req, res) => {
  const { userMobileNo, product_id, piece_size, cut_type } = req.body;
  try {
    const cart_query = await Cart.findOne({
      mobileNo: userMobileNo,
      "products.product_id": product_id,
      "products.piece_size": piece_size,
      "products.cut_type": cut_type,
    });

    if (cart_query) {
      // Filter out the product to be deleted from the products array
      cart_query.products = cart_query.products.filter(
        (p) =>
          !(
            p.product_id === product_id &&
            p.piece_size === piece_size &&
            p.cut_type === cut_type
          )
      );
      // Save the changes to the database
      await cart_query.save();
      // Return the updated cart
      return res.status(200).json({ success: true, cart: cart_query });
    } else {
      // No cart found for the given mobileNo or no matching product found in the cart
      return res
        .status(404)
        .json({ success: false, message: "Cart or product not found" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal Server Error" });
  }
});

//route for deleting the whole cart
router.get("/reset-cart", async (req, res) => {
  const { userMobileNo } = req.query;
  const query = await Cart.findOneAndDelete({ mobileNo: userMobileNo });
  if (query) res.status(200).json({ success: true });
  else res.status(404).json({ success: false, message: "Cart not found!!" });
});
//route to fetch the details of the user from the database
router.get("/get/user-details", async (req, res) => {
  try {
    const mobileNo = req.query.mobileNo;
    const userQuery = await User.findOne({ mobileNo: mobileNo.slice(-10) });
    if (userQuery) {
      return res.status(200).json({ success: true, data: userQuery });
    } else {
      return res
        .status(404)
        .json({ success: false, message: "User not found!!" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
});

//route to fetch the update the details of the user
router.post("/update/user-details", async (req, res) => {
  try {
    const { mobileNo, firstName, lastName, email, postalAddress, pinCode } =
      req.body;
    const updatedUser = await User.findOneAndUpdate(
      { mobileNo: mobileNo },
      {
        $set: {
          firstName: firstName,
          lastName: lastName,
          email: email,
          address: postalAddress,
          pincode: pinCode,
        },
      },
      { new: true }
    );

    if (!updatedUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    return res.json({ success: true, user: updatedUser });
  } catch (error) { }
});

//route for checking the service availabitiy in pincodes
router.get("/service", async (req, res) => {
  const pinCode = req.query.pincode;
  const query = await PinCode.findOne({ Pincode: pinCode });
  if (query) {
    res.status(200).json({ message: "ok", data: query });
  } else {
    res.status(404).json({ message: "PinCode not found" });
  }
});

router.get("/fetch-addresses", async (req, res) => {
  try {
    const mobileNo = req.query.mobileNo;
    const query = await Address.find({ mobileNo: mobileNo });
    if (!(query.length > 0))
      res.status(400).json({ error: "Invalid mobile no.!" });
    else if (query[0].addresses.length == 0)
      res.status(404).json({ error: "No address found!" });
    else res.status(200).json(query[0].addresses);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/add-addresses", async (req, res) => {
  try {
    const { mobileNo, title, flatNo, street, city, landmark, state, pincode, addressPhoneNo } = req.body;
    if (!mobileNo || !title || !flatNo || !street || !city || !landmark || !state || !pincode || !addressPhoneNo) {
      return res.status(400).json({ error: "Address is required" });
    }
    const address = {
      title: title,
      phoneNo: addressPhoneNo,
      apartmentAddress: flatNo,
      street_address: street,
      city: city,
      landmark: landmark,
      state: state,
      pincode: pincode
    }
    const existingAddress = await Address.findOne({
      mobileNo: mobileNo,
      addresses: address,
    });
    if (existingAddress) {
      return res.status(400).json({ error: "Address already exists" });
    }
    // Update the addresses array in the Address database
    const getAddress = await Address.findOne({ mobileNo: mobileNo });
    if (getAddress) {
      const updatedAddress = await Address.findOneAndUpdate(
        { mobileNo: mobileNo },
        { $push: { addresses: address } },
        { new: true, upsert: true, runValidators: true }
      );
      res.json({
        message: "Address added successfully",
        addresses: updatedAddress.addresses,
      });
    } else {
      const newAddress = new Address({
        mobileNo: mobileNo,
        addresses: [address],
      });
      await newAddress.save();
      res.json({
        message: "Address added successfully",
        addresses: newAddress.addresses,
      });
    }
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});


router.post("/update-addresses", async (req, res) => {
  try {
    const { mobileNo, oldAddress, newAddress } = req.body;

    if (!oldAddress || !newAddress) {
      return res.status(400).json({ error: "Old address and new address are required" });
    }

    // Find the document with the specific mobileNo and an address matching the oldAddress details
    const existingAddress = await Address.findOne(
      {
        mobileNo: mobileNo,
        addresses: {
          $elemMatch: {
            title: oldAddress.title,
            phoneNo: oldAddress.phoneNo,
            apartmentAddress: oldAddress.apartmentAddress,
            street_address: oldAddress.street,
            landmark: oldAddress.landmark,
            city: oldAddress.city,
            state: oldAddress.state,
            pincode: oldAddress.pincode,
          },
        },
      },
      {
        "addresses.$": 1, // This projection returns only the matching address
      }
    );

    if (!existingAddress) {
      return res.status(400).json({ error: "Old address not found" });
    }

    // Update the address that matches oldAddress with newAddress details
    const updatedAddress = await Address.findOneAndUpdate(
      { mobileNo: mobileNo, "addresses._id": existingAddress.addresses[0]._id },
      { $set: { "addresses.$": newAddress } },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Address updated successfully",
      addresses: updatedAddress.addresses,
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/delete-address", async (req, res) => {
  try {
    const { mobileNo: userMobileNo, addressId } = req.body;

    if (!userMobileNo || !addressId) {
      return res.status(400).json({ error: "Mobile number and address ID are required" });
    }

    const result = await Address.findOneAndUpdate(
      { mobileNo: userMobileNo },
      { $pull: { addresses: { _id: addressId } } },
      { new: true }
    );

    if (!result) {
      return res.status(404).json({ error: "Address not found" });
    }

    res.status(200).json({ message: "Address deleted successfully", addresses: result.addresses });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});



module.exports = router;
