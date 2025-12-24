// express ko import kar rahe hain
const express = require("express");

// mongoose ko import kar rahe hain
const mongoose = require("mongoose");

// express app create
const app = express();

// JSON data read karne ke liye
app.use(express.json());
  
mongoose.connect("mongodb://127.0.0.1:27017/usermanagement")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.use("/api/users", require("./routes/userRoutes"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
