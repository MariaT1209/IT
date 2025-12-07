const express = require('express');
const router = express.Router();
const Grill = require('../models/Grill'); 
const User = require('../models/User'); 
const authMiddleware = require('../middleware/auth'); 

router.post('/', authMiddleware, async (req, res) => {
  const { name, description, imageUrl } = req.body;
  try {
    const newGrill = new Grill({
      name,
      description,
      creator: req.user.id, 
      imageUrl 
    });
    const grill = await newGrill.save();
    res.status(201).json(grill); 
  } catch (err) {
    console.error("Eroare la adăugarea grătarului:", err.message);
    res.status(500).send('Eroare la adăugarea grătarului.');
  }
});

router.get('/leaderboard', async (req, res) => {
  try {
    const leaderboard = await Grill.find()
      .sort({ rating: -1 }) 
      .limit(3) 
      .populate('creator', 'username'); 
    res.json(leaderboard);
  } catch (err) {
    console.error("Eroare la preluarea Leaderboard-ului:", err.message);
    res.status(500).send('Eroare la preluarea Leaderboard-ului.');
  }
});

router.get('/', async (req, res) => {
  const { search, sortBy } = req.query; 

  const query = {};
  if (search) {
    query.$or = [
      { name: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') }
    ];
  }

  let sortOptions = { createdAt: -1 }; 
  if (sortBy === 'rating') {
    sortOptions = { rating: -1 }; 
  }

  try {
    const grills = await Grill.find(query)
      .sort(sortOptions)
      .populate('creator', 'username') 
      .limit(20); 
    res.json(grills);
  } catch (err) {
    console.error("Eroare la preluarea grătarelor:", err.message);
    res.status(500).send('Eroare la preluarea grătarelor.');
  }
});

router.post('/like/:grillId', authMiddleware, async (req, res) => {
  try {
    const grill = await Grill.findById(req.params.grillId);
    const user = await User.findById(req.user.id); 

    if (!grill || !user) {
      return res.status(404).json({ msg: 'Resursă negăsită.' });
    }

    const hasLiked = user.likedGrills.some(id => id.toString() === grill.id);

    if (hasLiked) {
      grill.rating -= 1;
      user.likedGrills.pull(grill.id); 

    } else {
      if (user.miciAvailable <= 0) {
        return res.status(403).json({ msg: 'Ai epuizat toți MICII disponibili pentru votare!' });
      }

      grill.rating += 1;
      user.likedGrills.push(grill.id); 
      user.miciAvailable -= 1; 
    }

    await grill.save();
    await user.save();

    res.json({ 
      rating: grill.rating, 
      isLiked: !hasLiked, 
      miciAvailable: user.miciAvailable 
    });

  } catch (err) {
    console.error("Eroare la votare:", err.message);
    res.status(500).send('Eroare la votare.');
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const grill = await Grill.findById(req.params.id);

    if (!grill) {
      return res.status(404).json({ msg: 'Grătarul nu a fost găsit.' });
    }

    const isCreator = grill.creator.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';
    
    if (!isAdmin && !isCreator) {
        return res.status(403).json({ msg: 'Nu ești autorizat să ștergi această postare.' });
    }

    await User.updateMany(
      { likedGrills: grill._id },
      { $pull: { likedGrills: grill._id } }
    );

    await Grill.deleteOne({ _id: req.params.id });
    res.json({ msg: 'Grătar șters cu succes.' });

  } catch (err) {
    console.error("Eroare la ștergerea grătarului:", err.message);
    res.status(500).send('Eroare la ștergerea grătarului.');
  }
});

module.exports = router;