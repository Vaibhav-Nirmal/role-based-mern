const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Replace 'Role-Based-DB' at the end of the URL
    const conn = await mongoose.connect("mongodb://localhost:27017/Role-Based-DB");
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;