const router = require('express').Router();
const mongoose = require('mongoose');

const AvisSchema = new mongoose.Schema({
  site_id:  { type: mongoose.Schema.Types.ObjectId, ref: 'Site' },
  user_id:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  note:     { type: Number, min: 1, max: 5 },
  commentaire: String,
  createdAt: { type: Date, default: Date.now }
});
const Avis = mongoose.models.Avis || mongoose.model('Avis', AvisSchema);

router.get('/site/:siteId', async (req, res) => {
  try {
    const avis = await Avis.find({ site_id: req.params.siteId }).populate('user_id','nom');
    res.json(avis);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const avis = new Avis(req.body);
    await avis.save();
    res.status(201).json(avis);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;
