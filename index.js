import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded());

app.listen(PORT, async () => {
  console.log(`server started at ${PORT}`);
  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch (error) {
    console.error("database connection failed :", error);
    process.exit(1);
  }
});
