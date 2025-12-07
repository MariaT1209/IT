const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Grill = require('../models/Grill');
const User = require('../models/User');

router.get('/leaderboard', async (req, res) => {
  try {
    const topGrills = await Grill.find().sort({ score: -1 }).limit(3);
    res.json(topGrills);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.get('/', async (req, res) => {
  try {
    const grills = await Grill.find().sort({ date: -1 });
    res.json(grills);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    const newGrill = new Grill({
      user: req.user.id,
      pimpName: user.fullName,
      grillName: req.body.grillName,
      description: req.body.description,
      image: req.body.image,
      score: 0,
      likedBy: []
    });

    const grill = await newGrill.save();
    res.json(grill);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.put('/:id', auth, async (req, res) => {
    try {
        let grill = await Grill.findById(req.params.id);
        if (!grill) return res.status(404).json({ message: 'Grătar negăsit' });

        if (grill.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Nu ai permisiunea să editezi!' });
        }

        const { grillName, description, image } = req.body;
        if (grillName) grill.grillName = grillName;
        if (description) grill.description = description;
        if (image) grill.image = image;

        await grill.save();
        res.json(grill);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.put('/like/:id', auth, async (req, res) => {
    try {
        const grill = await Grill.findById(req.params.id);
        const user = await User.findById(req.user.id); 

        if (!grill) return res.status(404).json({ message: 'Grătar negăsit' });

        const isLiked = grill.likedBy.filter(like => like.toString() === req.user.id).length > 0;

        if (isLiked) {
            const removeIndex = grill.likedBy.map(like => like.toString()).indexOf(req.user.id);
            grill.likedBy.splice(removeIndex, 1);
            grill.score -= 1;

            user.miciBudget += 1;
        } else {
            if (user.miciBudget <= 0) {
                return res.status(400).json({ message: 'Nu mai ai mici! Ai cheltuit tot bugetul.' });
            }

            grill.likedBy.unshift(req.user.id);
            grill.score += 1;

            user.miciBudget -= 1;
        }

        await grill.save();
        await user.save();

        res.json({ 
            likedBy: grill.likedBy, 
            newScore: grill.score,
            newBudget: user.miciBudget 
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const grill = await Grill.findById(req.params.id);
    if (!grill) return res.status(404).json({ message: 'Grătar negăsit' });

    const requestUser = await User.findById(req.user.id);
    const isOwner = grill.user.toString() === req.user.id;
    const isAdmin = requestUser.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Nu ai permisiunea necesară!' });
    }

    await grill.deleteOne();
    res.json({ message: 'Grătar șters' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;