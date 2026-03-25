# MongoDB Integration Setup

## 🚀 Quick Start with MongoDB

### Prerequisites
1. **Install MongoDB**: Make sure MongoDB is installed and running
   ```bash
   # Windows (using Chocolatey)
   choco install mongodb
   
   # macOS (using Homebrew)
   brew install mongodb-community
   
   # Ubuntu/Debian
   sudo apt-get install mongodb
   ```

2. **Start MongoDB Service**:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   # or
   mongod --dbpath /var/lib/mongodb
   ```

### Running the Application

#### Option 1: Using the Enhanced Startup Script
```bash
# Install MongoDB dependencies and start with MongoDB
npm run install:mongo
npm run start:mongo
```

#### Option 2: Manual Startup
```bash
# 1. Install dependencies
npm install

# 2. Start MongoDB (if not already running)
mongod

# 3. Start the server
npm run server
```

## 📊 Database Schema

### Collections Created:
- **`games`** - Game catalog and metadata
- **`gameSessions`** - Active game sessions with progress tracking
- **`gameScores`** - Completed game scores and statistics
- **`leaderboard`** - Global leaderboard entries
- **`rhythmPatterns`** - Rhythm Reactor beat patterns
- **`wordChallenges`** - Word Warrior vocabulary challenges
- **`worldLocations`** - World Explorer geographic data
- **`userStats`** - User performance analytics

### Data Persistence:
- ✅ **Game Sessions**: Persistent across server restarts
- ✅ **Score History**: Complete audit trail of all game scores
- ✅ **User Statistics**: Detailed performance metrics
- ✅ **Leaderboard**: Persistent global rankings
- ✅ **Game Content**: All patterns, challenges, and locations stored

## 🔧 Configuration

### Environment Variables (.env):
```env
MONGODB_URI=mongodb://localhost:27017/ecofriendly-games
MONGODB_DB_NAME=ecofriendly-games
PORT=4000
```

### MongoDB Connection:
- **Database**: `ecofriendly-games`
- **Default URI**: `mongodb://localhost:27017/ecofriendly-games`
- **Auto-indexing**: Optimized for game queries
- **Connection Pooling**: Built-in MongoDB connection management

## 🎯 API Endpoints

### Enhanced with MongoDB:

#### Game Sessions:
- `POST /api/sessions` - Create persistent session
- `GET /api/sessions/:sessionId` - Retrieve session data
- `PUT /api/sessions/:sessionId/score` - Update session progress
- `POST /api/sessions/:sessionId/end` - Complete and archive session

#### Game Data:
- `GET /api/rhythm-reactor/patterns` - Fetch patterns from DB
- `GET /api/word-warrior/challenges` - Fetch challenges from DB
- `GET /api/world-explorer/locations` - Fetch locations from DB

#### Statistics & Analytics:
- `GET /api/stats/:userId` - User performance metrics
- `GET /api/leaderboard/:gameType` - Game-specific rankings
- `GET /api/leaderboard` - Global leaderboard from DB

## 🚀 Features Enabled by MongoDB:

### Real-time Data:
- **Live Score Updates**: Scores persist immediately
- **Session Recovery**: Resume interrupted sessions
- **Cross-device Sync**: Same user data across devices
- **Historical Analytics**: Track improvement over time

### Performance:
- **Indexed Queries**: Optimized for game data lookups
- **Connection Pooling**: Handle multiple concurrent users
- **Caching**: Built-in MongoDB query cache
- **Scalability**: Ready for production deployment

### Data Integrity:
- **ACID Compliance**: MongoDB transaction support
- **Schema Validation**: Consistent data structure
- **Backup Ready**: Standard MongoDB backup procedures
- **Migration Support**: Easy database schema updates

## 🔍 Monitoring & Debugging

### MongoDB Logs:
```bash
# View MongoDB logs
tail -f /var/log/mongodb/mongod.log

# Monitor database operations
mongo --eval "db.runCommand({serverStatus: 1})"
```

### Performance Metrics:
- **Query Performance**: Built-in execution stats
- **Connection Health**: Active connection monitoring
- **Memory Usage**: Database memory optimization
- **Index Usage**: Query optimization insights

## 🚀 Production Deployment

### MongoDB Atlas (Cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecofriendly-games
```

### Docker Setup:
```dockerfile
FROM node:18
RUN npm install
EXPOSE 4000
CMD ["npm", "run", "start:mongo"]
```

### Environment-Specific Configs:
- **Development**: Local MongoDB with verbose logging
- **Staging**: MongoDB Atlas with test data
- **Production**: MongoDB Atlas with optimized indices

## 🎮 Benefits for Games:

### Rhythm Reactor:
- **Pattern Persistence**: Custom patterns saved to DB
- **Score History**: Track improvement over time
- **Session Recovery**: Resume interrupted games

### Word Warrior:
- **Vocabulary Management**: Dynamic word challenges
- **Progress Tracking**: User learning analytics
- **Adaptive Difficulty**: Based on performance history

### World Explorer:
- **Location Discovery**: New locations added dynamically
- **Exploration History**: Track user's geographic journey
- **Achievement System**: Persistent accomplishment tracking

## 🔒 Security Features:

### MongoDB Security:
- **Authentication**: Database user credentials
- **Authorization**: Role-based access control
- **Encryption**: TLS/SSL connection support
- **IP Whitelisting**: Restrict database access

### Data Privacy:
- **User Anonymization**: Optional privacy controls
- **Data Retention**: Configurable cleanup policies
- **GDPR Compliance**: User data management rights
- **Audit Logging**: Complete data access tracking

---

**🎉 Your Ecofriendly Games now have enterprise-grade database backend with MongoDB!**
