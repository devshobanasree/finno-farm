const express = require('express');
const router = express.Router();
const dotenv = require("dotenv");
dotenv.config();
const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

const client = twilio(accountSid, authToken);

// SMS endpoint
const siginOTP = async (to) => {
  try {
    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Send SMS using Twilio
    const body = `Your OTP for Login into your FinnoFarms account is ${otp}. It is valid for 10 minutes. Don't share your OTP with anyone else.`;
    const message = await client.messages.create({
      body,
      from: twilioPhone,
      to :"+91 "+to,
    });

    console.log('OTP sent:', message.sid);

    return { success: true, otp };
  } catch (error) {
    console.error('Error sending OTP:', error);
    return { success: false, otp: '0' };
  }
};

const signupOTP = async (otp, to) => {
  try {

    // Send SMS using Twilio
    const body = `Your OTP for verification is ${otp}. It is valid for 10 minutes. Don't share your OTP with anyone else.`;
    const message = await client.messages.create({
      body,
      from: twilioPhone,
      to: "+91 " + to,
    });


    return { success: true };
  } catch (error) {
    console.error('Error sending OTP:', error);
    return { success: false };
  }
};


const sendOrderPlaceMessage = async ({ to, order_id, delivery_date, timeSlot }) => {
  try {
    // Send SMS using Twilio
    to = '+91' + to;
    const body = `Placed: Your order with Order ID ${order_id} is placed successfully and will be delivered by FinnoFarms between ${timeSlot}`;
    const message = await client.messages.create({
      body,
      from: twilioPhone,
      to,
    });

    return { success: true, message: 'SMS sent successfully' };
  } catch (error) {
    console.error('Error sending SMS:', error);
    return { success: false, message: 'Internal Server Error' };
  }
};


const sendOrderPlaceMessageWhatsapp = async ({ to, order_id, delivery_date, timeSlot }) => {
  try {
    // Send SMS using Twilio
    to = 'whatsapp:+91' + to;
    const body = `Placed: Your order with Order ID ${order_id} is placed successfully and will be delivered by FinnoFarms between ${timeSlot}`;
    const message = await client.messages.create({
      body,
      from: 'whatsapp:' + twilioPhone,
      to,
    });

    return { success: true, message: 'SMS sent successfully' };
  } catch (error) {
    console.error('Error sending SMS:', error);
    return { success: false, message: 'Internal Server Error' };
  }
};


const sendOrderCancelMessage = async ({ to, order_id }) => {
  try {
    // Send SMS using Twilio
    to = '+91' + to;
    const body = `Order Cancellation: We regret to inform you that your order with Order ID ${order_id} has been canceled. We sincerely apologize for any inconvenience this may have caused`;
    const message = await client.messages.create({
      body,
      from: twilioPhone,
      to,
    });
    return { success: true, message: 'SMS sent successfully' };
  } catch (error) {
    console.error('Error sending SMS:', error);
    return { success: false, message: 'Internal Server Error' };
  }
}


const sendRefundOrderMessage = async ({ to, order_id, refund_id }) => {
  try {
    // Send SMS using Twilio
    to = '+91' + to;
    const body = `Refund Processed: Your refund with refund_id : ${refund_id} for the Order ${order_id} has been processed. Money will be credited your  bank account within 5-7 buisness working days.`;
    const message = await client.messages.create({
      body,
      from: twilioPhone,
      to,
    });
    return { success: true, message: 'SMS sent successfully' };
  } catch (error) {
    console.error('Error sending SMS:', error);
    return { success: false, message: 'Internal Server Error' };
  }
}





const sendOrderDeliveryMessage = async ({ to, order_id }) => {
  try {
    // Send SMS using Twilio
    to = '+91' + to;
    const body = `Delivered : Your order with ORDER ID : ${order_id} has been successfully delivered.Thanks for shopping!.`;
    const message = await client.messages.create({
      body,
      from: twilioPhone,
      to,
    });

    return { success: true, message: 'SMS sent successfully' };
  } catch (error) {
    console.error('Error sending SMS:', error);
    return { success: false, message: 'Internal Server Error' };
  }
};

module.exports = {
  siginOTP,
  signupOTP,
  sendOrderPlaceMessage,
  sendOrderCancelMessage,
  sendRefundOrderMessage,
  sendOrderDeliveryMessage,
  sendOrderPlaceMessageWhatsapp
};
