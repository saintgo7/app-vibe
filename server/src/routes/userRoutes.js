import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  followUser,
  getFollowers,
  getFollowing,
  searchUsers,
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/search', protect, searchUsers);

router
  .route('/:id')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

router.post('/:id/follow', protect, followUser);
router.get('/:id/followers', protect, getFollowers);
router.get('/:id/following', protect, getFollowing);

export default router;
