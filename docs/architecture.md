# EDGE Architecture Documentation

## System Overview

EDGE is a real-time multiplayer mobile game built with React Native (Expo), TypeScript, and Supabase. The architecture is designed to support low-latency synchronization between multiple players in room-based game sessions.

## Tech Stack

### Client
- **React Native (Expo)**: Cross-platform mobile framework
- **Expo Router**: File-based routing system
- **TypeScript**: Type-safe development
- **Supabase JS Client**: Database and realtime subscriptions

### Backend
- **Supabase**: PostgreSQL database with built-in realtime capabilities
- **Supabase Auth**: Anonymous authentication for quick player onboarding
- **Supabase Realtime**: WebSocket-based realtime subscriptions

## Architecture Patterns

### Service Layer Pattern

Business logic is encapsulated in service classes:

- `RoomService`: Handles all room-related operations (create, join, leave, kick)
- `RealtimeService`: Manages WebSocket subscriptions for live updates

### Custom Hooks Pattern

React hooks provide reusable stateful logic:

- `useRoom`: Manages room state, subscriptions, and operations

### Repository Pattern (via Supabase)

Database operations are abstracted through Supabase client, providing:
- Type-safe queries
- Automatic RLS enforcement
- Realtime subscriptions

## Data Flow

### Room Creation Flow

1. User taps "Create Room"
2. App initializes anonymous auth session (if needed)
3. `RoomService.createRoom()` generates unique 4-character code
4. Room record created in database
5. Host added as first player
6. Navigation to lobby screen
7. `useRoom` hook subscribes to realtime updates

### Room Joining Flow

1. User enters room code
2. App validates code format (4 characters)
3. `RoomService.joinRoom()` validates room exists and has capacity
4. Player record added to database
5. Navigation to lobby screen
6. Realtime subscription updates player list for all clients

### Realtime Synchronization

1. `RealtimeService` creates Supabase channel for room
2. Subscribes to `rooms` and `players` table changes
3. On any change, callbacks update local state
4. UI automatically re-renders with new data

## Security

### Row Level Security (RLS)

All database tables have RLS policies enforcing:

- **Rooms**: Anyone can read, only authenticated users can create, only host can update/delete
- **Players**: Players can view players in their room, authenticated users can join, players can leave themselves, host can kick

### Anonymous Authentication

- Users automatically authenticated anonymously on first app launch
- Session persisted in secure storage (Expo SecureStore)
- No user registration required for MVP

## File Structure

```
app/                    # Expo Router screens
  _layout.tsx          # Root layout with navigation
  index.tsx            # Home screen
  room/
    create.tsx         # Room creation screen
    join.tsx          # Room joining screen
    [code]/lobby.tsx  # Dynamic lobby route

src/
  components/         # Reusable UI components
  constants/          # Theme, colors, spacing
  hooks/              # Custom React hooks
    useRoom.ts        # Room state management
  lib/                # Core utilities
    supabase.ts       # Supabase client initialization
    auth.ts           # Auth helpers
  services/           # Business logic
    RoomService.ts    # Room operations
    RealtimeService.ts # Realtime subscriptions
  types/              # TypeScript interfaces
    index.ts          # Shared types

supabase/
  migrations/         # SQL migration files
    001_initial_schema.sql
```

## Key Design Decisions

### Why Expo Router?

- File-based routing matches React Native navigation patterns
- Type-safe navigation with TypeScript
- Deep linking support built-in

### Why Supabase Realtime?

- Built-in WebSocket support with PostgreSQL
- Automatic connection management
- Row-level security integration
- Generous free tier for MVP

### Why Anonymous Auth?

- Zero friction for players (no signup required)
- Still provides user identity for RLS
- Can upgrade to full auth later without breaking changes

### Why Service Classes?

- Centralized business logic
- Easier to test and mock
- Clear separation of concerns
- Reusable across components

## Future Considerations

### Latency Optimization

If latency becomes an issue (>100ms RTT):

1. Consider Socket.io with custom Node.js backend
2. Deploy edge functions closer to players
3. Implement client-side prediction for round timing
4. Add regional server selection

### Scalability

Current architecture supports:
- Hundreds of concurrent rooms
- Thousands of concurrent players

For larger scale:
- Add Redis for room state caching
- Implement room cleanup jobs
- Add connection pooling
- Consider read replicas

### Anti-Cheat

Current MVP relies on:
- Server-authoritative timing (future implementation)
- Variable explosion windows
- Social enforcement (host can kick)

Future enhancements:
- Behavioral analysis
- Rate limiting
- Account reputation system

