# Habit Recovery App — Project Overview
> For the coding session — read this fully before writing any code.

---

## What Is This App?

A mobile app that helps **Indian males aged 17–30** quit porn and masturbation addiction. The app combines two things no other app currently does together:

1. **Streak-based gamification** (like Duolingo) to build daily habits
2. **Real human coach** assigned from Day 1 (like a personal trainer inside the app)

The app is **not** a generic habit tracker. It is built for a specific emotional user — someone who feels guilt, wants control, and needs both accountability and support.

---

## Target Users

| Segment | % of Users | Who They Are |
|---|---|---|
| Guilt-driven | 70–80% | Feel bad after relapsing, want to quit, struggle with self-control |
| Growth-driven | 20–30% | Want focus, discipline, "better version of myself" mindset |

**Demographics:** Indian males, 17–30 years old, Hindi and English speakers, India only (for now)

---

## Core USP

> **App + Personal Coach from Day 1.**

The app is the platform. The coach is the product. Every user gets a real human coach assigned within 1 minute of signup. The coach drives the entire program through the app.

---

## How It Works

### User Journey
1. User signs up and completes onboarding questionnaire
2. Coach is assigned within 1 minute via backend
3. Coach reviews onboarding answers
4. Day 2 onwards — coach starts the daily program

### Daily Program (Coach-Driven)
- **Morning call** — coach asks about night, sleep, energy, feelings
- **Evening call/chat** — optional, based on user need
- Coach decides daily challenges based on morning input
- Coach assigns daily exercises based on previous evening data
- Coach adds tips based on progress patterns
- Coach monitors patterns and helps break them gently

### Program Structure
| Plan | Duration |
|---|---|
| Trial | 7 days (free or low cost) |
| Short program | 21 days |
| Medium program | 30 days |
| Full program | 90 days |

After program completion — user is expected to self-manage without coach.

---

## App Features (User Side)

- Daily streak counter (Duolingo-style flame)
- Daily goals / challenges (coach-assigned)
- Daily exercises (coach-assigned)
- Daily tips (coach-assigned)
- Morning check-in flow
- Panic button (instant SOS for urge moments)
- Coach profile card + chat
- Progress tracking
- Streak history calendar

---

## UI Design Direction

### Two-DNA Design System

The app has two distinct visual identities that coexist in a single UI:

| DNA | Inspired By | Used For | Accent Color |
|---|---|---|---|
| **Streak DNA** | Duolingo | Streaks, daily challenges, XP, exercises, habit loops | Orange `#FF6B00` |
| **Coach DNA** | Doctor / clinical apps | Coach card, check-ins, recovery guidance, trust signals | Teal `#2EC4B6` |

The two DNAs are always present but each screen leans toward one. The split is visible from the splash screen — a flame icon (streak) and stethoscope icon (coach) side by side, split by a half-orange / half-teal bar.

### Style Reference
The UI is inspired by a combination of:

| App | What We Steal |
|---|---|
| **Blinkit / Zomato** | Pure black dark background, simple card layout, clean bottom nav, minimal clutter — Indian users already know this UI |
| **Duolingo** | Streak counter, daily goal cards, XP/reward feel, loss-aversion psychology, playful chips |
| **Doctor apps (Practo, 1mg)** | Clean trust cards, coach profile layout, clinical tone for recovery content, teal accents |
| **Headspace** | Warm non-judgmental tone, dark theme for sensitive topics, session card style |
| **Freeletics** | Coach card UI, morning check-in flow, coach-driven daily plan screen |

### Color Tokens
| Token | Value | Usage |
|---|---|---|
| `background` | `#0A0A0A` | All screens |
| `card` | `#1A1A1A` | All cards |
| `border` | `#2A2A2A` | Card borders, dividers |
| `white` | `#FFFFFF` | Primary headings |
| `grey` | `#8A8A8A` | Subtitles, descriptions |
| `streak` | `#FF6B00` | Streak DNA — flames, XP, active states |
| `streakDim` | `#2A1200` | Streak DNA — chip backgrounds |
| `coach` | `#2EC4B6` | Coach DNA — coach card, check-ins, trust |
| `coachDim` | `#0A2B2A` | Coach DNA — chip backgrounds |
| `achievement` | `#7F77DD` | Badges, milestones |

### Design Rules
- **No gradients** — flat and clean
- **No search bar** — this is not a browsing app
- **Bottom nav:** 4 tabs — Home, Coach, Streak, Profile
- Cards use `borderTopWidth: 2` with the DNA accent color to signal which DNA they belong to
- Chips (small labels) use dimmed background + accent text to label DNA type

### Why Dark Theme?
Users open this app at night, alone, in vulnerable moments. Dark UI feels private and safe. Bright UI feels exposing. All major porn-quit apps use dark for this reason.

---

## Home Screen Layout (Priority Screen)

Top to bottom:

1. **Header** — Date + "Hey, [Name]" greeting + streak flame icon top right
2. **Streak Card** — Large day number, "One week strong", progress bar
3. **Coach Card** — Avatar, name, online status, last message, chat button
4. **Today's Goals** — 3 task rows with checkbox, simple Zomato-style list
5. **Bottom Navigation** — Home / Coach / Streak / Profile

---

## Tech Stack (To Be Decided)

- **Platform:** iOS + Android (React Native recommended for both)
- **Languages in app:** English and Hindi
- **Backend needs:** Coach assignment logic, real-time chat, call scheduling, streak tracking
- **Coach management:** Admin panel (not a separate coach app — for now)

---

## What the Coding Session Should Build First

**Priority: Home Screen UI only**

Build the home dashboard screen matching the design direction above:
- Pure black background
- Streak card with orange accent
- Coach card with online status
- Today's goals list (3 items)
- Bottom navigation bar

Keep it simple. Blinkit-level simplicity. No animations needed in first version. Just clean, working UI.

---

## Important Notes for Developer

- This is a **sensitive topic app** — no aggressive colors, no shame language in UI copy
- Coach is always **visible and prominent** — never buried
- Streak is the **hero element** — always on top
- Panic button must be **easily accessible** — bottom of home screen or floating button
- All copy should feel like a **supportive friend**, not a clinical app
- Privacy feel is important — dark theme, no social sharing features initially

---

## App Name

Not finalized yet. Working title only.

---

*Last updated: May 2026*