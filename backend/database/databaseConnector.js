const mongoose = require('mongoose');

const ConnectDatabase = async () => {
  try {
    const uri = process.env.CONNECTION_URL;
    if (!uri) {
      throw new Error("MongoDB CONNECTION_URL is undefined. Check your .env file.");
    }
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Database connected successfully");
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = { ConnectDatabase };
