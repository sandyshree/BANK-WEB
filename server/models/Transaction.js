    const mongoose = require("mongoose");

    const transactionSchema = new mongoose.Schema({
        fromAccount: Number,
        toAccount: Number,
        amount: Number,
        type: String,
        date: {
            type: Date,
            default: Date.now
        },
        status: String
    });

    module.exports = mongoose.model("transactiondb", transactionSchema);