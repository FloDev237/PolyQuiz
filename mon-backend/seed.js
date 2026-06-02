require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');
const connectDB = require('./config/db');

const questions = [
  {
    category: 'F1',
    text: 'Qui a remporté le championnat du monde de Formule 1 en 2023 ?',
    options: ['Lewis Hamilton', 'Max Verstappen', 'Fernando Alonso', 'Charles Leclerc'],
    correctAnswer: 'Max Verstappen'
  },
  {
    category: 'Moto GP',
    text: 'Quel pilote a le plus de titres en Moto GP ?',
    options: ['Valentino Rossi', 'Marc Márquez', 'Jorge Lorenzo', 'Casey Stoner'],
    correctAnswer: 'Valentino Rossi'
  },
  {
    category: 'NBA',
    text: 'Quel joueur a été élu MVP de la saison NBA 2022-2023 ?',
    options: ['Giannis Antetokounmpo', 'Nikola Jokić', 'Joel Embiid', 'Luka Dončić'],
    correctAnswer: 'Joel Embiid'
  },
  {
    category: 'Manga',
    text: 'Dans Naruto, quel est le nom du démon renard à neuf queues ?',
    options: ['Kurama', 'Gyūki', 'Shukaku', 'Matatabi'],
    correctAnswer: 'Kurama'
  },
  {
    category: 'F1',
    text: 'Quelle équipe a remporté le championnat constructeurs F1 2023 ?',
    options: ['Ferrari', 'Mercedes', 'Red Bull Racing', 'McLaren'],
    correctAnswer: 'Red Bull Racing'
  },
  {
    category: 'Moto GP',
    text: 'Sur quel circuit se déroule le Grand Prix de France Moto GP ?',
    options: ['Le Mans', 'Magny-Cours', 'Paul Ricard', 'Dijon-Prenois'],
    correctAnswer: 'Le Mans'
  },
  {
    category: 'NBA',
    text: 'Quelle équipe a gagné le titre NBA en 2023 ?',
    options: ['Golden State Warriors', 'Miami Heat', 'Denver Nuggets', 'Boston Celtics'],
    correctAnswer: 'Denver Nuggets'
  },
  {
    category: 'Manga',
    text: 'Quel est le pouvoir principal d’Eren Yeager dans L’Attaque des Titans ?',
    options: ['Titan Mâchoire', 'Titan Cuirassé', 'Titan Assaillant', 'Titan Colossal'],
    correctAnswer: 'Titan Assaillant'
  },
  {
    category: 'F1',
    text: 'Qui détient le record du plus grand nombre de pole positions en F1 ?',
    options: ['Ayrton Senna', 'Michael Schumacher', 'Lewis Hamilton', 'Sebastian Vettel'],
    correctAnswer: 'Lewis Hamilton'
  },
  {
    category: 'Manga',
    text: 'Dans Demon Slayer, quelle est la respiration utilisée par Tanjiro ?',
    options: ['Respiration de l’Eau', 'Respiration du Tonnerre', 'Respiration du Feu', 'Respiration du Vent'],
    correctAnswer: 'Respiration de l’Eau'
  }
];

const seedDB = async () => {
  try {
    await connectDB();
    await Question.deleteMany(); // purge
    await Question.insertMany(questions);
    console.log('✅ Base de données peuplée avec succès !');
    process.exit(0);
  } catch (err) {
    console.error(' Erreur lors du seeding:', err);
    process.exit(1);
  }
};

seedDB();