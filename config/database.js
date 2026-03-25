import { MongoClient, Db, Collection } from 'mongodb';

let db;
let client;

export async function connectToDatabase() {
  if (db) return db;

  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecofriendly-games';
    client = new MongoClient(uri);
    
    await client.connect();
    db = client.db(process.env.MONGODB_DB_NAME || 'ecofriendly-games');
    
    console.log('Connected to MongoDB successfully');
    return db;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized. Call connectToDatabase() first.');
  }
  return db;
}

export function getCollections() {
  const database = getDatabase();
  return {
    users: database.collection('users'),
    gameSessions: database.collection('gameSessions'),
    gameScores: database.collection('gameScores'),
    leaderboard: database.collection('leaderboard'),
    rhythmPatterns: database.collection('rhythmPatterns'),
    wordChallenges: database.collection('wordChallenges'),
    worldLocations: database.collection('worldLocations'),
    userStats: database.collection('userStats')
  };
}

export async function closeDatabaseConnection() {
  if (client) {
    await client.close();
    console.log('MongoDB connection closed');
  }
}
