const express = require('express');
const {
  getConversations,
  getMessages,
  sendMessage
} = require('../controllers/messageController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/conversations', auth, getConversations);
router.get('/:conversationId', auth, getMessages);
router.post('/send', auth, sendMessage);

module.exports = router;
