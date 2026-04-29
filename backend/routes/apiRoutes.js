import express from 'express';
import { handleChat } from '../controllers/chatController.js';
import { getFaqs } from '../controllers/faqController.js';
import { submitVote, getVoteResults } from '../controllers/voteController.js';

const router = express.Router();

router.post('/chat', handleChat);
router.get('/faqs', getFaqs);
router.post('/vote', submitVote);
router.get('/vote/results', getVoteResults);

export default router;
