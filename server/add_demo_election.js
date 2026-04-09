require('dotenv').config({ path: __dirname + '/.env' });
const mongoose = require('mongoose');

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

const Election = mongoose.model('Election', electionSchema);

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/votechain', {})
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Check if the demo election already exists
    const demoExists = await Election.findOne({ title: 'Student Council Election 2026 (Demo)' });
    
    if (!demoExists) {
      await Election.create({
        title: 'Student Council Election 2026 (Demo)',
        description: 'Demo Election for demonstrating the Blockchain Voting System capabilities.',
        status: 'active',
        candidates: [
          { id: 'd1', name: 'Alice Smith', party: 'Innovators Party', description: 'Tech-forward policies and campus modernization.', votes: 0 },
          { id: 'd2', name: 'Bob Jones', party: 'Student Voice', description: 'Advocating for student welfare and extracurricular funding.', votes: 0 },
          { id: 'd3', name: 'Charlie Brown', party: 'Green Campus', description: 'Focusing on sustainability and eco-friendly campus initiatives.', votes: 0 }
        ],
        totalVotes: 0
      });
      console.log('Demo election created successfully.');
    } else {
      console.log('Demo election already exists.');
    }
    
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('MongoDB error:', err);
    process.exit(1);
  });
