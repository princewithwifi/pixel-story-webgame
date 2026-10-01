const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('.'));  // Serve index.html and other files

app.post('/api/robot-choice', (req, res) => {
    const randomChoices = ["Return it", "Keep it", "Help", "Ignore"];
    const reasons = [
        "I follow a rule that favors returning lost items.",
        "I estimated lower risk by keeping it.",
        "I acted to minimize harm.",
        "I decided not to interfere."
    ];

    const robotChoice = randomChoices[Math.floor(Math.random() * randomChoices.length)];
    const reason = reasons[Math.floor(Math.random() * reasons.length)];
    // small delay to simulate thinking
    setTimeout(()=> res.json({ robotChoice, reason }), 200 + Math.random()*400);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
