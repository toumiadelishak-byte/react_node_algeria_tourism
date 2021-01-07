const router = require('express').Router();
const mongoose = require('mongoose');

const HotelSchema = new mongoose.Schema({
  nom: String, wilaya: String, etoiles: Number,
  prix_min: Number, prix_max: Number,
  amenites: [String], images: [String],
  note: { type: Number, default: 0 }
});
const Hotel = mongoose.models.Hotel || mongoose.model('Hotel', HotelSchema);

router.get('/', async (req, res) => {
  try {
    const hotels = await Hotel.find(req.query.wilaya ? { wilaya: req.query.wilaya } : {});
    res.json(hotels);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
