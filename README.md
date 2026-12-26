# Cuaderno de español

A complete beginner Spanish course (level A1) as a free web app: a 25-step roadmap, 62 word sets, 548 checked questions, readings with audio, and games. Every Spanish line has its English beside it.

**Open the site: https://devanshmangal17.github.io/cuaderno-de-espanol/**

**Read the notes in Spanish and English: [NOTES.md](NOTES.md)**

Based on the notes and teachings of **Kunjan Modi**.
Web app created by **Devansh Mangal**, with the help of AI.

## What is inside

| Section | What it does |
| --- | --- |
| Roadmap | 25 steps in 7 stages, from the alphabet to stem-changing verbs. Each has a rule, words, readings and exercises. |
| Course plan | 27 sessions you can tick off, each linked to its step. |
| Lectures | The 10 lecture PDFs behind the course, broken into word sets and exercises. |
| Exam practice | Reading, listening, speaking and writing, with their weights. |
| Units | 7 themed units with 25 word sets. |
| Study modes | Flashcards, Learn, Test and Listen. |
| Games | Match, Azulejos, Gems and Piñata. |
| Class memories | Photos and videos from the class. |
| My content | Add your own sets, cards and notes. |

There is a light and a dark theme. Progress is saved in your own browser. Audio uses the Spanish voice on your device.

## The units in English

| Unit | Spanish | English |
| --- | --- | --- |
| 1 | Hola Español | Hello, Spanish |
| 2 | Al aeropuerto y en la ciudad | At the airport and in the city |
| 3 | En el restaurante y el supermercado | In the restaurant and the supermarket |
| 4 | Reservando en el hotel/Airbnb | Booking a hotel or an Airbnb |
| 5 | Mi familia y yo | My family and I |
| 6 | De compras y dinero | Shopping and money |
| 7 | El tiempo y la salud | Weather and health |

## Add a photo or video

1. Upload the file to the `img` folder.
2. Add one line to `memories.js`, copying the one that is there. `kind` is `photo`, `video` or `link`. `on` can name a page to show it on too, such as `unit-3`.

Please add only pictures that everyone in them is happy to share.

## Run it yourself

There is nothing to install or build. Download the folder and open `index.html`, or serve it:

```
python3 -m http.server
```

## Files

| File | What it holds |
| --- | --- |
| `data.js` | Unit word sets |
| `lessons.js`, `lessons2.js` | Roadmap steps, exercises, answer keys and the course plan |
| `english.js` | English for Spanish-only lines |
| `memories.js` | List of class photos and videos |
| `app.js` | Storage, speech and answer checking |
| `views.js`, `roadmap.js`, `plan.js` | Pages |
| `modes.js`, `games.js` | Study modes and games |
| `style.css` | Design and themes |

## Content and rights

The lecture exercises, dialogues and room photos come from class material and belong to their owners. They are included for study. No licence to reuse them is given here.
