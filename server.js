import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import AuthRoutes from './routes/authRoutes.js';


dotenv.config(); // Load environment variables from .env file

const app = express(); //express() creates an Express application object
const port = process.env.PORT //3000

// Middleware to parse JSON from frontend, express.json() allows Express to automatically parse incoming JSON in the request body.
app.use(express.json()); 
app.use(cors());

//MongoDB connection 
mongoose.connect("mongodb://localhost:27017/myAppDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

//Routes
app.use("/api/auth", AuthRoutes)

// Example GET endpoint (typically GET uses req.query, not req.body, but kept for parity)
app.get('/', (req, res) => {
  res.send('Server is running');
});


// Starts the server and listens for incoming requests on the specified port
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`); 
});

