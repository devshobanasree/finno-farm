const mongoose = require('mongoose');
const username = encodeURIComponent(process.env.MONGODB_USERNAME);
const password = encodeURIComponent(process.env.MONGODB_PASSWORD);
const cluster = process.env.MONGODB_CLUSTER;
const database = 'pincodeDB';
const durl = `mongodb+srv://${username}:${password}@${cluster}.ksskqno.mongodb.net/${database}?retryWrites=true&w=majority`;
const dparameters = {
    useNewUrlParser: true
}
const  connectToPiinCodeDB =  mongoose.createConnection(durl,dparameters);
module.exports = connectToPiinCodeDB;       
  