const User = require('../models/User');

exports.updateScore = async (req, res) => {
  try {
    // L'utilisateur est attaché par le middleware (req.user)
    const userId = req.user.id;
    const { newScore } = req.body;

    if (typeof newScore !== 'number' || newScore < 0) {
      return res.status(400).json({ message: 'Score invalide' });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });

    // Mise à jour uniquement si le nouveau score est strictement supérieur
    if (newScore > user.bestScore) {
      user.bestScore = newScore;
      await user.save();
      return res.json({ message: 'Score mis à jour', bestScore: user.bestScore });
    } else {
      return res.json({ message: 'Le score n\'est pas un record', bestScore: user.bestScore });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};