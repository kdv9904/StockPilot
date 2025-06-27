import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './data/db.js';

dotenv.config({});


const app= express();
const PORT = process.env.PORT || 4000;

app.listen(PORT, ()=>{
    connectDB();
    console.log('app is running')
})