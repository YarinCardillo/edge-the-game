# EDGE

> *1-Button Mobile Multiplayer Chicken Game*

EDGE is a real-time multiplayer mobile game where players compete by holding their finger on the screen. The last player to release before the time limit wins maximum points, but wait too long and you explode, scoring nothing. Pure psychological warfare distilled into a single button.

## Game Concept

**Zero Learning Curve:** Hold to play, release to stop. That's it.

**Pure Psychological Gameplay:** No reflexes, no memorization — just nerve and reading people.

**Instant Party Mode:** Room codes get 8 friends playing in under 30 seconds.

**Emergent Social Dynamics:** Bluffing, trash-talking, alliances form naturally.

## Tech Stack

- **React Native (Expo)**: Cross-platform mobile framework
- **TypeScript**: Type-safe development
- **Supabase**: PostgreSQL database with realtime WebSocket subscriptions
- **Expo Router**: File-based navigation

### Why This Stack?

- **Expo**: Fastest path to iOS/Android from one codebase, zero native config headaches
- **Supabase Realtime**: WebSocket sync out of the box, Postgres underneath, generous free tier
- **React Native**: Familiar React patterns, large ecosystem, proven for mobile games

## Current Status

**Phase: Technical Foundation (Week 1-2)**

✅ Project setup with Expo + TypeScript  
✅ Supabase integration with anonymous auth  
✅ Room creation/joining system  
✅ 4-character room codes  
✅ Realtime player synchronization  
✅ Lobby screen with host controls  

**Next Steps:**
- Core game mechanic (hold/release)
- Round timer system
- Scoring logic
- Basic audio/visual feedback

See [Game Design Document](./EDGE_GDD_v1.0.md) for full roadmap.

## Project Structure

```
edge-the-game/
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Home screen
│   └── room/              # Room screens (create, join, lobby)
├── src/
│   ├── components/        # Reusable UI components
│   ├── constants/         # Theme colors, spacing
│   ├── hooks/             # Custom React hooks (useRoom)
│   ├── lib/               # Core utilities (supabase, auth)
│   ├── services/          # Business logic (RoomService, RealtimeService)
│   └── types/             # TypeScript interfaces
├── supabase/
│   └── migrations/        # SQL migrations
└── docs/                  # Architecture and setup docs
```

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (or use npx)
- Supabase account (free tier)

### Setup

1. **Clone and install:**
   ```bash
   git clone <repository-url>
   cd edge-the-game
   npm install
   ```

2. **Configure Supabase:**
   - Create project at [supabase.com](https://supabase.com)
   - Copy `.env.example` to `.env`
   - Add your Supabase URL and anon key
   - Run migration: `supabase/migrations/001_initial_schema.sql`
   - Enable anonymous auth in Supabase dashboard
   - Enable Realtime for `rooms` and `players` tables

3. **Start development:**
   ```bash
   npx expo start
   ```
   
   Or use the npm script: `npm start`

4. **Run on device:**
   - iOS: `npx expo start --ios` (or `npm run ios`)
   - Android: `npx expo start --android` (or `npm run android`)
   - Or scan QR code with Expo Go app

See [Setup Guide](./docs/setup.md) for detailed instructions.

## Documentation

- **[Architecture](./docs/architecture.md)**: System design and tech decisions
- **[Database Schema](./docs/database-schema.md)**: Tables, relationships, RLS policies
- **[Setup Guide](./docs/setup.md)**: Local development setup
- **[Game Design Document](./EDGE_GDD_v1.0.md)**: Complete game design specification

## Features

### Implemented (MVP Foundation)

- ✅ Anonymous authentication
- ✅ Room creation with unique 4-character codes
- ✅ Room joining with code validation
- ✅ Real-time player list updates
- ✅ Host controls (kick players, start game)
- ✅ Leave room functionality
- ✅ Room capacity management (2-8 players)

### Planned (MVP v0.1.0)

- Core hold/release mechanic
- Hidden timer system (3-12 seconds)
- Tension bar UI
- Scoring system
- Round results display
- Basic audio (heartbeat, explosion)

## Security

- Row Level Security (RLS) on all database tables
- Anonymous authentication for zero-friction onboarding
- Host-only controls for room management
- Server-authoritative timing (planned for game rounds)

## Testing

To test multiplayer locally:

1. Start dev server: `npx expo start`
2. Open two instances (simulator + device, or two devices)
3. Create room on one, join with code on other
4. Verify realtime updates work

## Code Style

- TypeScript strict mode
- ESLint + Prettier configured
- Functional components with hooks
- Service layer pattern for business logic
- Custom hooks for reusable state

See codebase for examples.

## Contributing

Areas for future contribution:

- UI/UX improvements
- Audio implementation
- Game mechanics
- Testing infrastructure
- Performance optimization

## License

[To be determined]

## Acknowledgments

Inspired by classic "chicken game" mechanics and party game simplicity. Built with React Native, Expo, and Supabase.

---

**Status:** In Active Development  
**Version:** 0.1.0 (Technical Foundation)  
**Last Updated:** November 2025

