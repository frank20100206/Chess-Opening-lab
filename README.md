# Opening Lab

A browser-based chess opening trainer and PGN review tool.

## Features

- Opening repertoire practice
- Built-in common opening lines
- Drag-and-drop chessboard
- Stockfish-powered PGN review
- Chess.com public game import
- Review labels such as Book, Best, Brilliant, Inaccuracy, Mistake, and Blunder
- Local browser storage for practice/review data

## Run locally

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Then open:

```txt
http://127.0.0.1:8765/index.html
```

## Deploy

This is a static site. It can be deployed with GitHub Pages, Netlify, Cloudflare Pages, or any static file host.

Make sure the `vendor/` directory is included.

## Third-party software

This project includes local copies of third-party browser libraries. See `THIRD_PARTY_NOTICES.md`.
