const userRoutes = require('./routes/userRoutes');

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// middleware to read JSON
app.use(express.json());

const path = require('path');

// serve static files
app.use(express.static(path.join(__dirname, 'public')));


// test route
app.use('/api/users', userRoutes);
app.get('/', (req, res) => {
    res.send('Server is running');
});

app.use('/api/users', userRoutes);


// connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });
})
.catch((error) => {
    console.log('MongoDB connection failed');
    console.log(error);
});
