const mongoose = require("mongoose");

mongoose.connect('mongodb://127.0.0.1:27017/devsharma01', {
  useNewUrlParser: true, 
  useUnifiedTopology: true
})
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("Connection error", err));

// User schema definition
const userSchema = mongoose.Schema({
    name: String,
    username: String,
    email: String
});

// Model for user
module.exports = mongoose.model("User", userSchema);
