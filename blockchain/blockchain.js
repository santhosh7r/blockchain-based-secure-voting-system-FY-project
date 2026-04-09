/**
 * VoteChain Blockchain Implementation
 * 
 * NOTE: This file is included for reference and download purposes.
 * It is NOT executed in the frontend-only sandbox preview.
 * 
 * This module implements a simplified blockchain suitable for voting systems.
 * In production, consider using Ethereum or Hyperledger Fabric.
 */

const crypto = require('crypto');

/**
 * Block Class - Represents a single block in the blockchain
 */
class Block {
  constructor(index, timestamp, votes, previousHash) {
    this.index = index;
    this.timestamp = timestamp;
    this.votes = votes; // Array of vote transactions
    this.previousHash = previousHash;
    this.nonce = 0;
    this.hash = this.calculateHash();
  }

  /**
   * Calculate the hash of the block using SHA-256
   */
  calculateHash() {
    return crypto
      .createHash('sha256')
      .update(
        this.index +
        this.timestamp +
        JSON.stringify(this.votes) +
        this.previousHash +
        this.nonce
      )
      .digest('hex');
  }

  /**
   * Proof of Work - Find a hash with leading zeros
   * @param {number} difficulty - Number of leading zeros required
   */
  mineBlock(difficulty) {
    while (this.hash.substring(0, difficulty) !== Array(difficulty + 1).join('0')) {
      this.nonce++;
      this.hash = this.calculateHash();
    }
    console.log(`Block mined: ${this.hash}`);
  }

  /**
   * Verify the integrity of the block
   */
  isValid() {
    return this.hash === this.calculateHash();
  }
}

/**
 * Blockchain Class - Main blockchain implementation
 */
class Blockchain {
  constructor(difficulty = 4) {
    this.chain = [];
    this.difficulty = difficulty;
    this.pendingVotes = [];
    this.minersReward = 1;

    // Create genesis block
    this.createGenesisBlock();
  }

  /**
   * Create the first block in the blockchain
   */
  createGenesisBlock() {
    const genesisBlock = new Block(0, new Date(), [], '0');
    genesisBlock.mineBlock(this.difficulty);
    this.chain.push(genesisBlock);
  }

  /**
   * Get the latest block in the chain
   */
  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  /**
   * Add a pending vote to the pool
   * @param {Object} vote - Vote transaction {electionId, candidateId, voterHash, timestamp}
   */
  addPendingVote(vote) {
    // Validate vote structure
    if (!vote.electionId || !vote.candidateId || !vote.voterHash) {
      throw new Error('Invalid vote object');
    }

    // Check if voter has already voted in this election
    const voterAlreadyVoted = this.hasVoterVotedInElection(vote.voterHash, vote.electionId);
    if (voterAlreadyVoted) {
      throw new Error('Voter has already participated in this election');
    }

    this.pendingVotes.push(vote);
  }

  /**
   * Mine pending votes into a new block
   * @param {string} minerAddress - Address of the miner
   */
  minePendingVotes(minerAddress) {
    // Add miner reward (optional)
    this.pendingVotes.push({
      type: 'reward',
      minerAddress,
      amount: this.minersReward
    });

    // Create new block with pending votes
    const newBlock = new Block(
      this.chain.length,
      new Date(),
      this.pendingVotes,
      this.getLatestBlock().hash
    );

    // Mine the block
    newBlock.mineBlock(this.difficulty);

    // Add to chain and clear pending votes
    this.chain.push(newBlock);
    this.pendingVotes = [];

    return newBlock;
  }

  /**
   * Check if a voter has already voted in an election
   */
  hasVoterVotedInElection(voterHash, electionId) {
    for (const block of this.chain) {
      for (const vote of block.votes) {
        if (vote.voterHash === voterHash && vote.electionId === electionId) {
          return true;
        }
      }
    }
    return false;
  }

  /**
   * Get all votes for a specific election
   */
  getElectionVotes(electionId) {
    const votes = [];
    for (const block of this.chain) {
      for (const vote of block.votes) {
        if (vote.electionId === electionId) {
          votes.push(vote);
        }
      }
    }
    return votes;
  }

  /**
   * Count votes by candidate in an election
   */
  getElectionResults(electionId) {
    const votes = this.getElectionVotes(electionId);
    const results = {};

    for (const vote of votes) {
      if (vote.candidateId) {
        results[vote.candidateId] = (results[vote.candidateId] || 0) + 1;
      }
    }

    return results;
  }

  /**
   * Validate the entire blockchain
   */
  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      // Verify current block hash
      if (!currentBlock.isValid()) {
        console.error(`Invalid block at index ${i}`);
        return false;
      }

      // Verify link to previous block
      if (currentBlock.previousHash !== previousBlock.hash) {
        console.error(`Invalid previous hash at index ${i}`);
        return false;
      }
    }

    return true;
  }

  /**
   * Get blockchain statistics
   */
  getStatistics() {
    let totalVotes = 0;
    const electionStats = {};

    for (const block of this.chain) {
      for (const vote of block.votes) {
        if (vote.candidateId) {
          totalVotes++;
          if (!electionStats[vote.electionId]) {
            electionStats[vote.electionId] = 0;
          }
          electionStats[vote.electionId]++;
        }
      }
    }

    return {
      totalBlocks: this.chain.length,
      totalVotes,
      pendingVotes: this.pendingVotes.length,
      electionStats,
      chainValid: this.isChainValid()
    };
  }

  /**
   * Print the entire blockchain (for debugging)
   */
  printChain() {
    console.log('\n========== VoteChain Blockchain ==========');
    for (const block of this.chain) {
      console.log(`\nBlock #${block.index}`);
      console.log(`Hash: ${block.hash}`);
      console.log(`Previous Hash: ${block.previousHash}`);
      console.log(`Timestamp: ${block.timestamp}`);
      console.log(`Votes: ${block.votes.length}`);
    }
    console.log('\n==========================================\n');
  }
}

// Example Usage (for reference):
/*
const blockchain = new Blockchain();

// Add votes
blockchain.addPendingVote({
  electionId: 'election_1',
  candidateId: 'candidate_1',
  voterHash: 'hash_voter_1',
  timestamp: new Date()
});

blockchain.addPendingVote({
  electionId: 'election_1',
  candidateId: 'candidate_2',
  voterHash: 'hash_voter_2',
  timestamp: new Date()
});

// Mine the votes
blockchain.minePendingVotes('miner_1');

// Check results
console.log('Election Results:', blockchain.getElectionResults('election_1'));

// Verify blockchain
console.log('Chain Valid:', blockchain.isChainValid());

// Get statistics
console.log('Statistics:', blockchain.getStatistics());
*/

module.exports = { Block, Blockchain };
