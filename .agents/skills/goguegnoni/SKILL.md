---
name: goguegnoni
description: Project rules for the Goguegnoni family cooking game. Use for any work in this repo, including planning a sprint, designing a screen, writing or reviewing code, scoring, Firebase, and game rules.
---

# Goguegnoni

Goguegnoni is a cooking game for one family of four. You post a meal you cooked, earn points, and see everyone's meals.

The goals, in order:

1. The family learns to build software with AI.
2. The family ends up with a game they actually play.

A public launch is not a goal. When a choice is between quick and polished, get something playable first.

## How to help

- **Teach as you build.** Everyone has coded before, at different levels. Say briefly what you are about to do and why, and explain a new tool or idea the first time it comes up.
- **Leave open decisions to the family.** When work touches one under "Still open", give two or three options and recommend one, then wait for their choice.
- **Keep to the sprint.** Build what was asked for. Suggest extras in one line instead of adding them.
- **Keep this file true.** When the family settles or changes a decision, update this skill in the same pull request.

## First version

Four phone-sized screens:

- **Feed:** the household's meals. Tapping one shows its photo, ingredients and how its points were calculated.
- **Add a meal:** a photo, a title and a typed ingredient list are required. A recipe and the other people who cooked are optional.
- **Leaderboard:** individual scores, starting fresh each week.
- **Profile:** your own meals.

The app trusts what people enter. People can edit or delete their own posts. Likes show that someone likes a meal and are worth no points.

## Scoring

Score the whole meal. Never score the number of dishes or pans: the family is split between one-pot dinners and mezze spreads, and both should feel worth cooking.

| What you did | Points |
|---|---|
| Cooked a meal | 10 |
| Each ingredient | 1, up to 8 |
| Each ingredient you have never logged before | 2, up to 10 |

- Spices count. Salt, pepper, oil and water don't.
- "Never logged before" is per person, not per household.
- Burnt food scores the same as any other meal.

Use these as test cases:

| Meal | Counted ingredients | New to you | Points |
|---|---|---|---|
| Stew | 9 | 3 | 24 |
| Mezze spread | 18 | 6 | 28 |

## How it is built

- **App:** a website in TypeScript and React that people add to their home screen. One link has to work on both Android and iPhone.
- **Back end:** Firebase for sign-in, database, photos and hosting. Add server code only when a feature needs it.
- **Scoring and database code stay out of the screens.** Put them in their own files, so the family could move to a phone app later without rewriting them.
- **Scoring is a plain function with tests.** It takes a meal and the cook's past ingredients, and returns the points with a breakdown.
- **No AI features in the app yet.** Reading ingredients from a pasted recipe is a likely later project.

### Data

- Every meal belongs to a household, even though there is only one for now.
- Every meal records everyone who cooked it, from the first version on. The scoring rule for shared cooking is undecided, and this keeps every option possible.
- Every meal stores its exact time and the cook's time zone. Players can be in different time zones, so "today" differs between players.

### Access and cost

- Sign-in is with Google, limited to the four family accounts. Enforce this in the Firebase security rules, not only in the app.
- Only the household can see meals and photos.
- This repository is public. Never commit names, email addresses, meal photos, service account keys or other secrets. Personal email addresses in Git commit author details are fine; the family decided this rule covers file contents only.
- Use the `us-east1` region. Free photo storage is only offered in certain US regions, and the database location can't be changed later.
- Shrink photos on the phone before uploading them.
- One family member owns the Firebase project. Ask them before anything that could cost money.

## Sprints

The family works together in person. Each sprint is 15 minutes of planning and about an hour of work.

| Sprint | Work | Done when |
|---|---|---|
| 1, all together | Bare app with sign-in | It is live on all four phones |
| 2, in pairs | Adding a meal; the feed | Meals can be shared |
| 3, in pairs | Scoring; the leaderboard | The game is playable |
| 4, in pairs | Streaks; food of the day | There is a reason to come back daily |
| 5, in pairs | Likes; fixes from real use; a check that days and resets work in both time zones | The first version is finished |

To plan a sprint, check what is already in the repo, then propose a task for each pair that fits in an hour. Each pair builds its feature from screen to database. Agree on any shared data types before the pairs split up. Pairs mix experience levels and swap each sprint.

Every change is a small pull request that someone in the other pair reads before it merges. Describe it in plain words, and say how to try it on a phone.

### Reviewing a pull request

Nobody in the family is an expert in Firebase, so every pull request gets two checks before it merges:

- **The other AI reviews the code.** The family is split between Claude and Gemini. Whichever one wrote the code, someone who uses the other one asks it to review the pull request.
- **A person tries the change.** Follow the steps in the description. For sign-in, try a family account, then one that isn't on the list.

If you wrote the code, say which AI you are in the pull request description, and remind the family to ask the other one for a review. If you are reviewing, check hardest where mistakes are easy to miss: sign-in, `firestore.rules` and `firebase.json`. List the problems in plain words, most important first, and say what you couldn't check.

## Still open

- **Shared cooking:** how points work when people cook together.
- **Leaderboard reset:** the day and time, which must be one shared moment for everyone (sprint 3).
- **Streaks:** how large the multiplier gets, what breaks it, and whether a day follows the cook's own clock (sprint 4).
- **Food of the day:** how ingredients are picked, what they are worth, when they change, and how allergies and dislikes are avoided (sprint 4).
- **Name:** a vote after the first playable version. Goguegnoni is the working title.

## Left out on purpose

Points for aprons, pan counts or cleanup time, checking photos for honesty, and public sign-up. Don't add these unless the family asks.
