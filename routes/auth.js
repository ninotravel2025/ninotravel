var express = require('express');
var router = express.Router();
const User = require('../models/user.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET
// login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required' });
  }

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false,  error: 'Invalid credentials' });

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ success: false,  error: 'Invalid credentials' });

    // Generate token
    const token = jwt.sign({ 
      id: user._id, 
      role: user.role,
      email: user.email
    }, JWT_SECRET, { expiresIn: '1d' });

    res.json({ success: false,  message: 'logged in successfully', data: {token, user: { email: user.email, phone: user.phone }} });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Register
router.post('/register', async (req, res) => {
  const { email, phone, password, country } = req.body;

  if (!email || !phone || !password) {
    return res.status(400).json({ error: 'email, phone and password are required' });
  }

  // Email validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false,  error: 'Email already registered' });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const user = new User({
      email,
      phone,
      password: hashedPassword,
      country,
      role: 'user',
    });

    await user.save();
    res.status(201).json({ success: true, message: 'User registered successfully' });

  } catch (err) {
    res.status(500).json({ success: false,  error: err.message });
  }
});


module.exports = router;
