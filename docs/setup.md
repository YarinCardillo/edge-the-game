# EDGE Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Expo CLI (installed globally or via npx)
- Supabase account (free tier sufficient)
- iOS Simulator (macOS) or Android Emulator, or physical device with Expo Go app
- **Watchman** (recommended): `brew install watchman` - Improves file watching performance

## Local Development Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd edge-the-game
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Note your project URL and anon key from Settings > API
3. Create `.env` file in project root:

```bash
EXPO_PUBLIC_SUPABASE_URL=your_project_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 4. Run Database Migrations

1. In Supabase dashboard, go to SQL Editor
2. Copy contents of `supabase/migrations/001_initial_schema.sql`
3. Paste and run in SQL Editor
4. Copy contents of `supabase/migrations/002_fix_players_rls_recursion.sql`
5. Paste and run in SQL Editor (fixes RLS recursion bug)
6. Copy contents of `supabase/migrations/003_update_room_code_length.sql`
7. Paste and run in SQL Editor (updates room codes to 6 digits)
   - **Note:** This migration will delete existing rooms with old 4-character codes
   - Safe for development, but be aware if you have important test data
8. Verify tables created: `rooms` and `players`

**Note:** The migration automatically enables Realtime for both tables via `ALTER PUBLICATION supabase_realtime`. No manual Realtime setup needed.

### 5. Enable Anonymous Authentication

1. In Supabase dashboard, go to Authentication > Providers
2. Enable "Anonymous" provider
3. Save changes

### 6. Create App Assets (Optional for Development)

For production builds, you'll need app assets. For development with Expo Go, these are optional but recommended:

- `assets/icon.png` - App icon (1024x1024)
- `assets/splash.png` - Splash screen (1242x2436)
- `assets/adaptive-icon.png` - Android adaptive icon (1024x1024)
- `assets/favicon.png` - Web favicon (48x48)

You can create placeholder images or skip this step for now if only testing in Expo Go.

### 7. Start Development Server

```bash
npx expo start
```

Or use the npm script:
```bash
npm start
```

This will:
- Start Expo dev server
- Open Expo DevTools in browser
- Show QR code for Expo Go app

**Note:** If you see warnings about missing assets, you can ignore them for Expo Go development. They're only required for production builds.

### 7. Run on Device/Emulator

**iOS Simulator:**
```bash
npx expo start --ios
```

Or use the npm script:
```bash
npm run ios
```

**Android Emulator:**
```bash
npx expo start --android
```

Or use the npm script:
```bash
npm run android
```

**Physical Device:**
- Install Expo Go app (iOS/Android)
- Scan QR code from terminal/browser

## Project Structure

```
edge-the-game/
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Home screen
│   └── room/              # Room screens
├── src/
│   ├── components/        # UI components
│   ├── constants/         # Theme, colors
│   ├── hooks/             # React hooks
│   ├── lib/               # Utilities
│   ├── services/          # Business logic
│   └── types/             # TypeScript types
├── supabase/
│   └── migrations/        # SQL migrations
└── docs/                  # Documentation
```

## Environment Variables

Required environment variables (in `.env`):

- `EXPO_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key

**Note:** Never commit `.env` file to version control. `.env.example` is provided as a template.

## Troubleshooting

### "Missing Supabase environment variables"

- Ensure `.env` file exists in project root
- Verify variable names match exactly (including `EXPO_PUBLIC_` prefix)
- Restart Expo dev server after creating/modifying `.env`

### "Failed to initialize anonymous auth"

- Verify anonymous auth is enabled in Supabase dashboard
- Check Supabase project URL and key are correct
- Ensure internet connection is active

### "Room not found" when joining

- Verify room code is exactly 4 characters
- Check Supabase database has `rooms` table
- Ensure RLS policies allow SELECT on rooms table

### Realtime updates not working

- Verify the migration was run successfully (check SQL Editor history)
- The migration automatically enables Realtime via `ALTER PUBLICATION supabase_realtime`
- Check Supabase project has Realtime enabled (free tier includes it)
- Ensure WebSocket connections aren't blocked by firewall/proxy
- If needed, manually verify in Database > Replication that tables show as replicated

### "EMFILE: too many open files" error

- Install Watchman: `brew install watchman` (recommended for React Native/Expo)
- Or increase file descriptor limit: `ulimit -n 4096` (temporary fix)
- Restart terminal and try `npx expo start` again
- If issue persists, try `npx expo start --clear` to clear Metro cache

### TypeScript errors

- Run `npm install` to ensure all dependencies installed
- Check `tsconfig.json` paths configuration
- Restart TypeScript server in IDE

## Development Workflow

1. Make code changes
2. Save file (Expo will hot reload)
3. Test on device/emulator
4. Check console for errors
5. Use React Native Debugger for advanced debugging

## Testing Multiplayer Locally

To test multiplayer functionality:

1. Start dev server: `npx expo start`
2. Open two instances:
   - One in iOS Simulator: `npm run ios`
   - One in Android Emulator: `npm run android`
   - Or use two physical devices with Expo Go
3. Create room on one device
4. Join with room code on other device
5. Verify realtime updates work (players appear in both lobbies)

## Next Steps

After setup:

1. Read [Architecture Documentation](./architecture.md)
2. Review [Database Schema](./database-schema.md)
3. Explore codebase starting with `app/index.tsx`
4. Check GDD (`EDGE_GDD_v1.0.md`) for game design context

