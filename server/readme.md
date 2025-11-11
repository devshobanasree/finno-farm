# FinnoFarms Server

This repository contains the server-side code for the FinnoFarms application. The server is built using Node.js and Express, and it interacts with a MongoDB database to manage various aspects of the application, including user authentication, order processing, product management, and more.

## Table of Contents

- [Installation](#installation)
- [Project Structure](#project-structure)
- [Models](#models)
- [Routes](#routes)
- [API Endpoints](#api-endpoints)
- [Utilities](#utilities)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [License](#license)

## Installation

1. Clone the repository:
    ```sh
    git clone https://github.com/yourusername/FinnoFarms.git
    cd FinnoFarms/FinnoFarms-Main/server
    ```

2. Install dependencies:
    ```sh
    npm install
    ```

3. Set up environment variables:
    Create a `.env` file in the root directory and add the necessary environment variables as described in the [Environment Variables](#environment-variables) section.

4. Start the server:
    ```sh
    npm start
    ```


## Project Structure

The project is structured as follows:

```
FinnoFarms-Main/
.
├── .env
├── .gitignore
├── ecosystem.config.js
├── index.js
├── mongodb_connection/
│   ├── connectToAddressDB.js
│   ├── connectToAdminDB.js
│   ├── connectToCartDB.js
│   ├── connectToCouponsDB.js
│   ├── connectToOrdersDB.js
│   ├── connectToOtpDB.js
│   ├── connectToPinCodesDB.js
│   ├── connectToProductDB.js
│   ├── connectToUserDB.js
├── mongodb_models/
│   ├── AddressModel.js
│   ├── AdminModel.js
│   ├── ApprovedOrderModel.js
│   ├── CancelledOrderModel.js
│   ├── couponModel.js
│   ├── DeliveredOrderModel.js
│   ├── FinnoSpecialModel.js
│   ├── FishProductModel.js
│   ├── OrderModel.js
│   ├── PinCodesModel.js
│   ├── RefundModel.js
│   ├── UserCartModel.js
│   ├── UserModel.js
│   ├── otpModel.js
├── package.json
├── routes/
│   ├── auth.js
│   ├── coupon.js
│   ├── email.js
│   ├── fileUploader.js
│   ├── orderRoutes.js
│   ├── otp.js
│   ├── searchProduct.js
│   ├── sms.js
```

### Models

The `mongodb_models` directory contains the Mongoose schemas for the various collections in the MongoDB database.

- `AddressModel.js`: Schema for user addresses.
- `AdminModel.js`: Schema for admin users.
- `ApprovedOrderModel.js`: Schema for approved orders.
- `CancelledOrderModel.js`: Schema for cancelled orders.
- `couponModel.js`: Schema for discount coupons.
- `DeliveredOrderModel.js`: Schema for delivered orders.
- `FinnoSpecialModel.js`: Schema for special products.
- `OrderModel.js`: Schema for orders.
- `otpModel.js`: Schema for OTPs.
- `PinCodesModel.js`: Schema for pin codes.
- `ProductModel.js`: Schema for products.
- `UserCartModel.js`: Schema for user carts.
- `UserModel.js`: Schema for users.

### Routes

The `routes` directory contains the Express routes for handling various API endpoints.

- `auth.js`: Routes for user authentication.
- `coupon.js`: Routes for managing coupons.
- `email.js`: Routes for sending emails.
- `fileUploader.js`: Routes for uploading files.
- `orderRoutes.js`: Routes for managing orders.
- `otp.js`: Routes for handling OTPs.
- `paymentRoutes.js`: Routes for handling payments.
- `sms.js`: Routes for sending SMS.


### API Endpoints

#### Authentication

- `POST /signup`: Register a new user.
- `POST /signin`: Sign in an existing user.
- `POST /signout`: Sign out a user.
- `POST /signout-all`: Sign out a user from all devices.
- `POST /signup/verify`: Verify user signup.
- `POST /signin/verify`: Verify user signin.
- `GET /get/user-details`: Get user details.
- `POST /update/user-details`: Update user details.

#### Products

- `POST /productUpload`: Upload a new product.
- `POST /fishUpload`: Upload a new fish product.
- `POST /finnospecialproductupload`: Upload a new FinnoSpecial product.
- `POST /editproduct/:type/:id`: Edit an existing product.
- `GET /products/:type`: Get products by type.
- `GET /products/:type/:productName/:_id`: Get product details by type, name, and ID.
- `POST /getStock/:productID`: Get stock of a product by ID.

#### Orders

- `POST /order/place-order`: Place a new order.
- `POST /order/place-online-order`: Place a new online order.
- `POST /order/cancel-order`: Cancel an order.
- `POST /order/refund-order`: Refund an order.
- `POST /order/deliver-order`: Mark an order as delivered.
- `POST /order/approve-order`: Approve an order.
- `POST /order/rate-order`: Rate an order.

#### Coupons

- `POST /coupons/generateCoupon`: Generate a new coupon.
- `POST /coupons/updateCoupon/:couponCode`: Update an existing coupon.
- `POST /coupons/deleteCoupon/:couponCode`: Delete a coupon.
- `GET /coupons/showCoupons`: Show all coupons.
- `GET /coupons/showCoupon/:couponCode`: Show a specific coupon.
- `POST /coupons/validateCoupon`: Validate a coupon.

#### Search

- `GET /search`: Search for products.

#### OTP

- `POST /generateOtp`: Generate a new OTP.
- `POST /verifyOtp`: Verify an OTP.

#### File Upload

- `POST /upload`: Upload a file.

#### Email

- `POST /sendEmail`: Send an email.

#### SMS

- `POST /sendSms`: Send an SMS.

### Utilities

The project includes several utility functions for various tasks, such as generating unique IDs, formatting dates, and more.

### Scripts

The `package.json` file includes scripts for common tasks:

- `start`: Starts the server using PM2.
- `client`: Starts the client application.
- `dev`: Runs the server and client concurrently.
- `test`: Runs the test suite (currently not implemented).
- to locally run the server run `nodemon index.js`.
