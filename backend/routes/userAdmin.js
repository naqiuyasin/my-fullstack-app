const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  listUsers,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userAdminController');

router.get('/', auth, listUsers);
router.post('/', auth, createUser);
router.put('/:id', auth, updateUser);
router.delete('/:id', auth, deleteUser);

module.exports = router;
