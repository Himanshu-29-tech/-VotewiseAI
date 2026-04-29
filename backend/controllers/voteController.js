import MockVote from '../models/MockVote.js';

export const submitVote = async (req, res) => {
  try {
    const { voterId, party, state } = req.body;

    if (!voterId || !party || !state) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Optional: Check if voterId has already voted
    const existingVote = await MockVote.findOne({ voterId });
    if (existingVote) {
      return res.status(400).json({ error: "This Voter ID has already cast a vote in the simulation." });
    }

    const newVote = new MockVote({
      voterId,
      party,
      state
    });

    await newVote.save();
    
    res.status(201).json({ message: "Vote cast successfully!", vote: newVote });
  } catch (error) {
    console.error("Error casting vote:", error);
    res.status(500).json({ error: "Failed to cast vote" });
  }
};

export const getVoteResults = async (req, res) => {
  try {
    // Simple aggregation to count votes per party
    const results = await MockVote.aggregate([
      { $group: { _id: "$party", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    res.status(200).json(results);
  } catch (error) {
    console.error("Error fetching vote results:", error);
    res.status(500).json({ error: "Failed to fetch results" });
  }
};
