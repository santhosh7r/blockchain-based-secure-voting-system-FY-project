# VoteChain Backend Setup Guide

This document provides instructions for setting up the VoteChain backend and blockchain components.

**Note:** The frontend application included in this project is a standalone Next.js app that does NOT require the backend to run. The backend files are provided for reference and for building the complete production system.

## Project Structure

```
votechain/
├── app/                 # Next.js Frontend (Standalone)
├── server/             # Express Backend
├── blockchain/         # Blockchain Implementation
└── BACKEND_SETUP.md    # This file
```

## Backend Components

### 1. Express Server (`server/server.js`)

A Node.js/Express backend for handling:
- User authentication and registration
- Election management
- Vote processing and recording
- Results management

**Dependencies:**
```bash
npm install express mongoose cors bcryptjs dotenv
```

**Environment Variables:**
Create a `.env` file in the root directory:
```
DATABASE_URL=mongodb://localhost:27017/votechain
JWT_SECRET=your_secret_key_here
PORT=5000
```

**Running the Server:**
```bash
node server/server.js
```

### 2. Blockchain Module (`blockchain/blockchain.js`)

A simplified blockchain implementation featuring:
- Block generation with Proof of Work
- Vote chain management
- Double-voting prevention
- Election result calculation
- Chain validation

**Features:**
- SHA-256 hashing for block security
- Configurable difficulty level for Proof of Work
- Tamper-proof vote recording
- Election-specific vote tracking

**Usage Example:**
```javascript
const { Blockchain } = require('./blockchain/blockchain');

const blockchain = new Blockchain(4); // difficulty: 4

// Add a vote
blockchain.addPendingVote({
  electionId: 'election_1',
  candidateId: 'candidate_1',
  voterHash: 'hash_of_voter_identity',
  timestamp: new Date()
});

// Mine pending votes
blockchain.minePendingVotes('miner_address');

// Get results
const results = blockchain.getElectionResults('election_1');
console.log(results);
```

## API Endpoints

### Authentication

**Register User**
```
POST /api/auth/register
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

**Login**
```
POST /api/auth/login
{
  "username": "string",
  "password": "string"
}
```

### Elections

**Get All Elections**
```
GET /api/elections
```

**Get Election Details**
```
GET /api/elections/:id
```

**Create Election (Admin)**
```
POST /api/elections
{
  "title": "string",
  "description": "string",
  "startDate": "ISO date",
  "endDate": "ISO date",
  "candidates": [
    {
      "id": "string",
      "name": "string",
      "party": "string",
      "description": "string"
    }
  ]
}
```

### Voting

**Cast Vote**
```
POST /api/votes
{
  "electionId": "string",
  "candidateId": "string",
  "voterHash": "string"
}
```

**Get Election Results**
```
GET /api/elections/:id/results
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  passwordHash: String,
  role: String ('voter' | 'admin'),
  createdAt: Date,
  lastLogin: Date
}
```

### Election Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  startDate: Date,
  endDate: Date,
  status: String ('upcoming' | 'active' | 'closed'),
  candidates: [
    {
      id: String,
      name: String,
      party: String,
      description: String,
      votes: Number
    }
  ],
  totalVotes: Number,
  createdAt: Date
}
```

### Vote Collection
```javascript
{
  _id: ObjectId,
  electionId: ObjectId,
  candidateId: String,
  voterHash: String,
  blockchainHash: String,
  timestamp: Date,
  verified: Boolean
}
```

## Security Considerations

1. **Password Security:**
   - Passwords are hashed using bcrypt with 10 salt rounds
   - Never store plain-text passwords

2. **Vote Privacy:**
   - Voter identity is hashed (not stored directly)
   - Blockchain records are immutable
   - Zero-knowledge proofs ensure privacy without revealing identity

3. **Double-Voting Prevention:**
   - Voterhashjust is checked before recording each vote
   - Blockchain verifies no duplicate votes exist

4. **Data Integrity:**
   - All votes are cryptographically hashed
   - Blockchain chain validation ensures tamper-proofing
   - Proof of Work prevents easy manipulation

## Deployment

### Using Docker

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server/server.js"]
```

Build and run:
```bash
docker build -t votechain-backend .
docker run -p 5000:5000 --env-file .env votechain-backend
```

### Using Production Services

1. **Database:** Use MongoDB Atlas or similar cloud service
2. **Hosting:** Deploy to AWS, Heroku, or Google Cloud
3. **Blockchain:** Consider Ethereum or Hyperledger Fabric for production

## Testing

```bash
# Install testing dependencies
npm install jest supertest

# Run tests
npm test
```

## Production Checklist

- [ ] Use HTTPS for all connections
- [ ] Implement rate limiting
- [ ] Add comprehensive logging
- [ ] Set up monitoring and alerts
- [ ] Regular security audits
- [ ] Backup strategies for blockchain
- [ ] Load testing and optimization
- [ ] Disaster recovery plan

## Support

For issues or questions about the backend implementation, please refer to:
- MongoDB Documentation: https://docs.mongodb.com/
- Express.js Documentation: https://expressjs.com/
- Blockchain Security Best Practices

## License

This project is provided as-is for educational and reference purposes.
