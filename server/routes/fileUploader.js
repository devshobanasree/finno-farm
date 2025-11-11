const fs = require('fs');
const csvParser = require('csv-parser');
const PinCodesSchema = require('../mongodb_models/PinCodesModel');
const PinCodeDB = require('../mongodb_connection/connectToPinCodesDB');
const PinCode = PinCodeDB.model('PinCode', PinCodesSchema);

fs.createReadStream('../pincodes.csv')
  .pipe(csvParser())
  .on('data', async (row) => {
    try {
      const newPinCode = new PinCode({
        Pincode: row.Pincode,
        Division: row.Division,
        DeliveryCharge: parseFloat(row['DeliveryCharge']),
        ProcessingCharge: parseFloat(row['ProcessingCharge']),
        DeliveryTime: parseInt(row['DeliveryTime']),
        TimeSlot: row['TimeSlot'],
        MinimumCartValue: parseInt(row['MinimumCartValue']),
      });

      await newPinCode.save();
      console.log('Successfully inserted row:', row);
    } catch (err) {
      console.error('Error inserting row:', row, err);
    }
  })
  .on('end', async () => {
    console.log('Finished processing CSV file');
  });