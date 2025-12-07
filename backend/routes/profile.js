const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const User = require('../models/User');
const Grill = require('../models/Grill');

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ msg: 'Utilizator negăsit' });
    }

    const myGrills = await Grill.find({ creator: req.user.id }).sort({ createdAt: -1 });

    res.json({
      user,
      grills: myGrills
    });

  } catch (err) {
    console.error("Eroare Profil:", err.message);
    res.status(500).send('Eroare Server');
  }
});

module.exports = router;