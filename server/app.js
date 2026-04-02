const express = require('express');
const mongoose = require('mongoose');
const customerdb = require('./models/CustomerDetails');
const transactiondb = require("./models/Transaction");
const cors = require("cors");

const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");

const app = express();

app.use(express.json());
app.use(cors());

app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

mongoose.connect("mongodb://127.0.0.1:27017/customerdb");


// =======================
// PASSPORT (USER LOGIN ONLY)
// =======================
passport.use(new LocalStrategy(
    async (username, password, done) => {
        try {
            const user = await customerdb.findOne({ username });

            if (!user) return done(null, false);

            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) return done(null, false);

            return done(null, user);

        } catch (err) {
            return done(err);
        }
    }
));

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    const user = await customerdb.findById(id);
    done(null, user);
});


// =======================
// INSERT (HASH PASSWORD)
// =======================
app.post("/insert", async (req, res) => {
    try {

        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const newCustomer = new customerdb({
            fullname: req.body.fullname,
            username: req.body.username,
            email: req.body.email,
            mobile: req.body.mobile,
            accounttype: req.body.accounttype,
            initialAmount: Number(req.body.initialAmount),
            password: hashedPassword, // 🔐 correct
            location: req.body.location,
            accountNumber: req.body.accountNumber,
            branch: req.body.branch
        });

        await newCustomer.save();

        

        res.send("Inserted Successfully");

    } catch (err) {
        console.log(err);
        res.status(500).send("Error inserting data");
    }
});



// USER LOGIN (PASSPORT)

app.post("/login", passport.authenticate("local"), (req, res) => {
    res.json({
        status: "success",
        user: req.user
    });
});



// ADMIN LOGIN (NORMAL)
app.post("/adminlogin", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "admin123") {
        res.send("success");
    } else {
        res.status(401).send("fail");
    }
});


// READ DATA (NO AUTH)

app.get("/read", async (req, res) => {
    try {
        const result = await customerdb.find();
        res.send(result);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching data");
    }
});



// OTHER ROUTES SAME


app.get("/user/:id", async (req, res) => {
    const user = await customerdb.findById(req.params.id);
    res.json(user);
});

app.delete("/delete/:id", async (req, res) => {
    await customerdb.findByIdAndDelete(req.params.id);
    res.json("Deleted Successfully");
});

app.put("/update/:id", async (req, res) => {
    await customerdb.findByIdAndUpdate(req.params.id, {
        initialAmount: req.body.initialAmount
    });
    res.json("Updated Successfully");
});







// =======================
// VIEW TRANSACTIONS API ✅ ADD THIS
// =======================
app.get("/transactions/:accountNumber", async (req, res) => {
    try {
        const acc = Number(req.params.accountNumber);

        const data = await transactiondb.find({
            $or: [
                { fromAccount: acc },
                { toAccount: acc }
            ]
        });

        res.json(data);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching transactions");
    }
});

// =======================
// TRANSFER MONEY (ONLY ONE VERSION KEEP) ✅
// =======================
app.post("/transfer", async (req, res) => {
    const { fromId, toAccountNumber, amount } = req.body;

    try {
        const sender = await customerdb.findById(fromId);
        const receiver = await customerdb.findOne({ accountNumber: toAccountNumber });

        if (!receiver) return res.send("Receiver not found");

        if (sender.initialAmount < amount) {
            return res.send("Insufficient balance");
        }

        // 💸 balance update
        sender.initialAmount -= amount;
        receiver.initialAmount += amount;

        await sender.save();
        await receiver.save();

        // 🔥 SAVE TRANSACTION
        await transactiondb.create({
            fromAccount: Number(sender.accountNumber),
            toAccount: Number(receiver.accountNumber),
            amount: amount,
            type: "debit",
            status: "success"
        });

        await transactiondb.create({
            fromAccount: Number(sender.accountNumber),
            toAccount: Number(receiver.accountNumber),
            amount: amount,
            type: "credit",
            status: "success"
        });

        res.send("Transfer successful");

    } catch (err) {
        console.log(err);
        res.status(500).send("Error in transfer");
    }
});

//Deposit//

app.post("/deposit", async (req,res)=>{
    const{amount,userId}=req.body

    const user= await customerdb.findById(userId)
    if(!user){
        return res.send("User not found");
    }
    if(!amount  || amount <= 0){
        return res.send("Invalid amount")
    }
   
   user.initialAmount += amount;
   await user.save();

   await transactiondb.create({
     fromAccount:user.accountNumber,
     toAccount: user.accountNumber,
     amount:amount,
     type: "credit",
     status:"success"
   })
    res.send("Amount Deposited Successfully");
})


app.listen(8001, () => {
    console.log("Server running on port 8001");
});