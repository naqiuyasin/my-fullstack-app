const User = require('../models/userModel');
const db = require('../config/db');

//Get Search User
exports.getUsers = async (req, res) => {
  try {
    const search = req.query.search || '';

    const sql = `
      SELECT *
      FROM users
      WHERE
        name LIKE ?
        OR email LIKE ?
        OR phone LIKE ?
        OR role LIKE ?
        OR status LIKE ?
      ORDER BY id DESC
    `;

    const keyword = `%${search}%`;

    const [rows] = await db.query(sql, [
      keyword,
      keyword,
      keyword,
      keyword,
      keyword
    ]);

    res.json(rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Server Error'
    });
  }
};

// Get user profile information
const getUserProfile = async (req, res) => {
    try {
        const userId = req.user.id; // Assuming user ID is stored in the JWT token
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            full_name: user.full_name,
            email: user.email,
            phone: user.phone,
            username: user.username,
            created_at: user.created_at,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getUserProfile,
};