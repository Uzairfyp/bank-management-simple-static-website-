const express = require("express");
const router = express.Router();
const Account = require("../Models/Account");

// CREATE ACCOUNT
router.post("/create", async (req, res) => {
    try {
        const account = new Account(req.body);
        const savedAccount = await account.save();

        return res.status(201).json({
            message: "Account created successfully",
            account: savedAccount
        });
    } catch (error) {
        return res.status(500).json({
            message: "Error creating account",
            error: error.message
        });
    }
});

// LOGIN ACCOUNT
router.post("/login", async (req, res) => {
    try {
        const { accountNumber, pin } = req.body;

        const user = await Account.findOne({ accountNumber, pin });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid account number or pin"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
});

// CHECK BALANCE
router.get("/balance/:acc", async (req, res) => {
    try {
        const user = await Account.findOne({ accountNumber: req.params.acc });

        if (!user) {
            return res.status(404).json({ message: "Account not found" });
        }

        return res.status(200).json({ balance: user.balance });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

// DEPOSIT AMOUNT
router.post("/deposit", async (req, res) => {
    try {
        const { accountNumber, amount } = req.body;

        if (amount <= 0) {
            return res.status(400).json({ message: "Deposit amount must be greater than zero" });
        }

        const user = await Account.findOne({ accountNumber });
        if (!user) {
            return res.status(404).json({ message: "Account not found" });
        }

        user.balance += amount;
        await user.save();

        return res.status(200).json({
            message: `Deposited ${amount} successfully`,
            balance: user.balance
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});

// WITHDRAW AMOUNT
router.post("/withdraw", async (req, res) => {
    try {
        const { accountNumber, amount } = req.body;

        if (amount <= 0) {
            return res.status(400).json({ message: "Withdraw amount must be greater than zero" });
        }

        const user = await Account.findOne({ accountNumber });
        if (!user) {
            return res.status(404).json({ message: "Account not found" });
        }

        if (user.balance < amount) {
            return res.status(400).json({ message: "Insufficient balance" });
        }

        user.balance -= amount;
        await user.save();

        return res.status(200).json({
            message: `Withdrawn ${amount} successfully`,
            balance: user.balance
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});

module.exports = router;