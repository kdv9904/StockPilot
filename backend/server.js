import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './data/db.js';
import userRoute from './routes/userRoute.js'
import bodyParser from 'body-parser';
import { errorHandler } from './middleware/errorMiddleware.js';
import cookieParser from 'cookie-parser';
import categoryRoute from './routes/category.js';
import supplierRoute from './routes/supplier.js';
import productRoute from './routes/product.js';
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config({});


const app= express();
const PORT = process.env.PORT || 4000;

app.use(cors({
  origin: 'http://localhost:5173', // allow requests from this origin
  credentials: true                // allow cookies and credentials (if needed)
}));
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(bodyParser.json()); 
app.use(cookieParser());

app.use('/api/users',userRoute)
app.use('/api/category',categoryRoute);
app.use('/api/supplier',supplierRoute);
app.use('/api/product',productRoute);
app.use("/api/orders", orderRoutes);


app.use("/",(req,res)=>{
    res.send("Home page");
})
app.use(errorHandler);
app.listen(PORT, ()=>{
    connectDB();
    console.log('app is running')
})