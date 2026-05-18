const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const saltRounds = 10;
const jwtSecret = process.env.JWT_SECRET || 'changeme';
const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '1h';

exports.register = async (req, res) => {
  try {
    const { full_name, email, phone, username, password, confirm_password } = req.body;
    
    console.log('Register request received:', { full_name, email, username, phone });
    
    if (!full_name || !email || !username || !password || !confirm_password) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }
    if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });
    if (password !== confirm_password) return res.status(400).json({ error: 'Passwords do not match' });

    // Check duplicates
    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ? OR username = ?', [email, username]);
    if (existing.length) return res.status(409).json({ error: 'Email or username already in use' });

    const hashed = await bcrypt.hash(password, saltRounds);
    const result = await pool.execute(
      'INSERT INTO users (full_name, email, phone, username, password, role, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [full_name, email, phone || null, username, hashed, 'student', 1]
    );
    
    console.log('User registered successfully:', { id: result[0].insertId, email, username });
    res.status(201).json({ message: 'Registration successful' });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('Login request received:', { email });
    
    if (!email || !password) return res.status(400).json({ error: 'Provide email and password' });

    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
    if (!rows.length) return res.status(401).json({ error: 'Invalid credentials' });

    const user = rows[0];
    if (user.is_active === 0) {
      return res.status(403).json({ error: 'Account is disabled. Contact administrator.' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const payload = { id: user.id, role: user.role };
    const token = jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiresIn });

    console.log('User logged in successfully:', { id: user.id, email, role: user.role });
    
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        username: user.username,
        role: user.role,
        is_active: Boolean(user.is_active)
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
};