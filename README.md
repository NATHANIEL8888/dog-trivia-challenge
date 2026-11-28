# Dog Trivia Challenge

A kid-friendly dog trivia game with three levels: **Easy**, **Medium**, and **Hard**. Each level has a bank of 50 questions. Every game draws **15 questions at random** and shuffles the answer choices, so a replay is never quite the same.

Play it here: **https://nathaniel8888.github.io/dog-trivia-challenge/**

## How to play

1. Open the [live game](https://nathaniel8888.github.io/dog-trivia-challenge/) (or open `index.html` on your computer).
2. Pick Easy (Puppy Level), Medium (Good Dog Level), or Hard (Top Dog Level).
3. Read the question, look at the picture, and tap one of the four answers.
4. You’ll get instant feedback and a short fun fact.
5. After 15 questions, you’ll see your score and stars. You can play the same level again or pick a new one.

The game is designed for around age 10, works on phones, and needs no login.

## Run it locally

This is a static site. There is no build step.

```bash
# from this folder
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. You can also just open `index.html` directly.

## What’s in the repo

- `index.html`, `style.css`, `game.js`, `questions.js` — the game
- `images/` — one photo per question (`easy-01.jpg` through `hard-50.jpg`)
- `CREDITS.md` — source and license for every photo

## Image credits

Pictures come from [Wikimedia Commons](https://commons.wikimedia.org/) and the [Dog CEO API](https://dog.ceo/dog-api/). Wikimedia photos are used under the license on each file page (often Creative Commons or public domain). Dog CEO photos were downloaded from `images.dog.ceo`. Full source URLs, authors, and licenses are listed in [CREDITS.md](CREDITS.md).

The game code in this repository is available under the MIT License (see `LICENSE`). The photos keep their original licenses.
