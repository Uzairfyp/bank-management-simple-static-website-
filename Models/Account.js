const mongoose = require("mongoose")

const accountSchema = new mongoose.Schema({
  name: String,
  accountNumber: Number,
  pin: Number,
  balance: Number
})

const Account = mongoose.model("Account", accountSchema)

module.exports = Account