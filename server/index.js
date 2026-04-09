require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Blockchain } = require('../blockchain/blockchain');

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());

// --- Blockchain Setup ---
const blockchainFilePath = path.join(__dirname, 'blockchain.json');
let voteChain = new Blockchain();

if (fs.existsSync(blockchainFilePath)) {
  const data = JSON.parse(fs.readFileSync(blockchainFilePath, 'utf-8'));
  if (data && data.length > 0) {
    voteChain.chain = data;
  }
}

function saveBlockchain() {
  fs.writeFileSync(blockchainFilePath, JSON.stringify(voteChain.chain, null, 2));
}

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/votechain', {
}).then(async () => {
  console.log('Connected to MongoDB');
  await seedElections();
}).catch(err => console.error('MongoDB error:', err));

// --- Schemas ---
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String }, // Made optional if we want to rely primarily on aadhaar/mobile, but keeping it
  aadhaarHash: { type: String, required: true, unique: true }, // Store as hash
  mobile: { type: String, required: true },
  dob: { type: Date, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: 'voter' }
});

const electionSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: { type: String, default: 'active' },
  candidates: [{
    id: String,
    name: String,
    party: String,
    description: String,
    votes: { type: Number, default: 0 }
  }],
  totalVotes: { type: Number, default: 0 }
});

const voteSchema = new mongoose.Schema({
  electionId: String,
  candidateId: String,
  voterHash: String,
  blockchainHash: String
});

const User = mongoose.model('User', userSchema);
const Election = mongoose.model('Election', electionSchema);
const Vote = mongoose.model('Vote', voteSchema);

// --- Initial Seed ---
async function seedElections() {
  const count = await Election.countDocuments();
  if (count === 0) {
    await Election.create({
      title: 'Tamil Nadu Legislative Assembly Election 2026',
      description: 'Official Digital Ballot for the 2026 State Assembly Elections',
      candidates: [
        { id: 'c1', name: 'Dravida Munnetra Kazhagam', party: 'DMK', description: 'Rationalism, Social Justice, and Dravidian Identity.', votes: 0 },
        { id: 'c2', name: 'All India Anna Dravida Munnetra Kazhagam', party: 'AIADMK', description: 'Social Welfare, Progress, and State Autonomy.', votes: 0 },
        { id: 'c3', name: 'Bharatiya Janata Party', party: 'BJP', description: 'National Security, Development, and Cultural Integrity.', votes: 0 },
        { id: 'c4', name: 'Indian National Congress', party: 'INC', description: 'Secularism, Inclusive Growth, and Democratic Values.', votes: 0 },
        { id: 'c5', name: 'Pattali Makkal Katchi', party: 'PMK', description: 'Farmers Rights, Social Equity, and Rural Development.', votes: 0 },
        { id: 'c6', name: 'Naam Tamilar Katchi', party: 'NTK', description: 'Tamil Nationalism, Ecological Conservation, and Self-Sufficiency.', votes: 0 },
        { id: 'c7', name: 'Makkal Needhi Maiam', party: 'MNM', description: 'Centrist Reforms, Corruption-Free Governance, and Transparency.', votes: 0 },
        { id: 'c8', name: 'Desiya Murpokku Dravida Kazhagam', party: 'DMDK', description: 'Progressive Reforms, Youth Empowerment, and Social Justice.', votes: 0 },
        { id: 'c9', name: 'Viduthalai Chiruthaigal Katchi', party: 'VCK', description: 'Egalitarianism, Human Rights, and Social Liberation.', votes: 0 },
        { id: 'c10', name: 'Marumalarchi Dravida Munnetra Kazhagam', party: 'MDMK', description: 'Revival of Dravidian Ideology and Regional Development.', votes: 0 },
        { id: 'c11', name: 'Tamilaga Vettri Kazhagam', party: 'TVK', description: 'People-First Governance and Revolutionary Progress.', votes: 0 },
      ],
      totalVotes: 0
    });
    console.log('Elections seeded with Official 2026 Party Registry');
  }
}

// --- APIs ---

app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, dob, aadhaar, mobile, password } = req.body;
    
    // Server side validation
    if (!/^\d{12}$/.test(aadhaar)) return res.status(400).json({ error: 'Aadhaar must be exactly 12 digits.' });
    if (!/^\d{10}$/.test(mobile)) return res.status(400).json({ error: 'Mobile must be exactly 10 digits.' });
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      return res.status(400).json({ error: 'Password must be at least 8 characters with letters and numbers.' });
    }
    
    // Age Validation
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    if (age < 18) {
      return res.status(400).json({ error: 'You must be at least 18 years old to register.' });
    }

    const aadhaarHash = crypto.createHash('sha256').update(aadhaar).digest('hex');

    let existingAdhaar = await User.findOne({ aadhaarHash });
    if (existingAdhaar) return res.status(400).json({ error: 'Aadhaar already registered' });
    
    let existingMobile = await User.findOne({ mobile });
    if (existingMobile) return res.status(400).json({ error: 'Mobile number already registered' });
    
    const username = fullName; 

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ 
      username: username,
      aadhaarHash, 
      mobile, 
      dob: birthDate, 
      passwordHash, 
      role: 'voter' 
    });
    
    user.username = aadhaar; // We use aadhaar as username for login!

    await user.save();
    
    res.status(201).json({ user: { id: user._id, username: fullName, role: user.role, hasVoted: false } });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({error: 'Identifier already exists in database.'})
    res.status(500).json({ error: 'Registration failed: ' + err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { aadhaar, password } = req.body;
    const user = await User.findOne({ username: aadhaar });
    
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const hasVoted = (await Vote.countDocuments({ voterHash: user.aadhaarHash })) > 0;
    
    res.json({ user: { id: user._id, username: aadhaar, role: user.role, hasVoted } });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/elections', async (req, res) => {
  try {
    const elections = await Election.find();
    
    const formattedElections = elections.map(e => ({
      id: e._id.toString(),
      title: e.title,
      description: e.description,
      status: e.status,
      candidates: e.candidates,
      totalVotes: e.totalVotes
    }));
    
    res.json(formattedElections);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch elections' });
  }
});

app.post('/api/vote', async (req, res) => {
  try {
    const { electionId, candidateId, userId } = req.body; // userId is aadhaar
    
    const user = await User.findOne({ username: userId });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const voterHash = user.aadhaarHash;
    
    // Check double vote correctly with hashed aadhaar
    const existing = await Vote.findOne({ electionId, voterHash: voterHash });
    if (existing) return res.status(400).json({ error: 'Already voted' });
    
    // Add to blockchain
    voteChain.addPendingVote({
      electionId,
      candidateId,
      voterHash: voterHash, // using internal aadhaarHash
      timestamp: new Date()
    });
    
    const newBlock = voteChain.minePendingVotes('server_miner');
    saveBlockchain();
    
    // Update DB
    const vote = new Vote({ electionId, candidateId, voterHash: voterHash, blockchainHash: newBlock.hash });
    await vote.save();
    
    await Election.findByIdAndUpdate(
      electionId,
      { $inc: { 'candidates.$[elem].votes': 1, 'totalVotes': 1 } },
      { arrayFilters: [{ 'elem.id': candidateId }] }
    );
    
    res.json({ success: true, block: newBlock });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Vote failed' });
  }
});

app.get('/api/results', async (req, res) => {
  try {
    const { electionId } = req.query;
    if (!electionId) return res.status(400).json({ error: 'Missing electionId' });
    
    const election = await Election.findById(electionId);
    if (!election) return res.status(404).json({ error: 'Election not found' });
    
    const results = [...election.candidates].sort((a, b) => b.votes - a.votes);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: 'Failed' });
  }
});

app.get('/api/blockchain', (req, res) => {
  res.json(voteChain.chain);
});

app.post('/api/blockchain/add', (req, res) => {
  res.json({ message: 'Not implemented, use /api/vote instead' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
