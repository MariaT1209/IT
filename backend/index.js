const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config(); 

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());

app.use(express.json({ limit: '50mb' })); 

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Conectat la MongoDB!'))
  .catch(err => console.error('❌ Eroare conexiune DB:', err));

app.use('/api/auth', require('./routes/auth')); 
app.use('/api/grills', require('./routes/grills')); 
app.use('/api/profile', require('./routes/profile'));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});