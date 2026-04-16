import express from 'express'
import cors from 'cors';
import { config } from 'dotenv';
import path from 'path';
import connectDB from './config/db.js';
import authRouter from './routes/authRoute.js';
import invoiceRoute from './routes/invoiceRoute.js';
// import aiRouter from './routes/aiRoute.js';


config({ path: './.env' });

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
connectDB();


// all routes
app.use('/api/v1/user', authRouter)
app.use('/api/v1/invoice', invoiceRoute)
// app.use('/api/v1/ai', aiRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
