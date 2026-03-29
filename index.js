// import express from 'express';
// import bodyParser from 'body-parser';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// import userRoute from './routes/userRoute.js';
// import cors from 'cors';


// const app = express();
// app.use(bodyParser.json());
// app.use(cors());
// dotenv.config();

// const PORT = process.env.PORT || 8000;
// const MONGOURL = process.env.MONGO_URI;


// mongoose.connect(MONGOURL)
// .then(() => {
//     console.log("Connected to MongoDB");
//     app.listen(PORT, () => {
//         console.log(`Server is running on port ${PORT}`);
//     });
// })
// .catch((error) => {
//     console.error("Error connecting to MongoDB:", error);
// });

// app.use('/api', userRoute);


import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoute from "./routes/userRoute.js";
import cors from "cors";

const app = express();

// Middleware
app.use(bodyParser.json());
// app.use(cors());


app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://client-iota-five-79.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// Load env variables
dotenv.config();

// Routes
app.use("/api", userRoute);

// PORT & Mongo URL
const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URI;

// Check if Mongo URL exists
if (!MONGOURL) {
  console.error("❌ MONGO_URI is not defined in environment variables");
  process.exit(1);
}

// Connect to MongoDB & Start Server
mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Error connecting to MongoDB:", error);
    process.exit(1);
  });
