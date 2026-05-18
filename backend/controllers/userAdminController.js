const pool = require('../config/db');
const bcrypt = require('bcrypt');

const saltRounds = 10;

exports.listUsers = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id, full_name, email, phone, username, role, is_active, created_at FROM users ORDER BY id DESC');
    res.json({ users: rows });
  } catch (err) {
    console.error('List users error:', err);
    res.status(500).json({ error: 'Server error while listing users' });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { full_name, email, phone, username, password, confirm_password, role, is_active } = req.body;
    const normalizedRole = role === 'admin' ? 'admin' : 'student';
    const activeFlag = is_active === 0 || is_active === '0' ? 0 : 1;

    if (!full_name || !email || !username || !password || !confirm_password) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }
    if (password !== confirm_password) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }
    if (!['admin', 'student'].includes(normalizedRole)) {
      return res.status(400).json({ error: 'Role must be admin or student' });
    }

    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ? OR username = ?', [email, username]);
    if (existing.length) {
      return res.status(409).json({ error: 'Email or username already in use' });
    }

    const hashed = await bcrypt.hash(password, saltRounds);
    const [result] = await pool.execute(
      'INSERT INTO users (full_name, email, phone, username, password, role, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [full_name, email, phone || null, username, hashed, normalizedRole, activeFlag]
    );

    res.status(201).json({ message: 'User created successfully', id: result.insertId });
  } catch (err) {
    console.error('Create user error:', err);
    res.status(500).json({ error: 'Server error while creating user' });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const { full_name, email, phone, username, password, confirm_password, role, is_active } = req.body;
    const normalizedRole = role === 'admin' ? 'admin' : 'student';
    const activeFlag = is_active === 0 || is_active === '0' ? 0 : 1;

    if (!full_name || !email || !username || !normalizedRole) {
      return res.status(400).json({ error: 'Full name, email, username and role are required' });
    }
    if (!['admin', 'student'].includes(normalizedRole)) {
      return res.status(400).json({ error: 'Role must be admin or student' });
    }

    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE (email = ? OR username = ?) AND id != ?',
      [email, username, userId]
    );

    if (existing.length) {
      return res.status(409).json({ error: 'Email or username already in use by another user' });
    }

    let query = 'UPDATE users SET full_name = ?, email = ?, phone = ?, username = ?, role = ?, is_active = ?';
    const params = [full_name, email, phone || null, username, normalizedRole, activeFlag];

    if (password) {
      if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });
      if (!confirm_password || password !== confirm_password) return res.status(400).json({ error: 'Passwords do not match' });
      const hashed = await bcrypt.hash(password, saltRounds);
      query += ', password = ?';
      params.push(hashed);
    }

    query += ' WHERE id = ?';
    params.push(userId);

    const [result] = await pool.execute(query, params);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User updated successfully' });
  } catch (err) {
    console.error('Update user error:', err);
    res.status(500).json({ error: 'Server error while updating user' });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [userId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Delete user error:', err);
    res.status(500).json({ error: 'Server error while deleting user' });
  }
};
