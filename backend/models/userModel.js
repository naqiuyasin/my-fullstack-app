const db = require('../config/db');

// User model
const User = {
    create: (userData) => {
        return new Promise((resolve, reject) => {
            const query = 'INSERT INTO users (full_name, email, phone, username, password, created_at) VALUES (?, ?, ?, ?, ?, ?)';
            const values = [userData.full_name, userData.email, userData.phone, userData.username, userData.password, new Date()];
            db.query(query, values, (error, results) => {
                if (error) {
                    return reject(error);
                }
                resolve(results);
            });
        });
    },

    findByEmail: (email) => {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM users WHERE email = ?';
            db.query(query, [email], (error, results) => {
                if (error) {
                    return reject(error);
                }
                resolve(results[0]);
            });
        });
    },

    findByUsername: (username) => {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM users WHERE username = ?';
            db.query(query, [username], (error, results) => {
                if (error) {
                    return reject(error);
                }
                resolve(results[0]);
            });
        });
    }
};

module.exports = User;