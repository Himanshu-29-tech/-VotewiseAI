import mongoose from 'mongoose';

const mockVoteSchema = new mongoose.Schema({
  voterId: { type: String, required: true },
  party: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  state: { type: String, required: true }
});

export default mongoose.model('MockVote', mockVoteSchema);
