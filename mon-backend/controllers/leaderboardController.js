const User = require('../models/User');

exports.getLeaderboard = async (req, res) => {
  try {
    const topUsers = await User.find({}, 'pseudo bestScore') // seulement ces champs
      .sort({ bestScore: -1 })   // décroissant
      .limit(10);                // top 10
    res.json(topUsers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};