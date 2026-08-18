# Pixel Detective

A lightweight browser-based mystery game where you investigate evidence, identify suspects, and solve cases.

## About

Pixel Detective is a mini investigation game built with vanilla web technologies.

Each case presents a mystery, three suspects, and multiple pieces of evidence. Read the clues, connect the information, and make the correct accusation before you run out of lives.

## Features

- Multiple investigation cases
- Three suspects per case
- Interactive evidence system
- Clue inspection
- Case difficulty levels
- Score system
- Lives system
- Investigation bonuses
- Wrong-accusation penalty
- Game-over system
- Responsive interface
- No external libraries or dependencies

## Gameplay

1. Read the case description.
2. Examine the suspects.
3. Open the available evidence.
4. Review the evidence carefully.
5. Decide who is responsible.
6. Make your accusation.
7. Solve as many cases as possible before losing all three lives.

## Scoring

| Action | Score |
|---|---:|
| Review evidence | +10 |
| Solve a case | +100 |
| Investigation bonus | +0 to +100 |
| Wrong accusation | -25 |

Wrong accusations also cost one life.

## Controls

The game is entirely mouse-based.

- Click an evidence card to inspect it.
- Click **Mark as Reviewed** after reading a clue.
- Click a suspect's accusation button to submit your answer.
- Use **New Case** to move to another investigation.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser Local Storage

No frameworks, libraries, or backend are required.

## Project Structure

```text
pixel-detective/
│
├── index.html
├── style.css
├── script.js
└── README.md
