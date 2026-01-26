# Viral Feeds — Product Requirements Document

## 1. Product Overview

Viral Feeds is a mobile app that enables users to make instant binary choices and immediately see how their decision compares to the majority. The core value proposition is answering the fundamental human question: "Am I like everyone else… or different?"

### Core Promise
The fastest way to know if you're like everybody else or not, with zero friction—no thinking, no posting, no explaining. Just choose → see → move on.

---

## 2. Target User

- **Demographics:** General public
- **Psychographics:** Curious, comparison-driven people
- **Primary Use Cases:** Boredom, self-discovery, reassurance, entertainment
- **Usage Pattern:** Short sessions, multiple times per day

---

## 3. Core User Flow

The app operates on a repeating loop designed to feel fast, addictive, and effortless:

1. Open app
2. See a binary choice (A vs B)
3. Tap one option to vote
4. Instantly see exact percentage split
5. Swipe to next choice
6. Repeat infinitely

---

## 4. Choice Categories (v1)

Viral Feeds features binary-only choices across four main categories:

- **Identity:** iPhone vs Android, Netflix vs Books
- **Lifestyle:** Gym vs Running, Morning vs Night
- **Taste:** Coffee vs Tea, Sweet vs Salty
- **Fun/Light:** Pizza vs Burger, Beach vs Mountain

Each choice is formatted as "A vs B" with no neutral/third options.

---

## 5. Content Strategy

- **Source:** System-generated and curated (no user-generated content in v1)
- **Quality Control:** Team maintains and updates choice pool
- **Goal:** Ensure speed and consistent quality

---

## 6. Results & Feedback

Immediately after voting, users see:

- **Exact percentage split** (e.g., "73% vs 27%")
- **Status label** that clearly communicates:
  - "You're in the majority"
  - "You're part of the minority (9%)"
- **Optional playful copy** to enhance engagement (e.g., "Not everyone thinks like you 🤔")

**No social features:** Comments, likes, or debates are excluded.

---

## 7. Authentication & Data Persistence

- **Voting without sign-up:** Users can vote without creating an account
- **Sign-up triggers:** Prompted when users want to:
  - Save voting statistics
  - Unlock personal profile
  - Track voting history
- **Login options:** Email, Apple, or Google (low-friction)

---

## 8. MVP Screen Specifications

Design 4–6 core screens:

1. **Splash/Intro Screen** – Light onboarding, minimal guidance
2. **Poll Feed Screen** – Main voting interface with binary choices
3. **Post-Vote Result Screen** – Instant feedback with percentage split and labels
4. **Sign-Up Screen** (Optional) – Lightweight authentication prompt
5. **User Profile/Stats Screen** – Basic personal voting statistics
6. **Settings Screen** – Minimal configuration options (e.g., preferences, logout)

---

## 9. Design Principles

- **Speed over polish:** Functionality and simplicity take priority
- **Minimal design:** Avoid over-design and unnecessary visual complexity
- **No animation obsession:** Animations should support the user flow, not distract
- **No edge cases:** Focus on the happy path; complexity deferred to future versions
- **Endless feed:** Prioritize the repeating choice loop and swipe navigation

---

## 10. Out of Scope (v1)

- User-generated content
- Social features (comments, likes, sharing)
- Advanced personalization
- Animation-heavy interactions
- Complex edge cases or error states