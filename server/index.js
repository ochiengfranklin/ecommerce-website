import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import connectDB from "./config/db.js";

const app = express();
const port = process.env.PORT || 5000;

connectDB();


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    
})