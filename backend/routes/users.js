const express = require('express');
const {
  getProfile,
  updateProfile,
  followUser
} = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/profile/:userId?', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.post('/follow/:userId', auth, followUser);

module.exports = router;
