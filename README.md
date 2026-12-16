<p align="center">
  <img src="assets/character.svg" width="84" alt="Character"/>
  &nbsp;&nbsp;&nbsp;
  <img src="assets/robot.svg" width="84" alt="Robot"/>
</p>

<h1 align="center">Pixel Story Webgame</h1>

<p align="center">
  <strong>2D browser story &amp; moral-choice game with custom SVG art and an Express decision API</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Express_4-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/Frontend-HTML5_Canvas_%2B_SVG-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT">
</p>

> **In Simple Terms:** **Pixel Story Webgame** is a short interactive 2D browser game where your character and a robot companion face choices together. The browser draws the scene and characters using custom SVGs (`assets/`), while a tiny Node.js/Express server (`server.js`) generates the robot's decisions and reasoning over an API.

---

## 🎨 Visual Assets

<p align="center">
  <img src="assets/background.svg" width="460" alt="Game Background"/>
</p>

---

## ⚙️ How It Works

```text
Browser (index.html / game.html + game.js)
   │
   ├── Renders scene with assets/background.svg, character.svg, robot.svg
   │
   └── POST /api/robot-choice ──► Express server (server.js :3000)
                                      └── Returns { robotChoice, reason }
                                          ("Return it" | "Keep it" | "Help" | "Ignore")
```

---

## 📁 Project Structure

```text
pixel-story-webgame/
├── index.html          # Landing / intro screen
├── game.html           # Active game view
├── style.css           # Layout & scene styles
├── game.js             # Frontend game loop & API calls
├── server.js           # Express static server + POST /api/robot-choice
├── package.json        # Express ^4.18.2 dependency & npm start
└── assets/
    ├── background.svg  # Scene backdrop artwork
    ├── character.svg   # Player sprite
    └── robot.svg       # Robot companion sprite
```

---

## 🚀 Setup & Run

```bash
git clone https://github.com/princewithwifi/pixel-story-webgame.git
cd pixel-story-webgame
npm install
npm start
```

Open `http://localhost:3000` in your browser.

---

<p align="center">MIT License · Built by <a href="https://github.com/princewithwifi">princewithwifi</a></p>
