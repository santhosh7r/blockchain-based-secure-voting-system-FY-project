# VoteChain - Blockchain-Based Secure Voting System

A modern, secure voting application built with blockchain technology, providing transparent, tamper-proof elections with voter anonymity.

![VoteChain](public/placeholder-logo.svg)

## 🎯 Overview

VoteChain is a comprehensive voting system that combines:
- **Frontend:** React-based web application with Next.js
- **Backend:** Express.js server with MongoDB
- **Blockchain:** Custom blockchain implementation for vote recording and verification

The system ensures:
- ✅ **Security:** Cryptographic hashing and blockchain immutability
- ✅ **Transparency:** Verifiable vote recording and results
- ✅ **Privacy:** Anonymous voting with voter verification
- ✅ **Integrity:** Tamper-proof audit trail
- ✅ **Accessibility:** User-friendly web interface

## 🚀 Quick Start

### Frontend (Standalone - No Backend Required)

The frontend is a complete Next.js application that runs independently.

```bash
# Install dependencies
npm install
# or
pnpm install

# Run development server
npm run dev
# or
pnpm dev

# Open http://localhost:3000
```

**Demo Credentials:**
- Username: `admin` (Administrator role)
- Username: Any other text (Voter role)
- Password: Any value

### Backend Setup (Optional - For Full System)

See [BACKEND_SETUP.md](./BACKEND_SETUP.md) for detailed backend installation and configuration.

```bash
# Install backend dependencies
cd server
npm install

# Setup environment variables
# Create .env file with DATABASE_URL and other configs

# Run backend
node server.js
```

## 📁 Project Structure

```
votechain/
├── app/
│   ├── page.tsx              # Landing page
│   ├── login/page.tsx        # Login page
│   ├── register/page.tsx     # Registration page
│   ├── dashboard/page.tsx    # Voter dashboard
│   ├── vote/[id]/page.tsx    # Voting interface
│   ├── results/[id]/page.tsx # Election results
│   ├── admin/page.tsx        # Admin dashboard
│   ├── layout.tsx            # Root layout with providers
│   └── globals.css           # Global styles
├── lib/
│   ├── auth-context.tsx      # Authentication state management
│   ├── voting-context.tsx    # Voting data management
│   └── utils.ts              # Utility functions
├── components/ui/            # Shadcn UI components
├── public/                   # Static assets
├── server/
│   └── server.js             # Express backend (reference)
├── blockchain/
│   └── blockchain.js         # Blockchain implementation
├── BACKEND_SETUP.md          # Backend setup guide
├── README.md                 # This file
└── package.json              # Dependencies
```

## 🎨 Features

### For Voters

1. **User Registration & Login**
   - Secure account creation
   - Mock authentication (development)
   - Role-based access

2. **Voting Dashboard**
   - View available elections
   - Check voting status
   - Access election results
   - Track participation history

3. **Voting Interface**
   - Clear candidate information
   - Easy selection process
   - Secure vote submission
   - Confirmation and verification

4. **Results Viewing**
   - Real-time vote counts
   - Visual result representation
   - Percentage breakdowns
   - Candidate rankings

### For Administrators

1. **Election Management**
   - Create and manage elections
   - Add candidates and parties
   - Monitor voting progress
   - Close elections

2. **System Monitoring**
   - Real-time statistics
   - Vote tracking
   - Results overview
   - System health checks

3. **Reporting**
   - Vote distribution analysis
   - Participation rates
   - Security audit trail
   - Export capabilities

## 🔐 Security Features

### Blockchain Integration
- **Immutable Records:** All votes stored in blockchain cannot be altered
- **Cryptographic Hashing:** SHA-256 for vote verification
- **Proof of Work:** Prevent tampering through computational difficulty
- **Chain Validation:** Detect any unauthorized modifications

### Authentication & Authorization
- **Hashed Passwords:** bcrypt for secure storage
- **Session Management:** HTTP-only cookies (in production)
- **Role-Based Access:** Voter vs. Admin permissions
- **Vote Privacy:** Anonymous voting with voter verification

### Data Protection
- **End-to-End Encryption:** Secure data transmission
- **Zero-Knowledge Proofs:** Verify without revealing identity
- **Audit Trail:** Complete record of all activities
- **Double-Voting Prevention:** One vote per person per election

## 🛠 Technologies Used

### Frontend
- **Next.js 15+** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **TypeScript** - Type safety

### Backend
- **Express.js** - Server framework
- **MongoDB** - Document database
- **bcryptjs** - Password hashing
- **cors** - Cross-origin requests
- **dotenv** - Environment configuration

### Blockchain
- **Node.js crypto** - Cryptographic hashing
- **SHA-256** - Hash algorithm
- **Proof of Work** - Consensus mechanism

## 📊 Data Models

### User
```typescript
{
  id: string
  username: string
  email: string
  role: 'voter' | 'admin'
  hasVoted: boolean
}
```

### Election
```typescript
{
  id: string
  title: string
  description: string
  status: 'upcoming' | 'active' | 'closed'
  candidates: Candidate[]
  totalVotes: number
}
```

### Candidate
```typescript
{
  id: string
  name: string
  party: string
  description: string
  votes: number
}
```

## 🔄 Voting Flow

1. **User Registration/Login**
   - Create account or sign in
   - Role assigned (voter/admin)

2. **Browse Elections**
   - View available elections
   - Check election status
   - Review candidates

3. **Cast Vote**
   - Select preferred candidate
   - Review selection
   - Submit vote securely

4. **Blockchain Recording**
   - Vote hashed cryptographically
   - Added to blockchain
   - Recorded in distributed ledger

5. **View Results**
   - Real-time vote counts
   - Visual representations
   - Verification of blockchain

## 🎓 Use Cases

1. **Educational Institutions**
   - Student government elections
   - Class representative selection
   - Campus referendums

2. **Corporate Environments**
   - Board member elections
   - Employee surveys
   - Shareholder voting

3. **Community Organizations**
   - Club leadership elections
   - Member voting
   - Decision-making processes

4. **Government Testing**
   - Pilot programs
   - Municipal elections
   - Public consultations

## 🚀 Deployment

### Frontend Deployment

**Vercel (Recommended)**
```bash
vercel deploy
```

**Other Platforms**
- AWS Amplify
- Netlify
- GitHub Pages (static export)

### Backend Deployment

See [BACKEND_SETUP.md](./BACKEND_SETUP.md) for:
- Docker containerization
- Cloud platform deployment
- Database setup
- Production configuration

## 📝 Configuration

### Environment Variables

Create `.env.local` for development:
```env
# Frontend runs without backend by default
# Add backend URL if integrating with backend:
# NEXT_PUBLIC_API_URL=http://localhost:5000
```

For backend, see [BACKEND_SETUP.md](./BACKEND_SETUP.md)

## 🧪 Testing

```bash
# Frontend development
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

## 📚 Documentation

- [Backend Setup Guide](./BACKEND_SETUP.md) - Detailed backend configuration
- [API Documentation](./API.md) - REST API endpoints (if included)
- [Blockchain Documentation](./blockchain/README.md) - Blockchain implementation details

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is provided for educational and reference purposes.

## 🙋 Support & Contact

For questions or issues:
1. Check existing documentation
2. Review code comments
3. Test with demo credentials
4. Contact the development team

## 🔗 Related Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Blockchain Basics](https://www.ibm.com/topics/what-is-blockchain)
- [Web3 Security](https://ethereum.org/en/developers/docs/smart-contracts/security/)

## ⚠️ Important Notes

### Frontend-Only Architecture
The included application is primarily a frontend demonstration. The backend and blockchain files are provided for reference and to support building a complete system.

### Development vs. Production
- Uses mock authentication (development)
- Mock data for elections and votes
- No persistent storage (except localStorage)
- Suitable for prototyping and learning

### For Production Deployment
1. Implement real backend with MongoDB
2. Add proper authentication (JWT tokens)
3. Integrate actual blockchain network
4. Add comprehensive security measures
5. Set up monitoring and logging
6. Implement regulatory compliance

## 🎉 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd votechain
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

5. **Login with demo credentials**
   - Username: `admin` or any custom username
   - Password: any value

6. **Explore the application**
   - Register a voter account
   - Browse elections
   - Cast a vote
   - View results

---

**VoteChain** - Making voting secure, transparent, and accessible for everyone. 🗳️✨
#   b l o c k c h a i n - b a s e d - s e c u r e - v o t i n g - s y s t e m - F Y - p r o j e c t  
 