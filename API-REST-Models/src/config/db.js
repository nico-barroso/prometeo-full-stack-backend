const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Conectado correctamente a MongoDB 🚂");
  } catch (error) {
    console.log("Error conectando con");
  }
};

module.exports = connectDB;
