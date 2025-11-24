# EDGE

## Game Design Document

**Version 1.0 — November 2025**

*1-Button Mobile Multiplayer Chicken Game*

---

| | |
|---|---|
| **Genre** | Party / Casual / Psychological |
| **Platform** | iOS / Android (Cross-platform) |
| **Players** | 2-8 (Room-based multiplayer) |
| **Session Length** | 2-5 minutes per match |
| **Target Audience** | Casual gamers, party game enthusiasts, 16-35 |

---

## 1. Executive Summary

EDGE is a mobile multiplayer "chicken game" where players compete by holding their finger on the screen. The last player to release before the time limit wins maximum points — but wait too long and you explode, scoring nothing. It's pure psychological warfare distilled into a single button.

### 1.1 Core Fantasy

*"I know you're about to release. But you know I know. And I know you know I know. But I'm still not letting go."* — The game captures the primal tension of chicken games (think Rebel Without a Cause cliff scene) in a frictionless mobile format.

### 1.2 Unique Selling Points

1. **Zero Learning Curve:** Hold to play, release to stop. That's it.
2. **Pure Psychological Gameplay:** No reflexes, no memorization — just nerve and reading people.
3. **Instant Party Mode:** Room codes get 8 friends playing in under 30 seconds.
4. **Emergent Social Dynamics:** Bluffing, trash-talking, alliances form naturally.

---

## 2. Core Gameplay Mechanics

### 2.1 The One Button

The entire game revolves around a single touch interaction:

- **HOLD** = Stay in the round (accumulating risk)
- **RELEASE** = Exit safely (lock in current position)
- **HOLD TOO LONG** = Explode (0 points + penalty)

### 2.2 Scoring System

Points are awarded based on release order within the safe zone:

| Position | Points (8 players) | Description |
|----------|-------------------|-------------|
| 1st out | 10 | Chicken — safe but minimal |
| 2nd-6th out | 20-60 | Scaling rewards |
| **Last out (safe)** | **100** | **EDGE winner — maximum risk/reward** |
| Exploded | 0 (−10 penalty) | Held past the limit |

### 2.3 The Hidden Timer

The core tension comes from uncertainty. Each round has a hidden time limit that varies:

- **Range:** 3-12 seconds (configurable by host)
- **Distribution:** Weighted toward middle values (bell curve)
- **Visual Feedback:** A tension bar fills but doesn't reveal the exact limit

---

## 3. Game Flow

### 3.1 Session Structure

1. **Lobby:** Host creates room → shares 4-character code → players join
2. **Match Start:** Host selects mode and round count (5/7/10) → countdown begins
3. **Round:** 3-2-1 countdown → all players hold → tension builds → players release
4. **Round End:** Results flash (who released when) → points awarded → next round
5. **Match End:** Final leaderboard → winner celebration → rematch/new game options

### 3.2 Round Timeline (Example: 6-second limit)

| Time | Event |
|------|-------|
| 0.0s | Round starts — all players hold |
| 0.0-2.0s | Safe zone — releasing here = chicken points |
| 2.0-5.5s | Tension zone — visual/audio intensity increases |
| 5.5-6.0s | ⚠️ Danger zone — maximum reward but explosion imminent |
| 6.0s+ | 💥 EXPLOSION — all remaining players eliminated |

---

## 4. Game Modes

### 4.1 Classic

**Default mode.** Play X rounds (5/7/10), highest total score wins. Simple, competitive, replayable.

### 4.2 Elimination

**Battle royale format.** Lowest scorer each round is eliminated. Last player standing wins. Creates escalating tension as the player pool shrinks.

### 4.3 Sudden Death

**One round, winner takes all.** Perfect for quick decisions or tiebreakers. Maximum stakes, zero warmup.

### 4.4 Team Edge

**2v2, 3v3, or 4v4.** Team score = average release time of team members. Coordinate with teammates to release together or sacrifice one player for intel.

### 4.5 Chaos Mode (Unlockable)

**Random modifiers each round:** inverted controls (release to stay, hold to exit), hidden player count, double points, shrinking safe zone, etc.

---

## 5. Multiplayer Architecture

### 5.1 Room System

- **Room Code Format:** 4 alphanumeric characters (e.g., EDGE-7X2K)
- **Capacity:** 2-8 players per room
- **Host Controls:** Mode selection, round count, difficulty, kick players
- **Room Lifecycle:** Auto-expire after 10 min inactivity, persist during matches

### 5.2 Synchronization

**Critical requirement:** All players must experience the same round timing within ±50ms. The game is unplayable with significant latency differences.

- **Server-Authoritative Timing:** Server determines round start/end, explosion moment
- **Client Prediction:** Local timer runs in parallel, reconciled with server
- **Latency Compensation:** Release timestamps adjusted for measured round-trip time

### 5.3 Anti-Cheat Considerations

A script could trivially release at the optimal millisecond. Mitigation strategies:

- **Variable explosion window:** ±200ms random variance on explosion time
- **Human variance detection:** Flag accounts with suspiciously consistent timing
- **Social enforcement:** Host can kick suspected cheaters

---

## 6. UI/UX Design

### 6.1 Visual Language

**Aesthetic:** Minimalist, high-contrast, tension-forward. Dark backgrounds with neon accents. Think "neon noir" — sleek, dangerous, electric.

- **Primary Colors:** Deep black (#0a0a0a), Electric cyan (#00f0ff), Warning red (#ff3366)
- **Typography:** Bold, condensed sans-serif (e.g., Bebas Neue, Industry)
- **Iconography:** Sharp geometric shapes, glowing edges

### 6.2 In-Round Interface

During gameplay, the screen is dominated by:

- **Tension Bar:** Central vertical/circular meter filling with intensity
- **Player Avatars:** Arranged around edges, visibly trembling as tension builds
- **Release Indicators:** Avatar fades/flies away when player releases
- **Touch Zone:** Full screen is the button — no small targets

### 6.3 Accessibility

- **Color blind modes:** Alternative color schemes with pattern differentiation
- **Haptic feedback:** Vibration patterns communicate tension state
- **Audio cues:** Distinct sounds for each game state (playable without visuals)

---

## 7. Audio Design

### 7.1 Design Philosophy

Audio is 50% of the experience. Sound design must create escalating tension that's almost unbearable at peak moments. The audio should make players want to release even when logic says hold.

### 7.2 Sound Elements

- **Heartbeat:** Starts slow (~60 BPM), accelerates to 180+ BPM near explosion
- **Tension Drone:** Low-frequency synth that rises in pitch and intensity
- **Release Sounds:** Distinct "whoosh" when each player exits (positional audio)
- **Explosion:** Massive, satisfying boom with screen shake
- **Victory Sting:** Quick, triumphant motif for last-out winner
- **Fake-Out Sounds:** Occasional glitchy artifacts to increase paranoia

### 7.3 Technical Implementation

- **Adaptive Music System:** Layers that crossfade based on tension state
- **Parameter-Driven:** Tension value (0-1) drives pitch, tempo, filter cutoff
- **Engine:** Web Audio API or platform-native audio with low latency

---

## 8. Visual Feedback & Juice

### 8.1 Tension Effects

- **Screen Shake:** Subtle vibration that intensifies (amplitude: 0-8px)
- **Vignette:** Darkening edges that close in as danger approaches
- **Color Shift:** Background transitions from cool to warm (cyan → red)
- **Particle Effects:** Sparks, embers, electrical arcs appear at high tension
- **Avatar Trembling:** Player icons shake with increasing intensity

### 8.2 Event Feedback

- **Player Release:** Avatar shrinks/flies off with motion trail
- **Explosion:** Full-screen flash, massive shake, particle burst
- **Round Win:** Winner avatar pulses with glow, confetti burst
- **Match Win:** Elaborate celebration animation, leaderboard reveal

---

## 9. Progression System

### 9.1 Player Progression

- **XP System:** Earn XP from matches (win, participate, achievements)
- **Levels:** 1-50+, unlocking cosmetics at milestones
- **Stats Tracking:** Matches played, win rate, average release position, clutch wins

### 9.2 Unlockables (Cosmetic Only)

- **Avatars:** Different character icons/shapes
- **Trails:** Custom release animation effects
- **Explosion Skins:** Different explosion visuals when you lose
- **Titles:** Display titles earned through achievements
- **Room Themes:** Host-selectable visual themes for the match

### 9.3 Achievements

Examples: "First Blood" (first win), "Nerves of Steel" (win 10 rounds as last out), "Chicken" (release first 5 times in a row), "Kamikaze" (explode 3 rounds in a row), "Clutch King" (win match after trailing)

---

## 10. Monetization Strategy

### 10.1 Model: Free-to-Play with Cosmetics

**Core principle:** No pay-to-win. All gameplay is free. Monetization through optional cosmetics only.

### 10.2 Revenue Streams

- **Cosmetic Store:** Avatars, trails, explosion skins (€0.99-€4.99)
- **Season Pass:** Seasonal cosmetics + XP boost (€4.99/season)
- **Ad-Free Upgrade:** One-time purchase to remove interstitial ads (€2.99)
- **Ads:** Optional rewarded ads for bonus XP, rare interstitials between matches

### 10.3 Monetization Ethics

No loot boxes. No gacha. No FOMO-driven limited exclusives (items return). No aggressive ad frequency. Respect the player.

---

## 11. Technical Architecture

### 11.1 Recommended Stack

| Layer | Technology Options |
|-------|-------------------|
| **Client** | React Native (Expo) / Flutter / Unity (overkill but viable) |
| **Realtime** | Supabase Realtime / Firebase RTDB / Socket.io |
| **Backend** | Node.js + Express / Deno / Go (for performance) |
| **Database** | PostgreSQL (Supabase) / Firebase Firestore |
| **Hosting** | Railway / Render / Fly.io (low-latency global) |
| **Auth** | Firebase Auth / Supabase Auth / Clerk |

### 11.2 Latency Requirements

- **Target RTT:** <100ms for acceptable gameplay
- **Sync precision:** ±50ms tolerance between clients
- **Server regions:** EU, US-East, US-West minimum for MVP

---

## 12. Development Scope

### 12.1 MVP (v0.1.0)

**Goal:** Playable prototype proving core fun. ~4-6 weeks solo dev.

1. Core 1-button hold/release mechanic
2. Room creation with shareable code
3. 2-8 player support
4. Classic mode only
5. Basic tension bar + audio
6. Simple scoring and round results
7. Placeholder art (functional, not polished)

### 12.2 Beta (v0.5.0)

**Goal:** Feature-complete for testing. ~8-12 weeks from MVP.

1. All 4 core game modes
2. Polished UI/UX with final art style
3. Complete audio implementation
4. Account system with basic progression
5. Initial cosmetics (5-10 per category)
6. Tutorial/onboarding flow
7. Performance optimization

### 12.3 Launch (v1.0.0)

**Goal:** App Store/Play Store ready. ~4-6 weeks from Beta.

- Monetization integration (IAP, no ads skins only)
- Season pass system
- Expanded cosmetic library
- Analytics and crash reporting
- Localization (EN, IT, ES, FR, DE minimum)
- App Store assets and marketing materials

---

## 13. Risk Analysis

| Risk | Impact | Mitigation |
|------|--------|------------|
| **Latency** 🔴 | Game unplayable with >150ms variance | Server-authoritative timing, client prediction, multi-region deployment |
| **Cheating** 🔴 | Bots can perfectly time releases | Random variance, behavioral detection, social reporting |
| **Retention** 🟡 | Simple mechanic may bore quickly | Diverse modes, progression depth, social features, seasonal content |
| **Discovery** 🟡 | Crowded app stores, hard to stand out | TikTok-friendly content, streamer outreach, viral room sharing |
| **Scope Creep** 🟢 | Feature bloat delays launch | Strict MVP definition, cut ruthlessly, ship early |

---

## 14. Immediate Next Steps

### 14.1 Week 1-2: Technical Foundation

- Set up project with chosen stack (recommend: React Native + Expo + Supabase)
- Implement basic WebSocket connection for realtime sync
- Create room creation/joining flow
- Test latency between 2 devices

### 14.2 Week 3-4: Core Mechanic

- Implement hold/release detection
- Create server-side round timer with hidden limit
- Build basic tension bar UI
- Add scoring logic and round results

### 14.3 Week 5-6: Polish & Test

- Add basic audio (heartbeat, explosion)
- Implement screen shake and visual feedback
- Playtest with friends, iterate on feel
- Document bugs and balance issues

### 15 Tech stack
React Native + Expo + Supabase.
Why:

Expo = fastest path to iOS/Android from one codebase, zero native config headaches
Supabase Realtime = WebSocket sync out of the box, Postgres underneath, generous free tier
We already know React from Dice Rush work

Alternative if latency becomes a bottleneck: swap Supabase Realtime for raw Socket.io on a Node.js backend hosted on Fly.io (edge deployment = lower ping).

---

*— End of Document —*

*EDGE GDD v1.0 — November 2025*
