# VoteChain Quick Start Guide

Get VoteChain up and running in minutes!

## ⚡ 5-Minute Setup

### Step 1: Clone & Install
```bash
# Clone the repository
git clone <repository-url>
cd votechain

# Install dependencies
npm install
```

### Step 2: Run the Application
```bash
# Start the development server
npm run dev

# Open in your browser
# http://localhost:3000
```

### Step 3: Login & Explore
```
Option A: Login as Admin
- Username: admin
- Password: anything

Option B: Register as Voter
- Click "Register"
- Fill in any details
- Click "Create Account"
```

## 🎯 Key Pages to Explore

### 1. **Landing Page** (/)
- Overview of VoteChain
- Features and benefits
- Call-to-action buttons

### 2. **Login** (/login)
- Demo credentials: `admin` / any password
- Or register a new account

### 3. **Voter Dashboard** (/dashboard)
- Available elections
- Voting status
- Results access

### 4. **Vote** (/vote/[election-id])
- Select candidates
- Submit your vote
- Blockchain confirmation

### 5. **Results** (/results/[election-id])
- Vote counts
- Visual charts
- Blockchain verification

### 6. **Admin Dashboard** (/admin)
- Election statistics
- Vote monitoring
- System information
- (Login as `admin` to access)

## 🧪 Test Scenarios

### Scenario 1: Cast Your First Vote
1. Go to http://localhost:3000
2. Click "Register"
3. Fill in any username, email, password
4. Click "Create Account"
5. Click "Cast Your Vote" on any election
6. Select a candidate
7. Click "Submit Vote"
8. See confirmation message

### Scenario 2: Check Results
1. On dashboard, click "View Results"
2. See live vote counts
3. Check blockchain verification info

### Scenario 3: Admin Monitoring
1. Login with username `admin`
2. Go to Admin Dashboard
3. View all elections and statistics
4. Monitor voting progress

## 🛠 Development Tips

### Hot Reload
- Changes to files automatically refresh the browser
- No need to restart the server

### State Management
- Auth state in `lib/auth-context.tsx`
- Voting state in `lib/voting-context.tsx`
- Data persists in localStorage during session

### Styling
- Uses Tailwind CSS
- shadcn/ui components
- Check `app/globals.css` for theme

### Adding Features
```bash
# Generate new page
# Create file: app/newpage/page.tsx
# Use existing pages as templates
```

## 🔌 Backend Integration (Optional)

### To Use Real Backend

1. **Start backend server:**
```bash
cd server
npm install
node server.js
```

2. **Update frontend configuration:**
```bash
# Edit .env.local
NEXT_PUBLIC_API_URL=http://localhost:5000
```

3. **Modify API calls in components**

See [BACKEND_SETUP.md](./BACKEND_SETUP.md) for details.

## 📚 File Structure Quick Reference

```
votechain/
├── app/                  # Pages and layouts
│   ├── page.tsx         # Home page
│   ├── login/           # Login page
│   ├── dashboard/       # Main dashboard
│   ├── vote/[id]/       # Voting page
│   └── admin/           # Admin panel
├── lib/                 # Business logic
│   ├── auth-context.tsx # User auth
│   └── voting-context.tsx # Elections & votes
├── components/ui/       # UI components
└── public/              # Images, icons
```

## 🎨 UI Components Available

All components from shadcn/ui are pre-installed:
- Buttons
- Cards
- Forms & Inputs
- Dialogs & Modals
- Tables & Charts
- And 25+ more!

Example:
```tsx
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function MyPage() {
  return (
    <Card>
      <Button>Click Me</Button>
    </Card>
  )
}
```

## 🔐 Demo Credentials Cheat Sheet

| Role   | Username | Password | Notes |
|--------|----------|----------|-------|
| Admin  | admin    | any      | Full access to admin panel |
| Voter  | any      | any      | Regular voting permissions |

**Note:** Credentials are mock for development only.

## 📝 Common Tasks

### Add a New Election
1. Currently mock data in `lib/voting-context.tsx`
2. Add to `MOCK_ELECTIONS` array
3. Restart dev server

### Change Site Title
1. Edit `app/layout.tsx`
2. Modify metadata title
3. Auto-reloads

### Customize Colors
1. Edit `app/globals.css`
2. Modify CSS variables in `:root`
3. Uses Tailwind color system

### Add New Page
1. Create folder: `app/mypage/`
2. Create file: `app/mypage/page.tsx`
3. Add route in navigation

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
vercel deploy
```

### Deploy to Other Platforms
See specific platform docs:
- Netlify: `netlify deploy`
- AWS: Use AWS Amplify
- Docker: `docker build .`

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Dependencies Issues
```bash
# Clear and reinstall
rm -rf node_modules
npm install
```

### Clear Cache
```bash
# Delete localStorage data
# Open browser DevTools → Application → Clear Site Data
```

### Build Errors
```bash
npm run build
# Check error messages and file paths
```

## 📚 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

## 🤔 FAQ

**Q: Do I need a backend to run this?**  
A: No! The frontend works standalone. Backend is optional for production.

**Q: How is data stored?**  
A: Currently in localStorage during session. Add backend for persistence.

**Q: Can I modify the elections?**  
A: Edit `lib/voting-context.tsx` and modify `MOCK_ELECTIONS`.

**Q: How do I add authentication?**  
A: Modify `lib/auth-context.tsx` to call real API endpoints.

**Q: Is this ready for production?**  
A: Frontend yes, but add real backend, database, and blockchain for production use.

## 📞 Support

- Check [README.md](./README.md) for full documentation
- See [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
- Review [BACKEND_SETUP.md](./BACKEND_SETUP.md) for backend setup

## 🎉 You're Ready!

Start exploring VoteChain:
```bash
npm run dev
```

Visit: http://localhost:3000

Happy voting! 🗳️✨

---

**Next Steps:**
1. ✅ Explore the interface
2. ✅ Cast a test vote
3. ✅ Check results
4. ✅ Review code structure
5. ✅ Customize for your needs

Enjoy building with VoteChain!
