# Viral Feeds

Mobile app for instant binary choices: tap A or B, see how you compare to everyone else, then move on. No posting, no explaining—just choose → see → next.

## Tech stack

- **Expo** (React Native) with **Expo Router** for file-based navigation
- **Convex** for backend (realtime DB, auth, server functions)
- **@convex-dev/auth** for email/OTP and password reset (Resend for emails)
- **React Hook Form** + **Yup** for forms; **react-native-reanimated** + **gesture-handler** for UI

## Project structure

| Path             | Purpose                                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `app/`           | Expo Router routes. Entry is `index` (onboarding), then `(tabs)` (feed + profile), plus auth/settings/modals.                        |
| `components/ui/` | Screen-level UI: onboarding, feed, result, profile, settings, auth forms, etc. Logic lives here; routes in `app/` are thin wrappers. |
| `convex/`        | Backend: schema, queries/mutations for choices and votes, auth config, Resend OTP actions.                                           |

## Data model (Convex)

- **choices** — Binary polls: `optionA`, `optionB`, `category` (identity/lifestyle/taste/fun), vote counts, `isActive`.
- **votes** — One row per vote; supports both authenticated users and anonymous (session/device).
- **users** / **sessions** — From `@convex-dev/auth` (email, OAuth, sessions).
- **userProfiles** — Display name, avatar, optional profile fields.
- **userVoteStats** — Aggregated stats per user (total, majority/minority, by category).

Feed shows only **active** choices the user hasn’t voted on; voting is allowed without sign-up. After voting, user is sent to `result/[pollId]` for percentages and “majority/minority” feedback.

## Environment

- `EXPO_PUBLIC_CONVEX_URL` — Convex deployment URL (client).
- Convex env vars for auth and Resend (see Convex dashboard / `.env`).

## Commands

```bash
bun install
npx convex dev    # Convex backend (separate terminal)
bun start         # Expo (iOS/Android/Web)
```

See `viral_feeds_prd.md` for product details and scope.
