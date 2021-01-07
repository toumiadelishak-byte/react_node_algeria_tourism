const router = require('express').Router();
const Site   = require('../models/Site');

router.get('/', async (req, res) => {
  try {
    const { wilaya, categorie, search, page = 1, limit = 12 } = req.query;
    const filter = {};
    if (wilaya)    filter.wilaya    = wilaya;
    if (categorie) filter.categorie = categorie;
    if (search)    filter.$text     = { $search: search };
    const sites = await Site.find(filter).skip((page-1)*limit).limit(+limit);
    const total = await Site.countDocuments(filter);
    res.json({ sites, total, pages: Math.ceil(total/limit) });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const site = await Site.findById(req.params.id);
    if (!site) return res.status(404).json({ message: 'Site non trouvé' });
    res.json(site);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const site = new Site(req.body);
    await site.save();
    res.status(201).json(site);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;
