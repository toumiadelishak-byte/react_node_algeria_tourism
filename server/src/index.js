const express = require('express');
const cors    = require('cors');
const dotenv  = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth',    require('./routes/auth'));
app.use('/api/sites',   require('./routes/sites'));
app.use('/api/wilayas', require('./routes/wilayas'));
app.use('/api/hotels',  require('./routes/hotels'));
app.use('/api/avis',    require('./routes/avis'));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/algeria_tourism')
  .then(() => {
    console.log('MongoDB connecté');
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Serveur démarré sur le port ${process.env.PORT || 5000}`));
  })
  .catch(err => console.error('Erreur MongoDB:', err));
