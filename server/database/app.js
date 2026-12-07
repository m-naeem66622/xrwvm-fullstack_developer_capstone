const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3030;
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: false }));

const dataDir = path.join(__dirname, 'data');
const reviewsData = JSON.parse(fs.readFileSync(path.join(dataDir, 'reviews.json'), 'utf8'));
const dealershipsData = JSON.parse(fs.readFileSync(path.join(dataDir, 'dealerships.json'), 'utf8'));
const Reviews = require('./review');
const Dealerships = require('./dealership');

mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/dealershipsDB')
  .then(async () => {
    if (await Reviews.countDocuments() === 0) {
      await Reviews.insertMany(reviewsData.reviews || []);
    }
    if (await Dealerships.countDocuments() === 0) {
      await Dealerships.insertMany(dealershipsData.dealerships || []);
    }
    console.log('MongoDB connected; seed data initialized only for empty collections');
  })
  .catch(err => console.error('MongoDB connection/seed error:', err.message));

app.get('/', (_req, res) => res.send('Welcome to the Mongoose API'));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/fetchReviews', async (_req, res) => {
  try { res.json(await Reviews.find().lean()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/fetchReviews/dealer/:id', async (req, res) => {
  try { res.json(await Reviews.find({ dealership: Number(req.params.id) }).lean()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/fetchDealers', async (_req, res) => {
  try { res.json(await Dealerships.find().lean()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/fetchDealers/:state', async (req, res) => {
  try {
    const state = decodeURIComponent(req.params.state);
    const filter = state.toLowerCase() === 'all' ? {} : { state: new RegExp(`^${state}$`, 'i') };
    res.json(await Dealerships.find(filter).lean());
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/fetchDealer/:id', async (req, res) => {
  try {
    const dealer = await Dealerships.findOne({ id: Number(req.params.id) }).lean();
    if (!dealer) return res.status(404).json({ error: 'Dealer not found' });
    res.json(dealer);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/insert_review', async (req, res) => {
  try {
    const data = req.body;
    const latest = await Reviews.findOne().sort({ id: -1 }).lean();
    const review = await Reviews.create({
      id: (latest?.id || 0) + 1,
      name: data.name,
      dealership: Number(data.dealership),
      review: data.review,
      purchase: Boolean(data.purchase),
      purchase_date: data.purchase_date,
      car_make: data.car_make,
      car_model: data.car_model,
      car_year: Number(data.car_year),
      sentiment: data.sentiment || 'neutral'
    });
    res.status(201).json(review);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.listen(port, '0.0.0.0', () => console.log(`Server is running on http://localhost:${port}`));
