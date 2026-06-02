const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Fonction pour générer un token
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, pseudo: user.pseudo },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );
};

// Login : reçoit { pseudo } dans le body
exports.login = async (req, res) => {
  try {
    let { pseudo } = req.body;
    if (!pseudo) return res.status(400).json({ message: 'Pseudo requis' });

    pseudo = pseudo.trim().toLowerCase();

    // Vérifier si l'utilisateur existe
    let user = await User.findOne({ pseudo });
    if (!user) {
      // Création automatique (score par défaut = 0)
      user = await User.create({ pseudo });
    }

    // Générer le token
    const token = generateToken(user);

    res.json({
      message: 'Authentification réussie',
      token,
      user: { id: user._id, pseudo: user.pseudo, bestScore: user.bestScore }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};