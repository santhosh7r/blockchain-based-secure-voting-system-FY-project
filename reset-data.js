const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const MONGO_URI = 'mongodb://localhost:27017/voting-system'; // default used in repo
const BLOCKCHAIN_FILE = path.join(__dirname, 'blockchain.json');

async function resetSystem() {
  console.log('--- REBOOTING SYSTEM INFRASTRUCTURE ---');
  
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to Government Core Database.');
    
    // Clear collections
    await mongoose.connection.db.dropDatabase();
    console.log('Database Purged. All identifiers and records cleared.');
    
    // Clear blockchain
    if (fs.existsSync(BLOCKCHAIN_FILE)) {
      fs.unlinkSync(BLOCKCHAIN_FILE);
      console.log('Digital Ledger Reset. Cryptographic history purged.');
    }
    
    await mongoose.disconnect();
    console.log('--- RESET COMPLETE. READY FOR INITIALIZATION ---');
    process.exit(0);
  } catch (err) {
    console.error('System Failure during reset:', err);
    process.exit(1);
  }
}

resetSystem();
