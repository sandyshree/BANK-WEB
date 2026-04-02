const mongoose = require('mongoose');

const customdetailsSchema = new mongoose.Schema({
    fullname: { type: String, required: true },
    username: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: Number, required: true },
    accounttype: { type: String, required: true },
    initialAmount: { type: Number, required: true },

    password: { type: String, required: true },
    branch: { type: String, required: true },
    accountNumber: { type: Number },
    location: { type: String }
   
    
    

});

const Customer = mongoose.model("customdetails", customdetailsSchema);

module.exports = Customer;
