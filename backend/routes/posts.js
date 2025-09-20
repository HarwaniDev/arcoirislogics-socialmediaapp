const express = require('express');
const {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
  likePost,
  addComment
} = require('../controllers/postController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, createPost);
router.get('/', getAllPosts);
router.put('/:postId', auth, updatePost);
router.delete('/:postId', auth, deletePost);
router.post('/:postId/like', auth, likePost);
router.post('/:postId/comments', auth, addComment);

module.exports = router;
