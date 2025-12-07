const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User'); 

const JWT_SECRET = 'secretul_tau_super_secret_pimp'; 
const GOOGLE_CLIENT_ID = "CLIENT_ID-UL_TAU_AICI.apps.googleusercontent.com"; // <--- PUNE CLIENT ID-UL TĂU AICI
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

router.post('/register', async (req, res) => {
  const { fullName, email, password, telephone } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Te rugăm să completezi toate câmpurile obligatorii.' });
  }

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'Acest e-mail este deja folosit.' });
    }

    user = new User({
      fullName,
      email,
      telephone,
      password
    });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    const payload = { user: { id: user.id, role: user.role } };
    jwt.sign(payload, JWT_SECRET, { expiresIn: 360000 }, (err, token) => {
      if (err) throw err;
      res.status(201).json({ token });
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Eroare de server');
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Te rugăm să introduci email și parolă.' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Date de autentificare invalide.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Date de autentificare invalide.' });
    }

    const payload = { user: { id: user.id, role: user.role } };
    jwt.sign(payload, JWT_SECRET, { expiresIn: 360000 }, (err, token) => {
      if (err) throw err;
      res.json({
        token,
        user: { id: user._id, name: user.fullName, email: user.email, role: user.role }
      });
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Eroare de server');
  }
});

router.post('/google-login', async (req, res) => {
    const { token } = req.body;

    try {
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: GOOGLE_CLIENT_ID,
        });
        
        const { name, email } = ticket.getPayload();

        let user = await User.findOne({ email });

        if (user) {
            const payload = { user: { id: user.id, role: user.role } };
            jwt.sign(payload, JWT_SECRET, { expiresIn: 360000 }, (err, jwtToken) => {
                if (err) throw err;
                res.json({
                    token: jwtToken,
                    user: { id: user._id, name: user.fullName, email: user.email, role: user.role }
                });
            });
        } else {
            const randomPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(randomPassword, salt);

            user = new User({
                fullName: name,
                email: email,
                password: hashedPassword,
                role: 'user'
            });

            await user.save();

            const payload = { user: { id: user.id, role: user.role } };
            jwt.sign(payload, JWT_SECRET, { expiresIn: 360000 }, (err, jwtToken) => {
                if (err) throw err;
                res.status(201).json({
                    token: jwtToken,
                    user: { id: user._id, name: user.fullName, email: user.email, role: user.role }
                });
            });
        }

    } catch (err) {
        console.error("Google Auth Error:", err);
        res.status(400).json({ message: 'Token Google invalid sau expirat.' });
    }
});

module.exports = router;