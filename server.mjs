import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToDatabase, getCollections, closeDatabaseConnection } from './config/database.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// --- Initialize Database Connection ---
let collections;

// Initialize database connection
async function initializeDatabase() {
  try {
    await connectToDatabase();
    collections = getCollections();
    
    // Initialize default data if collections are empty
    await initializeDefaultData();
  } catch (error) {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  }
}

// Initialize default data
async function initializeDefaultData() {
  try {
    // Only initialize if collections are available
    if (!collections) return;
    
    // Check if games collection exists and has data
    const gamesCount = await collections.games?.countDocuments() || 0;
    if (gamesCount === 0) {
      await collections.games.insertMany(games);
      console.log('Inserted default games data');
    }

    // Check if leaderboard collection exists and has data
    const leaderboardCount = await collections.leaderboard?.countDocuments() || 0;
    if (leaderboardCount === 0) {
      await collections.leaderboard.insertMany(leaderboard);
      console.log('Inserted default leaderboard data');
    }

    // Check if rhythm patterns collection exists and has data
    const patternsCount = await collections.rhythmPatterns?.countDocuments() || 0;
    if (patternsCount === 0) {
      await collections.rhythmPatterns.insertMany(rhythmPatterns);
      console.log('Inserted default rhythm patterns');
    }

    // Check if word challenges collection exists and has data
    const challengesCount = await collections.wordChallenges?.countDocuments() || 0;
    if (challengesCount === 0) {
      await collections.wordChallenges.insertMany(wordChallenges);
      console.log('Inserted default word challenges');
    }

    // Check if world locations collection exists and has data
    const locationsCount = await collections.worldLocations?.countDocuments() || 0;
    if (locationsCount === 0) {
      await collections.worldLocations.insertMany(worldLocations);
      console.log('Inserted default world locations');
    }
  } catch (error) {
    console.error('Error initializing default data:', error);
  }
}

// --- Game data (mirrors frontend content) ---

const games = [
  {
    id: 1,
    slug: 'memory-maze',
    title: 'Memory Maze',
    category: 'Educational',
    players: '1.2K',
    rating: 4.8,
  },
  {
    id: 2,
    slug: 'number-rush',
    title: 'Number Rush',
    category: 'Educational',
    players: '2.5K',
    rating: 4.9,
  },
  {
    id: 3,
    slug: 'world-explorer',
    title: 'World Explorer',
    category: 'Educational',
    players: '1.8K',
    rating: 4.7,
  },
  {
    id: 4,
    slug: 'word-warrior',
    title: 'Word Warrior',
    category: 'Educational',
    players: '3.1K',
    rating: 4.9,
  },
  {
    id: 5,
    slug: 'logic-legends',
    title: 'Logic Legends',
    category: 'Educational',
    players: '1.6K',
    rating: 4.8,
  },
  {
    id: 6,
    slug: 'rhythm-reactor',
    title: 'Rhythm Reactor',
    category: 'Fun',
    players: '4.2K',
    rating: 5.0,
  },
  {
    id: 7,
    slug: 'color-chaos',
    title: 'Color Chaos',
    category: 'Fun',
    players: '3.7K',
    rating: 4.9,
  },
];

// --- Game-specific data ---

// Rhythm Reactor beat patterns and songs
const rhythmPatterns = [
  {
    id: 1,
    difficulty: 'easy',
    bpm: 120,
    name: 'Eco Beat',
    pattern: [1, 0, 1, 0, 1, 1, 0, 1],
    duration: 8,
    scoreMultiplier: 1.0
  },
  {
    id: 2,
    difficulty: 'medium',
    bpm: 140,
    name: 'Nature Flow',
    pattern: [1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1],
    duration: 12,
    scoreMultiplier: 1.5
  },
  {
    id: 3,
    difficulty: 'hard',
    bpm: 160,
    name: 'Planet Pulse',
    pattern: [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0],
    duration: 16,
    scoreMultiplier: 2.0
  }
];

// Word Warrior vocabulary and challenges
const wordChallenges = [
  {
    id: 1,
    difficulty: 'easy',
    category: 'environment',
    word: 'sustainable',
    definition: 'Able to be maintained at a certain rate or level without depleting natural resources',
    options: ['renewable', 'sustainable', 'eco-friendly', 'green'],
    hints: ['Related to long-term environmental balance']
  },
  {
    id: 2,
    difficulty: 'medium',
    category: 'science',
    word: 'photosynthesis',
    definition: 'The process by which green plants use sunlight to synthesize foods from carbon dioxide and water',
    options: ['respiration', 'photosynthesis', 'transpiration', 'germination'],
    hints: ['How plants make their food']
  },
  {
    id: 3,
    difficulty: 'hard',
    category: 'geography',
    word: 'biodiversity',
    definition: 'The variety of life in the world or in a particular habitat or ecosystem',
    options: ['ecosystem', 'biodiversity', 'habitat', 'environment'],
    hints: ['Biological variety and variability']
  }
];

// World Explorer locations and geography data
const worldLocations = [
  {
    id: 1,
    name: 'Amazon Rainforest',
    country: 'Brazil',
    continent: 'South America',
    coordinates: { lat: -3.4653, lng: -62.2159 },
    funFact: 'The Amazon produces 20% of the world\'s oxygen',
    difficulty: 'easy',
    landmarks: ['Amazon River', 'Manaus'],
    questions: [
      {
        question: 'Which continent is the Amazon Rainforest in?',
        options: ['Africa', 'South America', 'Asia', 'Australia'],
        correct: 1
      }
    ]
  },
  {
    id: 2,
    name: 'Great Barrier Reef',
    country: 'Australia',
    continent: 'Oceania',
    coordinates: { lat: -18.2871, lng: 147.6992 },
    funFact: 'The world\'s largest coral reef system visible from space',
    difficulty: 'medium',
    landmarks: ['Cairns', 'Queensland'],
    questions: [
      {
        question: 'What type of ecosystem is the Great Barrier Reef?',
        options: ['Forest', 'Desert', 'Coral Reef', 'Tundra'],
        correct: 2
      }
    ]
  },
  {
    id: 3,
    name: 'Mount Everest',
    country: 'Nepal/China',
    continent: 'Asia',
    coordinates: { lat: 27.9881, lng: 86.9250 },
    funFact: 'The highest mountain on Earth at 8,848 meters above sea level',
    difficulty: 'hard',
    landmarks: ['Himalayas', 'Kathmandu'],
    questions: [
      {
        question: 'What is the approximate height of Mount Everest?',
        options: ['6,848m', '7,848m', '8,848m', '9,848m'],
        correct: 2
      }
    ]
  }
];

// Game sessions storage - now using MongoDB
// let gameSessions = new Map();
// let gameScores = [];

// Helper functions
function generateSessionId() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

function calculateRhythmScore(pattern, userInput, timingAccuracy, combo) {
  let correctHits = 0;
  const patternLength = pattern.length;
  
  for (let i = 0; i < Math.min(pattern.length, userInput.length); i++) {
    if (pattern[i] === userInput[i]) {
      correctHits++;
    }
  }
  
  const accuracy = correctHits / patternLength;
  const baseScore = Math.round(accuracy * 1000);
  const timingBonus = Math.round(timingAccuracy * 500);
  const comboBonus = Math.round(combo * 50);
  
  return baseScore + timingBonus + comboBonus;
}

function calculateWordScore(difficulty, timeTaken, hintsUsed) {
  const difficultyMultiplier = { easy: 1, medium: 1.5, hard: 2 };
  const baseScore = 500 * difficultyMultiplier[difficulty];
  const timeBonus = Math.max(0, Math.round((30 - timeTaken) * 10));
  const hintPenalty = hintsUsed * 100;
  
  return Math.max(0, baseScore + timeBonus - hintPenalty);
}

function calculateExplorerScore(locationsVisited, questionsCorrect, timeBonus) {
  const locationScore = locationsVisited * 200;
  const questionScore = questionsCorrect * 300;
  return locationScore + questionScore + timeBonus;
}

const modesByGame = {
  'memory-maze': ['survival', 'time-trial'],
  'number-rush': ['survival', 'time-trial', 'nightmare'],
  'world-explorer': ['survival'],
  'word-warrior': ['time-trial', 'nightmare'],
  'logic-legends': ['nightmare'],
  'rhythm-reactor': ['survival', 'time-trial'],
  'color-chaos': ['time-trial', 'nightmare'],
};

const modeInfo = {
  survival: {
    key: 'survival',
    title: 'Survival Mode',
    description:
      'Endure endless waves with 3 lives. Collect power-ups and survive as long as possible!',
    difficulty: 'Medium',
  },
  'time-trial': {
    key: 'time-trial',
    title: 'Time Trial Mode',
    description:
      'Race against the clock! Complete challenges before time runs out for maximum scores.',
    difficulty: 'Hard',
  },
  nightmare: {
    key: 'nightmare',
    title: 'Nightmare Mode',
    description:
      'Ultimate challenge with permadeath. Only the most skilled players survive this extreme difficulty!',
    difficulty: 'Extreme',
  },
};

// Simple in-memory leaderboard
let leaderboard = [
  { rank: 1, name: 'EcoWarrior01', score: 9820, country: 'India' },
  { rank: 2, name: 'GreenGuardian', score: 9650, country: 'Canada' },
  { rank: 3, name: 'PlanetProtector', score: 9485, country: 'Germany' },
  { rank: 4, name: 'RecycleRider', score: 9300, country: 'Brazil' },
  { rank: 5, name: 'SolarSeeker', score: 9215, country: 'Japan' },
  { rank: 6, name: 'WaterSaver', score: 9100, country: 'Kenya' },
  { rank: 7, name: 'CarbonCutter', score: 8990, country: 'Australia' },
  { rank: 8, name: 'ForestFriend', score: 8875, country: 'Norway' },
  { rank: 9, name: 'ZeroWasteHero', score: 8760, country: 'USA' },
  { rank: 10, name: 'EarthAlly', score: 8640, country: 'UK' },
];

// --- Routes ---

// All games (for library)
app.get('/api/games', (req, res) => {
  res.json(games);
});

// Single game by slug
app.get('/api/games/:slug', (req, res) => {
  const game = games.find((g) => g.slug === req.params.slug);
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }
  res.json(game);
});

// Games by mode
app.get('/api/modes/:mode', (req, res) => {
  const modeKey = req.params.mode;
  const info = modeInfo[modeKey];
  if (!info) {
    return res.status(404).json({ error: 'Mode not found' });
  }

  const gamesForMode = games.filter((game) =>
    (modesByGame[game.slug] || []).includes(modeKey),
  );

  res.json({
    mode: info,
    games: gamesForMode,
  });
});

// Leaderboard: get current entries
app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboard);
});

// Leaderboard: submit a new score
app.post('/api/leaderboard', (req, res) => {
  const { name, score, country } = req.body || {};
  if (!name || typeof score !== 'number' || !country) {
    return res.status(400).json({ error: 'name, score, and country are required' });
  }

  leaderboard.push({ rank: 0, name, score, country });
  leaderboard.sort((a, b) => b.score - a.score);
  leaderboard = leaderboard.map((entry, index) => ({
    ...entry,
    rank: index + 1,
  })).slice(0, 50);

  res.status(201).json({ message: 'Score submitted', leaderboard });
});

// --- Game Session Management ---

// Create new game session
app.post('/api/sessions', async (req, res) => {
  try {
    const { gameType, userId, difficulty = 'easy' } = req.body || {};
    
    if (!gameType || !userId) {
      return res.status(400).json({ error: 'gameType and userId are required' });
    }

    const sessionId = generateSessionId();
    const session = {
      id: sessionId,
      gameType,
      userId,
      difficulty,
      startTime: new Date().toISOString(),
      score: 0,
      status: 'active',
      data: {}
    };

    await collections.gameSessions.insertOne(session);
    res.status(201).json({ sessionId, session });
  } catch (error) {
    console.error('Error creating session:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get session details
app.get('/api/sessions/:sessionId', async (req, res) => {
  try {
    const session = await collections.gameSessions.findOne({ id: req.params.sessionId });
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }
    res.json(session);
  } catch (error) {
    console.error('Error getting session:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update session score
app.put('/api/sessions/:sessionId/score', async (req, res) => {
  try {
    const session = await collections.gameSessions.findOne({ id: req.params.sessionId });
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const { score, data } = req.body || {};
    const updateData = {};
    
    if (typeof score === 'number') {
      updateData.score = score;
    }
    if (data) {
      updateData.data = { ...session.data, ...data };
    }

    await collections.gameSessions.updateOne(
      { id: req.params.sessionId },
      { $set: updateData }
    );

    const updatedSession = await collections.gameSessions.findOne({ id: req.params.sessionId });
    res.json({ message: 'Session updated', session: updatedSession });
  } catch (error) {
    console.error('Error updating session:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// End session
app.post('/api/sessions/:sessionId/end', async (req, res) => {
  try {
    const session = await collections.gameSessions.findOne({ id: req.params.sessionId });
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const updateData = {
      status: 'completed',
      endTime: new Date().toISOString()
    };

    await collections.gameSessions.updateOne(
      { id: req.params.sessionId },
      { $set: updateData }
    );

    // Store final score
    const finalScore = {
      sessionId: req.params.sessionId,
      gameType: session.gameType,
      userId: session.userId,
      score: session.score,
      difficulty: session.difficulty,
      completedAt: updateData.endTime
    };

    await collections.gameScores.insertOne(finalScore);

    const updatedSession = await collections.gameSessions.findOne({ id: req.params.sessionId });
    res.json({ message: 'Session completed', session: updatedSession });
  } catch (error) {
    console.error('Error ending session:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// --- Rhythm Reactor Endpoints ---

// Get rhythm patterns
app.get('/api/rhythm-reactor/patterns', async (req, res) => {
  try {
    const { difficulty } = req.query;
    
    // If collections are not available, return fallback data
    if (!collections) {
      const fallbackPatterns = [
        {
          id: 1,
          difficulty: 'easy',
          bpm: 120,
          name: 'Basic Beat',
          pattern: [1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1],
          duration: 16,
          scoreMultiplier: 1
        },
        {
          id: 2,
          difficulty: 'easy',
          bpm: 100,
          name: 'Slow Groove',
          pattern: [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 0, 0],
          duration: 16,
          scoreMultiplier: 1.2
        },
        {
          id: 3,
          difficulty: 'medium',
          bpm: 140,
          name: 'Medium Rhythm',
          pattern: [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0],
          duration: 16,
          scoreMultiplier: 1.5
        }
      ];
      
      let filteredPatterns = fallbackPatterns;
      if (difficulty && difficulty !== 'all') {
        filteredPatterns = fallbackPatterns.filter(p => p.difficulty === difficulty);
      }
      
      return res.json(filteredPatterns);
    }
    
    let query = {};
    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty;
    }
    
    const patterns = await collections.rhythmPatterns.find(query).toArray();
    res.json(patterns);
  } catch (error) {
    console.error('Error fetching rhythm patterns:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Submit rhythm performance
app.post('/api/rhythm-reactor/performance', async (req, res) => {
  try {
    const { sessionId, patternId, userInput, timingAccuracy, combo } = req.body || {};
    
    if (!sessionId || !patternId || !userInput) {
      return res.status(400).json({ error: 'sessionId, patternId, and userInput are required' });
    }

    const pattern = await collections.rhythmPatterns.findOne({ id: patternId });
    if (!pattern) {
      return res.status(404).json({ error: 'Pattern not found' });
    }

    const score = calculateRhythmScore(pattern.pattern, userInput, timingAccuracy || 0.8, combo || 0);
    const accuracy = userInput.filter((hit, i) => i < pattern.pattern.length && hit === pattern.pattern[i]).length / pattern.pattern.length;

    res.json({
      score,
      accuracy: Math.round(accuracy * 100),
      perfectHits: userInput.filter((hit, i) => i < pattern.pattern.length && hit === pattern.pattern[i]).length,
      message: accuracy >= 0.9 ? 'Perfect!' : accuracy >= 0.7 ? 'Great job!' : 'Keep practicing!'
    });
  } catch (error) {
    console.error('Error submitting rhythm performance:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// --- Word Warrior Endpoints ---

// Get word challenges
app.get('/api/word-warrior/challenges', async (req, res) => {
  try {
    const { difficulty, category } = req.query;
    
    let query = {};
    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty;
    }
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    const challenges = await collections.wordChallenges.find(query).toArray();
    res.json(challenges);
  } catch (error) {
    console.error('Error fetching word challenges:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get specific challenge
app.get('/api/word-warrior/challenges/:challengeId', async (req, res) => {
  try {
    const challenge = await collections.wordChallenges.findOne({ id: parseInt(req.params.challengeId) });
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    // Don't send the correct answer in options
    const response = {
      ...challenge,
      correctAnswer: challenge.word
    };
    delete response.word;
    
    res.json(response);
  } catch (error) {
    console.error('Error fetching word challenge:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Submit word answer
app.post('/api/word-warrior/answer', async (req, res) => {
  try {
    const { sessionId, challengeId, userAnswer, timeTaken, hintsUsed = 0 } = req.body || {};
    
    if (!sessionId || !challengeId || !userAnswer) {
      return res.status(400).json({ error: 'sessionId, challengeId, and userAnswer are required' });
    }

    const challenge = await collections.wordChallenges.findOne({ id: challengeId });
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }

    const isCorrect = userAnswer.toLowerCase() === challenge.word.toLowerCase();
    const score = isCorrect ? calculateWordScore(challenge.difficulty, timeTaken || 30, hintsUsed) : 0;

    res.json({
      correct: isCorrect,
      score,
      correctAnswer: challenge.word,
      definition: challenge.definition,
      message: isCorrect ? 'Excellent! You got it right!' : `Not quite. The correct answer was: ${challenge.word}`
    });
  } catch (error) {
    console.error('Error submitting word answer:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// --- World Explorer Endpoints ---

// Get world locations
app.get('/api/world-explorer/locations', async (req, res) => {
  try {
    const { difficulty, continent } = req.query;
    
    let query = {};
    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty;
    }
    
    if (continent && continent !== 'all') {
      query.continent = { $regex: new RegExp(continent, 'i') };
    }
    
    const locations = await collections.worldLocations.find(query).toArray();
    res.json(locations);
  } catch (error) {
    console.error('Error fetching world locations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get specific location
app.get('/api/world-explorer/locations/:locationId', async (req, res) => {
  try {
    const location = await collections.worldLocations.findOne({ id: parseInt(req.params.locationId) });
    if (!location) {
      return res.status(404).json({ error: 'Location not found' });
    }
    res.json(location);
  } catch (error) {
    console.error('Error fetching world location:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Submit exploration answer
app.post('/api/world-explorer/explore', async (req, res) => {
  try {
    const { sessionId, locationId, questionIndex, userAnswer } = req.body || {};
    
    if (!sessionId || !locationId || questionIndex === undefined || !userAnswer) {
      return res.status(400).json({ error: 'sessionId, locationId, questionIndex, and userAnswer are required' });
    }

    const location = await collections.worldLocations.findOne({ id: locationId });
    if (!location) {
      return res.status(404).json({ error: 'Location not found' });
    }

    const question = location.questions[questionIndex];
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }

    const isCorrect = userAnswer === question.correct;
    const score = isCorrect ? 300 : 0;

    res.json({
      correct: isCorrect,
      score,
      correctAnswer: question.correct,
      explanation: location.funFact,
      message: isCorrect ? 'Correct! Great exploration!' : `Not quite. The correct answer was: ${question.options[question.correct]}`
    });
  } catch (error) {
    console.error('Error submitting exploration answer:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Complete exploration session
app.post('/api/world-explorer/complete', async (req, res) => {
  try {
    const { sessionId, locationsVisited, questionsCorrect, timeBonus = 0 } = req.body || {};
    
    if (!sessionId || locationsVisited === undefined || questionsCorrect === undefined) {
      return res.status(400).json({ error: 'sessionId, locationsVisited, and questionsCorrect are required' });
    }

    const score = calculateExplorerScore(locationsVisited, questionsCorrect, timeBonus);

    res.json({
      score,
      locationsVisited,
      questionsCorrect,
      accuracy: questionsCorrect > 0 ? Math.round((questionsCorrect / locationsVisited) * 100) : 0,
      message: `Exploration complete! You scored ${score} points!`
    });
  } catch (error) {
    console.error('Error completing exploration session:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// --- Game Statistics ---

// Get user game statistics
app.get('/api/stats/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;
    const userScores = await collections.gameScores.find({ userId }).toArray();
    
    const stats = {
      totalGames: userScores.length,
      averageScore: userScores.length > 0 ? Math.round(userScores.reduce((sum, s) => sum + s.score, 0) / userScores.length) : 0,
      highScore: userScores.length > 0 ? Math.max(...userScores.map(s => s.score)) : 0,
      gamesByType: userScores.reduce((acc, score) => {
        acc[score.gameType] = (acc[score.gameType] || 0) + 1;
        return acc;
      }, {})
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Error fetching user stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get game-specific leaderboard
app.get('/api/leaderboard/:gameType', async (req, res) => {
  try {
    const gameType = req.params.gameType;
    const gameScoresFiltered = await collections.gameScores.find({ gameType }).toArray();
    
    const gameLeaderboard = gameScoresFiltered
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((score, index) => ({
        rank: index + 1,
        userId: score.userId,
        score: score.score,
        difficulty: score.difficulty,
        completedAt: score.completedAt
      }));
    
    res.json(gameLeaderboard);
  } catch (error) {
    console.error('Error fetching game leaderboard:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Leaderboard: get current entries
app.get('/api/leaderboard', async (req, res) => {
  try {
    const leaderboardData = await collections.leaderboard.find({}).sort({ rank: 1 }).toArray();
    res.json(leaderboardData);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Leaderboard: submit a new score
app.post('/api/leaderboard', async (req, res) => {
  try {
    const { name, score, country } = req.body || {};
    if (!name || typeof score !== 'number' || !country) {
      return res.status(400).json({ error: 'name, score, and country are required' });
    }

    const newEntry = { rank: 0, name, score, country };
    await collections.leaderboard.insertOne(newEntry);

    // Update ranks
    const allEntries = await collections.leaderboard.find({}).sort({ score: -1 }).toArray();
    const updatedLeaderboard = allEntries.map((entry, index) => ({
      ...entry,
      rank: index + 1
    })).slice(0, 50);

    // Update all entries with new ranks
    for (const entry of updatedLeaderboard) {
      await collections.leaderboard.updateOne(
        { _id: entry._id },
        { $set: { rank: entry.rank } }
      );
    }

    res.status(201).json({ message: 'Score submitted', leaderboard: updatedLeaderboard });
  } catch (error) {
    console.error('Error submitting leaderboard score:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// --- Player Profile Endpoints ---

// Get player statistics
app.get('/api/player/stats/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Get user's game sessions
    const sessions = await collections.gameSessions.find({ userId }).toArray();
    
    // Get user's scores
    const scores = await collections.gameScores.find({ userId }).toArray();
    
    // Calculate stats
    const totalGamesPlayed = sessions.length;
    const totalScore = scores.reduce((sum, score) => sum + (score.score || 0), 0);
    const averageScore = totalGamesPlayed > 0 ? totalScore / totalGamesPlayed : 0;
    const bestScore = scores.length > 0 ? Math.max(...scores.map(s => s.score || 0)) : 0;
    const gamesWon = sessions.filter(session => session.data?.result === 'win').length;
    const playTime = sessions.reduce((sum, session) => {
      if (session.startTime && session.endTime) {
        return sum + (new Date(session.endTime) - new Date(session.startTime));
      }
      return sum;
    }, 0);
    
    // Game-specific stats
    const gameStats = {};
    sessions.forEach(session => {
      const gameType = session.gameType;
      if (!gameStats[gameType]) {
        gameStats[gameType] = {
          gamesPlayed: 0,
          bestScore: 0,
          averageScore: 0,
          totalPlayTime: 0,
          scores: []
        };
      }
      gameStats[gameType].gamesPlayed++;
      gameStats[gameType].scores.push(session.score || 0);
      if (session.score > gameStats[gameType].bestScore) {
        gameStats[gameType].bestScore = session.score || 0;
      }
    });
    
    // Calculate averages for each game
    Object.keys(gameStats).forEach(gameType => {
      const stats = gameStats[gameType];
      stats.averageScore = stats.scores.reduce((sum, score) => sum + score, 0) / stats.scores.length;
      delete stats.scores;
    });
    
    // Recent games
    const recentGames = sessions
      .sort((a, b) => new Date(b.startTime) - new Date(a.startTime))
      .slice(0, 10)
      .map(session => ({
        gameName: session.gameType,
        score: session.score || 0,
        playedAt: session.startTime,
        duration: session.endTime ? new Date(session.endTime) - new Date(session.startTime) : 0,
        result: session.data?.result || 'draw'
      }));
    
    // Calculate level and experience
    let experience = totalScore;
    let level = 1;
    while (experience >= level * 100) {
      experience -= level * 100;
      level++;
    }
    
    // Check achievements
    const achievements = [
      {
        id: 'first_game',
        name: 'First Steps',
        description: 'Play your first game',
        icon: '🎮',
        unlocked: totalGamesPlayed > 0,
        unlockedAt: totalGamesPlayed > 0 ? sessions[0]?.startTime : undefined
      },
      {
        id: 'score_100',
        name: 'Century',
        description: 'Score 100 points in any game',
        icon: '💯',
        unlocked: bestScore >= 100,
        unlockedAt: bestScore >= 100 ? scores.find(s => s.score >= 100)?.timestamp : undefined
      },
      {
        id: 'explorer',
        name: 'World Explorer',
        description: 'Complete World Explorer',
        icon: '🌍',
        unlocked: sessions.some(s => s.gameType === 'world-explorer' && s.data?.completed),
        unlockedAt: sessions.find(s => s.gameType === 'world-explorer' && s.data?.completed)?.startTime
      },
      {
        id: 'speed_demon',
        name: 'Speed Demon',
        description: 'Complete a game in under 2 minutes',
        icon: '⚡',
        unlocked: sessions.some(s => {
          if (s.startTime && s.endTime) {
            const duration = new Date(s.endTime) - new Date(s.startTime);
            return duration < 120000; // 2 minutes in milliseconds
          }
          return false;
        }),
        unlockedAt: sessions.find(s => {
          if (s.startTime && s.endTime) {
            const duration = new Date(s.endTime) - new Date(s.startTime);
            return duration < 120000;
          }
          return false;
        })?.startTime
      }
    ];
    
    const playerStats = {
      totalGamesPlayed,
      totalScore,
      averageScore,
      bestScore,
      gamesWon,
      playTime,
      favoriteGame: Object.keys(gameStats).length > 0 ? 
        Object.entries(gameStats).reduce((a, b) => a[1].gamesPlayed > b[1].gamesPlayed ? a : b)[0] : 'None',
      level,
      experience,
      achievements,
      recentGames,
      gameStats
    };
    
    res.json(playerStats);
  } catch (error) {
    console.error('Error fetching player stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update player stats (called when a game is completed)
app.post('/api/player/stats/:userId/update', async (req, res) => {
  try {
    const { userId } = req.params;
    const { gameType, score, duration, result, sessionData } = req.body || {};
    
    // Create game score record
    const scoreRecord = {
      userId,
      gameType,
      score,
      timestamp: new Date(),
      duration,
      result
    };
    
    await collections.gameScores.insertOne(scoreRecord);
    
    // Update user stats
    await collections.userStats.updateOne(
      { userId },
      { 
        $set: { 
          lastPlayed: new Date(),
          totalGames: (await collections.userStats.findOne({ userId }))?.totalGames + 1 || 1
        },
        $inc: { 
          totalScore: score || 0,
          totalPlayTime: duration || 0
        }
      },
      { upsert: true }
    );
    
    res.json({ message: 'Stats updated successfully' });
  } catch (error) {
    console.error('Error updating player stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Initialize server and database
async function startServer() {
  try {
    await initializeDatabase();
    
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend API running on http://localhost:${PORT}`);
      console.log('MongoDB connected successfully');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await closeDatabaseConnection();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('Shutting down gracefully...');
  await closeDatabaseConnection();
  process.exit(0);
});

// Start the server
startServer();

