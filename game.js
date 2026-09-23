// New game.js — loads local assets, groups human+robot into a container, keyboard movement, bubble UI

const STORY = [
    { id: 1, scenario: "You find a lost wallet.", choices: ["Return it", "Keep it"] },
    { id: 2, scenario: "You see a child in danger.", choices: ["Help", "Ignore"] }
];

class MainScene extends Phaser.Scene {
    constructor(){ super({ key: 'MainScene' }); this.index = 0; }

    preload(){
        // load local svg assets
        this.load.svg('bg', 'assets/background.svg');
        this.load.svg('human', 'assets/character.svg');
        this.load.svg('robot', 'assets/robot.svg');
    }

    create(){
        const { width, height } = this.scale;
        // background
        this.bg = this.add.tileSprite(0, height*0.6, width, height*0.8, 'bg').setOrigin(0,0.2).setScrollFactor(0);

        // create a container that holds both human and robot so they move as one entity
        this.pair = this.add.container(width*0.5, height*0.5);
        const humanSprite = this.add.image(-48, 0, 'human').setDisplaySize(64,64);
        const robotSprite = this.add.image(48, 0, 'robot').setDisplaySize(64,64);
        this.pair.add([humanSprite, robotSprite]);

        // keyboard
        this.cursors = this.input.keyboard.createCursorKeys();

        // bubble-style scenario text (Phaser DOM element for easy styling)
        this.scenarioDOM = this.add.dom(width*0.5, height*0.12).createElement('div', { class:'bubble', style: 'max-width:760px; text-align:center' }, '');

        // choice area
        this.choiceDOM = this.add.dom(width*0.5, height*0.8).createElement('div', { style:'display:flex;gap:16px;justify-content:center;flex-wrap:wrap' }, '');

        // robot response
        this.robotDOM = this.add.dom(width*0.5, height*0.92).createElement('div', { class:'bubble', style:'max-width:760px;text-align:center' }, '');

        // Start with an instruction — scenarios are discovered by walking to them
        this.scenarioDOM.node.innerText = 'Use ← and → to move. Walk up to points of interest to discover scenarios.';
        this.choiceDOM.node.innerHTML = '';
        this.robotDOM.node.innerText = '';

        // encounter zones and state
        this.visited = new Set();
        this.awaitingInteraction = false; // when true, movement is paused
        this.zones = [];
        this.currentZone = null;
        this.computeZones();
        this.resize();
        this.scale.on('resize', this.resize, this);
    }

    resize(){
        const { width, height } = this.scale;
        if(this.bg) { this.bg.setDisplaySize(width, height*0.6); }
        if(this.scenarioDOM) { this.scenarioDOM.setPosition(width*0.5, height*0.12); }
        if(this.choiceDOM) { this.choiceDOM.setPosition(width*0.5, height*0.8); }
        if(this.robotDOM) { this.robotDOM.setPosition(width*0.5, height*0.92); }
        if(this.pair) { this.pair.setPosition(width*0.5, height*0.5); }
            // recompute zone positions on resize
            this.computeZones();
    }

        computeZones(){
            // place zones evenly across the horizontal space
            const { width } = this.scale;
            this.zones = STORY.map((s, i) => {
                // e.g., positions are at fractions across the width
                const x = (i + 1) * (width / (STORY.length + 1));
                return { index: i, x };
            });
        }

    update(time, dt){
            // move the pair left/right with arrow keys (disabled while interacting)
            if(!this.pair) return;
            const speed = 220 * (dt/1000);
            if(!this.awaitingInteraction){
                if(this.cursors.left.isDown){
                    this.pair.x -= speed;
                } else if(this.cursors.right.isDown){
                    this.pair.x += speed;
                }
            }
        // clamp within screen
        const w = this.scale.width;
        this.pair.x = Phaser.Math.Clamp(this.pair.x, 64, w-64);

        // simple parallax bg movement
        this.bg.tilePositionX = (this.pair.x - w/2) * 0.2;

            // check for nearby zone to trigger scenario
            if(!this.awaitingInteraction){
                for(const z of this.zones){
                    if(this.visited.has(z.index)) continue;
                    const dist = Math.abs(this.pair.x - z.x);
                    if(dist < 48){
                        // enter scenario
                        this.currentZone = z.index;
                        this.enterScenario(z.index);
                        break;
                    }
                }
            }
    }

    showScenario(){
            this.robotDOM.node.innerText = '';
            if(this.index >= STORY.length){
                this.scenarioDOM.node.innerText = 'The End — Thanks for playing!';
                this.choiceDOM.node.innerHTML = `<a class="choice-btn" href="/">Back to Menu</a>`;
                return;
            }

            const s = STORY[this.index];
            this.scenarioDOM.node.innerText = s.scenario + '\nWhat do you do?';

            // render choices as buttons
            this.choiceDOM.node.innerHTML = '';
            s.choices.forEach(choice =>{
                const btn = document.createElement('button');
                btn.className = 'choice-btn';
                btn.innerText = choice;
                btn.onclick = ()=> this.onHumanChoice(choice);
                this.choiceDOM.node.appendChild(btn);
            });
            // when scenario is shown, pause movement
            this.awaitingInteraction = true;
    }

        enterScenario(index){
            // center the pair on the zone for clarity
            const zone = this.zones[index];
            if(zone) this.pair.x = zone.x;
            this.index = index;
            this.showScenario();
        }

    onHumanChoice(choice){

        // show human choice locally
        this.robotDOM.node.innerText = `You chose: ${choice} — waiting for robot...`;

        // post to mock API
        fetch('/api/robot-choice', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ id: STORY[this.index].id, scenario: STORY[this.index].scenario, humanChoice: choice, choices: STORY[this.index].choices }) })
            .then(r=>r.json())
            .then(data=>{
                        this.robotDOM.node.innerText = `Robot: ${data.robotChoice} — ${data.reason}`;
                        // mark visited and resume movement after a short delay
                        this.visited.add(this.index);
                        this.time.delayedCall(1400, ()=>{
                            this.awaitingInteraction = false;
                            // if all scenarios visited, show end
                            if(this.visited.size >= STORY.length){
                                this.index = STORY.length;
                                this.showScenario();
                            } else {
                                // clear UI and resume exploring
                                this.scenarioDOM.node.innerText = 'You can continue exploring...';
                                this.choiceDOM.node.innerHTML = '';
                                this.robotDOM.node.innerText = '';
                            }
                        });
            })
            .catch(err=>{
                console.error(err);
                this.robotDOM.node.innerText = 'Robot: (error contacting server)';
                this.time.delayedCall(1400, ()=>{ this.index++; this.showScenario(); });
            });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [MainScene]
};

window.addEventListener('load', ()=>{
    new Phaser.Game(config);
});

