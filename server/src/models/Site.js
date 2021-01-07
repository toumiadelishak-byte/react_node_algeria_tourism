const mongoose = require('mongoose');

const SiteSchema = new mongoose.Schema({
  nom:          { type: String, required: true },
  wilaya:       { type: String, required: true },
  categorie:    { type: String, enum: ['historique','naturel','culturel','religieux','autre'] },
  description:  { type: String },
  images:       [String],
  coordonnees:  { lat: Number, lng: Number },
  note_moyenne: { type: Number, default: 0 },
  nb_avis:      { type: Number, default: 0 },
  adresse:      String,
  horaires:     String,
  tarif:        String,
  tags:         [String],
  createdAt:    { type: Date, default: Date.now }
});

SiteSchema.index({ nom: 'text', wilaya: 'text', description: 'text' });
module.exports = mongoose.model('Site', SiteSchema);
