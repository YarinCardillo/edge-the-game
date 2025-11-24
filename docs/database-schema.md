# Database Schema Documentation

## Overview

EDGE uses PostgreSQL via Supabase with Row Level Security (RLS) enabled on all tables. The schema is designed to support room-based multiplayer sessions with realtime synchronization.

## Tables

### `rooms`

Stores game room information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY | Unique room identifier |
| `code` | CHAR(4) | UNIQUE, NOT NULL | 4-character alphanumeric room code |
| `host_id` | UUID | NOT NULL | User ID of room host |
| `status` | TEXT | DEFAULT 'waiting', CHECK | Room status: 'waiting', 'playing', 'finished' |
| `max_players` | INT | DEFAULT 8, CHECK (2-8) | Maximum players allowed |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Room creation timestamp |

**Indexes:**
- `idx_rooms_code` on `code` (for fast lookups)

**RLS Policies:**

1. **SELECT**: Anyone can view rooms (needed for joining)
   ```sql
   CREATE POLICY "Rooms are viewable by everyone"
     ON rooms FOR SELECT USING (true);
   ```

2. **INSERT**: Only authenticated users can create rooms
   ```sql
   CREATE POLICY "Authenticated users can create rooms"
     ON rooms FOR INSERT
     WITH CHECK (auth.role() = 'authenticated');
   ```

3. **UPDATE**: Only host can update their room
   ```sql
   CREATE POLICY "Host can update their room"
     ON rooms FOR UPDATE
     USING (auth.uid() = host_id);
   ```

4. **DELETE**: Only host can delete their room
   ```sql
   CREATE POLICY "Host can delete their room"
     ON rooms FOR DELETE
     USING (auth.uid() = host_id);
   ```

### `players`

Stores player participation in rooms.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY | Unique player record identifier |
| `room_id` | UUID | NOT NULL, FOREIGN KEY | References `rooms.id` (CASCADE DELETE) |
| `user_id` | UUID | NOT NULL | User ID from auth |
| `display_name` | TEXT | NOT NULL | Player display name |
| `is_host` | BOOLEAN | DEFAULT FALSE | Whether player is room host |
| `joined_at` | TIMESTAMPTZ | DEFAULT NOW() | Join timestamp |

**Constraints:**
- `UNIQUE(room_id, user_id)` - Prevents duplicate joins
- Foreign key with `ON DELETE CASCADE` - Players removed when room deleted

**Indexes:**
- `idx_players_room_id` on `room_id` (for room queries)
- `idx_players_user_id` on `user_id` (for user queries)

**RLS Policies:**

1. **SELECT**: Players can view players in their room
   ```sql
   CREATE POLICY "Players can view players in their room"
     ON players FOR SELECT
     USING (
       EXISTS (
         SELECT 1 FROM players p
         WHERE p.room_id = players.room_id
         AND p.user_id = auth.uid()
       )
     );
   ```

2. **INSERT**: Authenticated users can join rooms
   ```sql
   CREATE POLICY "Authenticated users can join rooms"
     ON players FOR INSERT
     WITH CHECK (auth.role() = 'authenticated');
   ```

3. **UPDATE**: Players can update their own record
   ```sql
   CREATE POLICY "Players can update their own record"
     ON players FOR UPDATE
     USING (auth.uid() = user_id);
   ```

4. **DELETE (Self)**: Players can leave rooms
   ```sql
   CREATE POLICY "Players can leave rooms"
     ON players FOR DELETE
     USING (auth.uid() = user_id);
   ```

5. **DELETE (Host)**: Host can kick players
   ```sql
   CREATE POLICY "Host can kick players"
     ON players FOR DELETE
     USING (
       EXISTS (
         SELECT 1 FROM rooms r
         WHERE r.id = players.room_id
         AND r.host_id = auth.uid()
       )
     );
   ```

## Realtime

Both tables are enabled for Supabase Realtime:

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE rooms;
ALTER PUBLICATION supabase_realtime ADD TABLE players;
```

This allows clients to subscribe to changes via WebSocket.

## Relationships

```
rooms (1) ──< (many) players
```

- One room has many players
- Players belong to one room
- Cascade delete: deleting a room removes all players

## Data Flow Examples

### Creating a Room

1. Insert into `rooms` table with generated code
2. Insert into `players` table with `is_host = true`
3. Realtime broadcasts room creation to subscribers

### Joining a Room

1. Query `rooms` by code
2. Check player count vs `max_players`
3. Insert into `players` table
4. Realtime broadcasts new player to all room subscribers

### Leaving a Room

1. Delete from `players` table (self or host)
2. If room becomes empty, delete room (handled by application logic)
3. Realtime broadcasts player removal

## Migration File

See `supabase/migrations/001_initial_schema.sql` for the complete schema definition.

## Future Schema Additions

For MVP v0.1.0, the schema is minimal. Future versions may add:

- `matches` table: Store completed game sessions
- `rounds` table: Store individual round results
- `player_stats` table: Track player progression
- `cosmetics` table: Store unlockable items
- `achievements` table: Track player achievements

