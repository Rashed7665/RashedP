# RashedOS Portfolio v1.0 🚀

A cyberpunk OS-inspired portfolio website with a fully interactive desktop experience. Features draggable windows, a terminal interface, and neon-themed UI powered by React, TypeScript, and Tailwind CSS.

![RashedOS](https://img.shields.io/badge/OS-RashedOS%20v1.0-00FFFF?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)

## ✨ Features

### 🖥️ Desktop Experience
- **Draggable & Resizable Windows** - Full window management system
- **Boot Sequence** - Authentic OS boot animation
- **Custom Cursor & Effects** - Scanlines, glitch effects, neon glows
- **Mobile Responsive** - Fallback interface for mobile devices

### ⌨️ Keyboard Shortcuts
- `Ctrl/Cmd + T` - Open Terminal
- `Ctrl/Cmd + A` - Open About
- `Ctrl/Cmd + P` - Open Projects
- `Ctrl/Cmd + S` - Open Skills
- `Ctrl/Cmd + K` - Open Contact
- `Ctrl/Cmd + I` - Open Inbox
- `Ctrl/Cmd + W` - Close focused window
- `Ctrl/Cmd + M` - Minimize focused window
- `Ctrl/Cmd + F` - Toggle maximize
- `Escape` - Close focused window

### 🪟 Windows
- **ABOUT.EXE** - Personal information and bio
- **PROJECTS.EXE** - Project showcase with file explorer UI
- **SKILLS.EXE** - Skills monitor (htop-style)
- **TERMINAL.EXE** - Interactive terminal with custom commands
- **CONTACT.EXE** - Contact form with message storage
- **INBOX.LOG** - View received messages

### 🎨 Technical Highlights
- **Window State Persistence** - Positions and sizes saved to localStorage
- **Error Boundaries** - Graceful error handling with themed error screens
- **Type-Safe** - Full TypeScript implementation
- **Optimized** - React.memo, custom hooks, efficient re-renders

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL database (local or cloud)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Portfolio-Master-Guide
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   # Copy the example env file
   cp .env.example .env
   
   # Edit .env and add your DATABASE_URL
   # Example: DATABASE_URL=postgresql://user:password@localhost:5432/portfolio_db
   ```

4. **Setup database**
   ```bash
   # Push database schema
   npm run db:push
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   Navigate to `http://localhost:5000` (or the port shown in terminal)

## 📦 Database Setup Options

### Option 1: Local PostgreSQL
```bash
# Install PostgreSQL locally and create a database
createdb portfolio_db

# Set DATABASE_URL in .env
DATABASE_URL=postgresql://postgres:password@localhost:5432/portfolio_db
```

### Option 2: Docker PostgreSQL
```bash
# Run PostgreSQL in Docker
docker run --name portfolio-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres

# Set DATABASE_URL in .env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/postgres
```

### Option 3: Cloud Database (Recommended for Production)

**Neon (Serverless PostgreSQL):**
1. Sign up at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Add to `.env` as `DATABASE_URL`

**Vercel Postgres:**
1. Go to Vercel Dashboard
2. Create Storage → Postgres
3. Copy connection string
4. Add to `.env`

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start dev server (client + backend)

# Build
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:push      # Push schema changes to database

# Type Checking
npm run check        # Run TypeScript type checking
```

## 📁 Project Structure

```
Portfolio-Master-Guide/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── boot/        # Boot sequence
│   │   │   ├── desktop/     # Desktop & icons
│   │   │   ├── effects/     # Visual effects
│   │   │   ├── taskbar/     # Bottom taskbar
│   │   │   ├── topbar/      # Top bar
│   │   │   ├── ui/          # shadcn/ui components
│   │   │   ├── window/      # Window system
│   │   │   └── windows/     # Individual windows
│   │   ├── data/            # Static data (projects, skills, commands)
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utilities
│   │   ├── pages/           # Page components
│   │   └── types/           # TypeScript types
│   └── index.html
├── server/                   # Backend Express server
│   ├── db.ts               # Database connection
│   ├── routes.ts           # API routes
│   ├── storage.ts          # Data layer
│   └── index.ts            # Server entry
├── shared/                  # Shared code (types, schemas)
│   ├── routes.ts           # API route definitions
│   └── schema.ts           # Database schema
└── package.json
```

## 🎨 Customization

### Update Personal Information

1. **About Content** - Edit `client/src/components/windows/AboutWindow.tsx`
2. **Projects** - Edit `client/src/data/projects.ts`
3. **Skills** - Edit `client/src/data/skills.ts`
4. **Terminal Commands** - Edit `client/src/data/terminalCommands.ts`
5. **Social Links** - Update URLs in window components

### Update Theme Colors

Colors are defined in `client/src/index.css`:
```css
:root {
  --neon-cyan: 180 100% 50%;    /* #00FFFF */
  --neon-green: 135 100% 50%;   /* #00FF41 */
  --neon-pink: 334 100% 50%;    /* #FF006E */
  --neon-purple: 277 100% 50%;  /* #9D00FF */
  --neon-yellow: 50 100% 52%;   /* #FFD60A */
  --neon-blue: 210 100% 50%;    /* #0080FF */
}
```

## 🔧 Technical Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **TanStack Query** - Server state management
- **Wouter** - Routing

### Backend
- **Express 5** - Web framework
- **Drizzle ORM** - Database ORM
- **PostgreSQL** - Database
- **Zod** - Schema validation

### Build Tools
- **Vite** - Build tool & dev server
- **tsx** - TypeScript execution
- **esbuild** - Fast bundling

## 🐛 Troubleshooting

### Port already in use
```bash
# Change port in server/index.ts or kill the process
lsof -ti:5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000   # Windows
```

### Database connection error
```bash
# Verify DATABASE_URL is correct
# Check if PostgreSQL is running
# Try running: npm run db:push
```

### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

## 📝 TODO Comments

The project contains `TODO` comments for personalization:
- GitHub URLs
- LinkedIn URLs
- Email addresses
- Domain names

Search for `TODO` in the codebase and replace with your information.

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project to Vercel
3. Add `DATABASE_URL` environment variable
4. Deploy!

### Railway
1. Push code to GitHub
2. Create new Railway project
3. Add PostgreSQL service
4. Connect GitHub repo
5. Add environment variables
6. Deploy!

### Manual Deployment
```bash
# Build project
npm run build

# Set production DATABASE_URL
export DATABASE_URL="your-production-db-url"
export NODE_ENV=production

# Run production server
npm start
```

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🙏 Credits

Built with passion using modern web technologies.

Inspired by cyberpunk aesthetics and retro computer interfaces.

---

**Made with ❤️ by Md Rashed Mahmud** | **Vibe Coder**
