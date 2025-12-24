const mongoose = require("mongoose");

// user ka structure
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

// model export
module.exports = mongoose.model("User", userSchema);
