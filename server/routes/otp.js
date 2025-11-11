const express = require("express");
const router = express.Router();
const smsRouter = require("./sms");
const moment = require("moment-timezone");

const otpSchema = require("../mongodb_models/otpModel");


const otpDB = require("../mongodb_connection/connectToOtpDB");


const otp = otpDB.model("otp", otpSchema);

async function generateUniqueToken(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    const existingToken = await otp.findOne({ token: result }).exec();
    if (existingToken) {
        return generateUniqueToken(length);
    }
    return result;
  }


router.post('/generateOtp', async (req, res) => {
    
    // Generate a 6-digit OTP
    const { phoneNumber } = req.body;
    const otpCode = Math.floor(100000 + Math.random() * 900000);
    const token = await generateUniqueToken(24);  

    const newOtp = new otp({
        otpCode,
        phoneNumber,
        token
    });

    try {
        // Delete expired OTPs
        try {
            const expiryTime = 10 * 60 * 1000; // 10 minutes in milliseconds
            
            const nowIST = moment.tz("Asia/Kolkata");
            const expirationDateIST = nowIST.subtract(expiryTime, 'milliseconds').toDate();

            await otp.deleteMany({ createdAt: { $lt: expirationDateIST } });
        } catch (error) {
            console.error('Error deleting expired OTPs:', error);
        }

        await newOtp.save();

        const { success } = await smsRouter.signupOTP(otpCode, phoneNumber);
        if (!success) {
            return res.status(500).json({ success: false, token: null });
        } else {
            return res.status(200).json({ success: true, token: token.toString() });
        }
    } catch (error) {
        res.status(500).send({ success: false });
    }
});



router.post('/verifyOtp', async (req, res) => {
    const { token, inputOTP } = req.body;

    try {
        const otpDetails = await otp.findOne({ token: token });
        
        if (otpDetails) {
            const nowIST = moment.tz("Asia/Kolkata").toDate();
            
            if (nowIST - otpDetails.createdAt > 600000) { 
                await otp.deleteOne({ token: token });
                return res.status(400).send({ success: false, message: 'OTP has expired' });
            }

            if (otpDetails.otpCode == inputOTP) {
                return res.status(200).send({ success: true });
            } else {
                return res.status(400).send({ success: false, message: 'Incorrect OTP' });
            }
        } else {
            return res.status(404).send({ success: false, message: 'Token not found' });
        }
    } catch (error) {
        res.status(500).send({ success: false, message: 'Internal Server Error' });
    }
});



// router.get('/getOtp', async (req, res) => {
//     const otpDetails = await otp.find();
//     res.status(200).send(otpDetails);
// });


module.exports = router;