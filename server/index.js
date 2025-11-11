const express = require('express');
const path = require('path');
const app = express()
const router=require('./routes/auth');
const paymentRouter = require('./routes/paymentRoutes');
const orderRouter = require('./routes/orderRoutes');
const searchRouter = require('./routes/searchProduct');
const otpRouter = require('./routes/otp');
const couponRouter = require('./routes/coupon');
const cors = require('cors');
app.use(express.json());
app.use((req, res, next) => {
    // Set CORS headers
    const origin = req.headers.origin;
    const allowedOrigins = ['https://www.finnofarms.in', 'https://finnofarms.in'];
    if(allowedOrigins.includes(origin)){
         res.header('Access-Control-Allow-Origin',origin);
    }
    else{
        res.header('Access-Control-Allow-Origin','*');
    } 
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE','OPTIONS'); // Allow specified methods
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization'); 
    next();
});

//app.use(cors({ origin: '*' }));
const port = 3001;

app.use(express.urlencoded({ extended: true }));
app.use(router)
app.use(paymentRouter);
app.use(orderRouter);
app.use(searchRouter);
app.use(otpRouter);
app.use(couponRouter);



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
