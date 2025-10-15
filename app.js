
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();


const app = express();
app.use(express.json());


const PORT = process.env.PORT || 1234;

mongoose.connect("mongodb+srv://laylakoeh62_db_user:UzgmnipKmd5MGSGC@cluster0.ywvsngw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const quoteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  author: String,
});

const Quote = mongoose.model('Quote', quoteSchema);

app.post('/api/quotes', async (req, res) => {
  try {
    console.log('Received POST data:', req.body); // Debug log
    const newQuote = {text:"love yourz", author:"j cole"};
    const savedQuote = await newQuote.save();
    res.status(201).json(savedQuote);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/quotes', async (req, res) => {
  const quotes = await Quote.find();
  res.json(quotes);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
