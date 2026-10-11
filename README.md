# Pixel Story Webgame

## In Simple Terms
- **What it is for:** A small 2D pixel-art adventure/story game playable in a browser.
- **What it does:** Renders a character, robot, and pixel scene in an HTML5 canvas while communicating with a lightweight local backend server.
- **How it works:** A browser frontend (`index.html`, `game.html`, `game.js`) runs the game loop and loads SVG art from `assets/`, backed by an Express server (`server.js`) that serves static files and mock API endpoints.

---

## Full Technical Details

### Files
- `index.html` & `game.html` — Entry and gameplay pages
- `style.css` — Layout and canvas styling
- `game.js` — Game state, rendering, and input logic
- `server.js` — Express backend server
- `assets/` — `background.svg`, `character.svg`, `robot.svg`
- `package.json` — Dependencies and `npm start` script

### Setup & Run
```bash
npm install
npm start
```
Then open `http://localhost:3000` in your browser.
