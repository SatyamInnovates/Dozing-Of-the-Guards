const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const playerSprite = new Image();
const walkingSprite = new Image();
const teleportSprite = new Image();
const attackSprite = new Image();
const lidbackground = new Image();
const descent_background = new Image();
const segment2_background = new Image();

let currentFrame = 0;
let frameTimer = 0;
const frameDuration = 125;
let gameState = "menu";
let previousGameState = "playing";
let losingArena = "playing";
const background = new Image();

let buttonx;
let buttony;
const buttonWidth = 240;
const buttonHeight = 55;
let linkX;
let linkY;
const linkWidth = 180;
const linkHeight = 25;
let dialogueIndex = 0;

let landingY ;
let groundY ;
const attackDamage = 100;
const attackRange = 900;
let walkFrame = 0;
let walkFrameTimer = 0;
const walkFrameDuration = 80;
let isWalking = false;
let wasWalking = false;

const dialogues = [
    "System:  An important task is running on the user's laptop",
    "System:  Oh no! It's a long task,and the user isn't near the laptop!!",
    "System:  Wait.. the laptop lid is closed too!! The task could be interrupted!!",
    "DozeGuard:  NO!! I'm here. Don't worry,system. Your session is under my protection!",
    "PowerSaver(Enemy): Who is this, blocking the system from sleeping?",
    "PowerSaver(Enemy): Wait what i can't unblock it, It's too safe it's not even harming system!!",
    "PowerSaver(Enemy): Still i need to stop it!! I am comingggg!!"
]

const Lid_Dialogues = [
    "DozeGuard: This place scares me!",
    "DozeGuard: I feel very fast!!",
    "DozeGuard: This must be the Closed Lid Arena",
    "DozeGuard: I need to save the work!"
]

const Lid_SpecialDialogues = [
    "DozeGuard: Whoa! This boss is too hard!",
    "LID ARENA: Hmm... you aren't that weak.",
    "LID ARENA: No... you defeated me!",
    "LID ARENA: I can no longer stop you.",
]

let activeLidDialogues = Lid_Dialogues;

const descentDialogues = [
    "DozeGuard: Huhh?? Where am i?",
    "DozeGuard: What happends to PowerSaver?",
    "System: PowerSaver is dead!!",
    "DozeGuard: finally!!"
]

let playerHalfDia = false;
let bosshalfDia = false;

let lidDialogueIndex =  0;

let segment2Dialogue = "Why is seems litlly blurry??";
let segment3Dialgue = "Wait! It's too work. Let's move forward";

let descentDialogueActive = false;
let descentDialogueIndex = 0;
let segment2DialogueActive = false;
let segment3DialogueActive = false;

let showControls = true;
let controlsTimer = 0;
const controlsDuration = 5000;


const lidBossIdleImages = [
    new Image(),
    new Image(),
    new Image(),

];


const lidBossFightImages = [
    new Image(),
    new Image(),
    new Image(),
    new Image()
];


lidBossIdleImages[0].src = "assets/enemy/LidClosed/lid1.png";
lidBossIdleImages[1].src = "assets/enemy/LidClosed/lid2.png";
lidBossIdleImages[2].src = "assets/enemy/LidClosed/lid8.png";


lidBossFightImages[0].src = "assets/enemy/LidClosed/fight1.png";
lidBossFightImages[1].src = "assets/enemy/LidClosed/flight2.png";
lidBossFightImages[2].src = "assets/enemy/LidClosed/flight3.png";
lidBossFightImages[3].src = "assets/enemy/LidClosed/flight4.png";



background.src = "assets/DozeGuard-background.png";
playerSprite.src = "assets/mech-bot/mech-bot-idle.png";
walkingSprite.src = "assets/mech-bot/mech-bot-march.png";
teleportSprite.src = "assets/mech-bot/dozeguard-teleport-sheet.png"
attackSprite.src = "assets/mech-bot/mech-bot-laser.png"
descent_background.src = "assets/maps/aa.png"
lidbackground.src = "assets/maps/closed-lid.png"
segment2_background.src = "assets/maps/blur.png"

let gameOverButtonX;
let gameOverButtonY;
const gameOverButtonWidth = 220;
const gameOverButtonHeight = 50;

let teleporting = false;
let teleportFrame = 0;
let teleportFrameTimer = 0;
let teleportTarget = null;
const teleportFrameDuration = 60;
let transitionTimer = 0;
const  transitionDuration =  150;

let isAttacking = false;
let laserActive = false;
let laserDuration = 150;
let laserTimer = 0;
let attackFrame = 0;
let attackFrameTimer = 0;
const attackFrameDuration = 100;
const totalAttackFrames = 10;



const backgroundMusic = new Audio("assets/sounds/background.mp3");
const ClickMusic = new Audio("assets/sounds/click.mp3");
const JumpMusic = new Audio("assets/sounds/jump.mp3") ;
const TeleportMusic = new Audio("assets/sounds/teleport.mp3")
const LaserMusic = new Audio("assets/sounds/laser.mp3");
const WinMusic = new Audio("assets/sounds/win.mp3");
const LoseMusic = new Audio("assets/sounds/lose.mp3")
const ShieldMusic = new Audio("assets/sounds/shield_up.mp3")
const punchMusic = new Audio("assets/sounds/punch.mp3")
const lightningMusic = new Audio("assets/sounds/lightining.mp3")
const lidbackgroundMusic = new Audio("assets/sounds/BATTLE UNDER A BROKEN SKY.mp3")
backgroundMusic.loop = true;
backgroundMusic.volume = 0.7;

ClickMusic.volume = 0.4;
JumpMusic.volume = 0.4;
TeleportMusic.volume = 0.3;
LaserMusic.volume = 0.3;
WinMusic.volume = 0.4;
LoseMusic.volume = 0.4;
ShieldMusic.volume = 0.4
punchMusic.volume = 0.3
lightningMusic.volume = 0.3

lidbackgroundMusic.loop = true;
lidbackground.volume = 0.3;


let maxhealth = 500;
let health = maxhealth;



const pumpkin1 = new Image();
const pumpkin2 = new Image();
const pumpkin3 = new Image();
const pumpkin4 = new Image();
const pumpkin5 = new Image();

pumpkin1.src = "assets/enemy/pumpkin1.png";
pumpkin2.src = "assets/enemy/pumpkin2.png";
pumpkin3.src = "assets/enemy/pumpkin3.png";
pumpkin4.src = "assets/enemy/pumpkin4.png";
pumpkin5.src = "assets/enemy/pumpkin5.png";

let storyStarted = false;
const pumpkinImages = [
    pumpkin1,
    pumpkin2,
    pumpkin3,
    pumpkin4,
    pumpkin5
];

const pumpkinAttack = new Image();
pumpkinAttack.src = "assets/enemy/pumpkinAttack.png";



let gameScale = 1;
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    gameScale = Math.min(canvas.width / 1366,canvas.height / 768)

    jumpStrength = normalJumpStrength * gameScale;
    gravity = normalGravity * gameScale;
    landingY = canvas.height - 280 - 10;
    groundY = canvas.height - player.size - 10;
    boss.y = canvas.height - boss.size - 10;
    lidBoss.x = canvas.width - lidBoss.size - 10;
    lidBoss.y = groundY - 80
}



let facing = "right";
let botDropping = false;
const maxJumps = 3;
let jumpRemaining = maxJumps;
const normalJumpStrength = 20;
const normalGravity = 1.1;
let jumpStrength = normalJumpStrength;
let gravity = normalGravity;
let jumpVelocity = 0;
let isJumping = false;


let pumpkinFrame = 0;
let pumpkinFrameTimer = 0;
const pumpkinFrameDuration = 150;
let pumpkinAttackTimer = 0;
const pumpkinAttackInterval = 10000; 
let pumpkinSliding = false;
let pumpkinSlideDirection = 1;
let pumpkinSlideSpeed = 12;
let pumpkinSlideDuration = 500;
let pumpkinSlideTimer = 0;
let bossWarning = false
let bossWarningDuration = 1500;
let pumpkinDamageCooldown = 0;
const pumpkinDamageCooldownDuration = 1000;
const pumpkinContactDamage = 50;
const pumpkinAttackDamage = 100;
let pumpkinJumping = false;
let pumpkinJumpDirection = 1;
let bossWarningTimer = 0;
let nextJump = true;
let pumpkinJumpStartX = 0;
let pumpkinJumpStartY = 0;
let pumpkinJumpTargetX = 0;
let pumpkinFalling = false;



let victoryWebsiteX;
let victoryWebsiteY;
let victoryButtonX;
let victoryButtonY;
let victoryGithubX;
let victoryGithubY;

const victoryLinkWidth = 200;
const victoryLinkHeight = 30;

const platforms = [
    { x: 300, y: 500, width: 200, height: 20 },
    { x: 600, y: 400, width: 200, height: 20 },
    { x: 900, y: 300, width: 200, height: 20 }
];

let descentProgress = 0;
let descentSpeed = 2;
let descentSegment = 1;

const particles = [];
const totalparticles = 120;


for(let i=1;i<totalparticles;i++){
    particles.push({
        x:Math.random() * canvas.width,
        y:Math.random() * canvas.height,
        size:Math.random() * 3,
        speed: Math.random() * 1 + 0.2
    });
}

let lightIntensity = 0.8;
let flickerTimer = 0;
let nextFlicker = 1000;

const sparks = [];
const totalSparks = 8;
let sparkTimer = 0;
let nextSpark = 500;

let shieldActive = false;
let shieldDuration = 4000;
let shieldTimer = 0;

let shieldFlashTimer = 0;
const shieldFlashDuration = 200;
let shieldCooldownDuration = 6000;
let shieldCooldownRemaining = 0;

const bossHitParticles = [];


const player = {
    x: 120,
    y: -280,
    size: 280,
    speed: 10
};


const boss = {
    x: 800,
    y:groundY,
    size:360,
    speed:4,
    health:2000,
    maxHealth: 2000,
    isMoving: false,
    facing: "right"
}



const lidBoss = {
    x: 0,
    y: 0,
    size: 360,
    facing: "left",
    fighting: false,
    health:5000,
    maxHealth:5000
};

let lidBossFrame = 0;
let lidBossFrameTimer = 0;
const lidBossFrameDuration = 150;
let lidBossPunchCount = 0;
const lidBossMaxPunch = 3;
let lidBossAttacking = false;
const lidBossMaxPunches = 4;
let lidBossSliding = false;

const lidBossSpeed = 15;
const lidBossStopDistance = 100;

let lidBossCooldown = 0;
const lidBossCooldownDuration = 3000;
let lidBossDamageCooldown = 0;
const lidBossDamageCooldownDuration = 1000;
let lidBossContactCooldown =0;
const lidBossContactCooldownDuration = 1000;


let lightningActive = false;
let lightningTimer = 0;
const lightningDuration = 600;
let lightningCooldown = 0;
const lightningCooldownDuration = 20000;
let lightningHasHit = false;
let lightningFlashTimer = 0;

let lidFeatureOverlay = false;
let lidBossDefeat = false;
let pumpkinFeatureOverlay = false;


function closeLidOverlay(){
    lidFeatureOverlay = false;
    gameState = "victory";
    lidbackgroundMusic.pause();
    WinMusic.currentTime = 0;
    WinMusic.play();
}



const keys = {};
window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
    if (e.code === "Space" && !e.repeat && jumpRemaining > 0) {

        jumpVelocity = -jumpStrength;
        jumpRemaining--;
        isJumping = true;
        JumpMusic.currentTime = 0;
        JumpMusic.play();
    }

    if (e.key.toLowerCase() === "w" && !e.repeat && (gameState === "playing" || gameState === "lidbackground") ){
        teleport();
    }


    if (e.key.toLowerCase() === "j" && !e.repeat && (gameState === "playing" || gameState === "lidbackground") && !isAttacking){
        isAttacking = true;
        laserActive = true;
        laserTimer = 0;
        attackFrame = 0;
        attackFrameTimer = 0;
        hasHitBoss = false;
        LaserMusic.currentTime = 0;
        LaserMusic.play();
    }

    if (
        e.key.toLowerCase() === "e" &&
        !e.repeat &&
        (gameState === "lidbackground") &&
        shieldCooldownRemaining <= 0 && !shieldActive 
    ) {
        shieldActive = true;
        ShieldMusic.currentTime = 0.3;
        ShieldMusic.play()
        shieldTimer = 0;
    }

    if (e.key.toLowerCase() === "k" && !e.repeat && gameState === "lidbackground" && !lightningActive && lightningCooldown <= 0){
        lightningActive = true;
        lightningMusic.currentTime = 0;
        lightningMusic.play()
        lightningTimer = 0;
        lightningHasHit = false;
        lightningCooldown = lightningCooldownDuration;
        lightningFlashTimer = 150;
    }

    if (e.key === "Escape"){
        if (gameState === "playing" || gameState === "lidbackground"){
            previousGameState = gameState;
            gameState = "paused";
        } else if(gameState === "paused"){
            gameState = previousGameState;
        }
    }
});



window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas(); 



function teleport(){
    let selectedPlatform = null;
    for(let i=0;platforms.length > i;i++){
        if(platforms[i].y < player.y && (selectedPlatform === null || platforms[i].y > selectedPlatform.y)){
            selectedPlatform = platforms[i];
        }
    }

    if (selectedPlatform !== null && !teleporting){
        teleportTarget = selectedPlatform;
        TeleportMusic.currentTime = 0.4;
        TeleportMusic.play()
        teleporting = true;
        teleportFrame = 0;
        teleportFrameTimer = 0;
    }
}

function moveBoss(deltaFrames) {

    if (pumpkinSliding) {
        boss.isMoving = false;
        return;
    }

    if (pumpkinJumping) {

    const pumpkinCenter = boss.x + boss.size / 2;
    const playerCenter = player.x + player.size / 2;

    const distance = playerCenter - pumpkinCenter;

    const movement = Math.min(
        Math.abs(distance),
        pumpkinSlideSpeed * deltaFrames
    );

    boss.x += Math.sign(distance) * movement;
        boss.y -= pumpkinSlideSpeed * deltaFrames;

        if (boss.y <= 200) {
            pumpkinJumping = false;
            pumpkinFalling = true;
        }
    }


    if (pumpkinFalling) {
        boss.y += pumpkinSlideSpeed * deltaFrames;

        const pumpkinGroundY = canvas.height - boss.size - 10;

        if (boss.y >= pumpkinGroundY) {
            boss.y = pumpkinGroundY;
            pumpkinFalling = false;
        }
    }

    if (pumpkinJumping || pumpkinFalling) return;

    const playerCenter = player.x + player.size / 2;
    const bossCenter = boss.x + boss.size / 2;
    const distance = playerCenter - bossCenter;
    const stopDistance = 180;

    boss.isMoving = false;

    if (Math.abs(distance) > stopDistance) {
        const direction = Math.sign(distance);

        boss.facing = direction > 0 ? "right" : "left"; 

        const remainingDistance = Math.abs(distance) - stopDistance;

        const movement = Math.min(
            boss.speed * deltaFrames,
            remainingDistance
        );

        boss.x += direction * movement;
        boss.isMoving = true;
    }
}



function updatePlayerMovement(deltaFrames){
    if (teleporting) return;

    isWalking = false;

    if (keys["w"] || keys["arrowup"]){
        isWalking = true;
    }
    if (keys["s"] || keys["arrowdown"]){
        isWalking = true;
    }
    if (keys["a"] || keys["arrowleft"]) {
        player.x -= player.speed * deltaFrames;
        facing = 'left';
        isWalking = true;
    }
    if (keys["d"] || keys["arrowright"]) {
        player.x += player.speed * deltaFrames;
        facing = "right";
        isWalking = true;
    }


    player.x = Math.max(0, Math.min(canvas.width - player.size, player.x));
    player.y = Math.max(0, Math.min(canvas.height - player.size, player.y));

    if (!isJumping && player.y < groundY) {
        player.y += gravity * deltaFrames;
    }

    if (isJumping) {
        jumpVelocity += gravity * deltaFrames;
        player.y += jumpVelocity * deltaFrames;
        
        if (player.y >= groundY) {
            player.y = groundY;
            jumpVelocity = 0;
            jumpRemaining = maxJumps;
            isJumping = false;
        }
    }

    const playerGround = groundY - 30;

    if (player.y >= playerGround) {
        player.y = playerGround;
        jumpRemaining = maxJumps;
    }
}


function update(deltaFrames,deltaTime) {
    if (teleporting) return;
    if(pumpkinDamageCooldown > 0){
        pumpkinDamageCooldown -= deltaTime;
    }   


    updatePumpkinAttack(deltaTime, deltaFrames);
    moveBoss(deltaFrames);
    checkPumpkinContact();
    checkLaserHit();
    if (health <= 0){
        losingArena = "playing"
        gameState = "gameover";
        LoseMusic.currentTime = 0;
        LoseMusic.play()
    }
}




function updateShield(deltaTime){
    if (shieldFlashTimer > 0){
        shieldFlashTimer -= deltaTime;
    }

    if (shieldActive){
        shieldTimer += deltaTime

        if (shieldTimer >= shieldDuration){
            shieldActive = false;
            shieldTimer = 0;
            shieldCooldownRemaining = shieldCooldownDuration;
        }

    } else if(shieldCooldownRemaining > 0){
        shieldCooldownRemaining -= deltaTime;
        shieldCooldownRemaining = Math.max(0,shieldCooldownRemaining);
    }
}



function drawShield() {
    if (!shieldActive && shieldFlashTimer <= 0) return;

    const centerX = player.x + player.size / 2;
    const centerY = player.y + player.size / 2;

    if (shieldFlashTimer > 0){
        ctx.save();

        ctx.beginPath();
        ctx.ellipse(centerX,centerY,player.size * 0.65,player.size * 0.65,0,0,Math.PI * 2);

        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 8;
        ctx.shadowColor = "#00eaff";
        ctx.shadowBlur = 35;

        ctx.fill();
        ctx.stroke();
        ctx.restore();
        return;
    }

    ctx.save();

    ctx.beginPath();
    ctx.ellipse(
        centerX,
        centerY,
        player.size * 0.4,
        player.size * 0.4,
        0,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "rgba(0, 180, 255, 0.12)";
    ctx.strokeStyle = "#00eaff";
    ctx.lineWidth = 4;
    ctx.shadowColor = "#00eaff";
    ctx.shadowBlur = 25;

    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

function drawShieldCooldown() {
    const x = canvas.width - 250;
    const y = 30;
    const width = 220;
    const height = 18;

    const progress = 1 - (shieldCooldownRemaining / shieldCooldownDuration);

    ctx.save();

    ctx.fillStyle = "rgba(0, 10, 25, 0.8)";
    ctx.fillRect(x - 10, y - 25, width + 20, 65);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "left";

    if (shieldActive) {
        ctx.fillText("SHIELD ACTIVE", x, y - 8);
    } else if (shieldCooldownRemaining > 0) {
        ctx.fillText("SHIELD RECHARGING", x, y - 8);
    } else {
        ctx.fillText("SHIELD READY", x, y - 8);
    }

    ctx.fillStyle = "#263746";
    ctx.fillRect(x, y, width, height);
    ctx.fillStyle = shieldActive ? "#00eaff" : "#35e6a1";
    ctx.fillRect(x, y, width * progress, height);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, width, height);

    ctx.restore();
}


function drawLightningCooldown(){
    const x = canvas.width - 250;
    const y = 100;
    const width = 220;
    const height = 18;

    const progress = 1 - (lightningCooldown / lightningCooldownDuration);



    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "left";

    if (lightningCooldown > 0) {
        ctx.fillText("THUNDER RECHARGING", x, y - 8);
    } else {
        ctx.fillText("THUNDER READY", x, y - 8);
    }

    ctx.fillStyle = "#263746";
    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = "#35e6a1";
    ctx.fillRect(x, y, width * progress, height);

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, width, height);
} 



function updateControls(deltaTime) {
    if (!showControls) return;

    controlsTimer += deltaTime;

    if (controlsTimer >= controlsDuration) {
        showControls = false;
    }
}

function drawControls() {
    if (!showControls) return;

    const x = canvas.width / 2;
    const y = canvas.height / 2;

    ctx.save();

    ctx.fillStyle = "rgba(0, 10, 25, 0.75)";
    ctx.fillRect(x - 200, y - 65, 400, 130);

    ctx.strokeStyle = "#00eaff";
    ctx.strokeRect(x - 200, y - 65, 400, 130);

    ctx.textAlign = "center";
    ctx.fillStyle = "#00eaff";
    ctx.font = "bold 28px Arial";
    ctx.fillText("Press E to ACTIVATE SHIELD", x, y + 10);
    ctx.fillText("Press K for Thunder Strike",x,y+ 45)
    ctx.restore();   
}


function startPumpkinAttack(){
    const playerCenter = player.x + player.size / 2;
    const pumpkinCenter = boss.x + boss.size / 2;

    pumpkinSlideDirection = playerCenter > pumpkinCenter ? 1 : -1;
    boss.facing = pumpkinSlideDirection > 0 ? "right" : "left";
    
    pumpkinSliding = true;
    pumpkinSlideTimer = 0;

}

function startPumpkinJump(){
    pumpkinJumping = true;
    pumpkinFalling = false;

    const playerCenter = player.x + player.size / 2;
    const pumpkinCenter = boss.x + boss.size / 2
    pumpkinJumpTargetX = player.x + player.size / 2;
    pumpkinJumpDirection = playerCenter > pumpkinCenter ? 1 : -1;
}



function updatePumpkinAttack(deltaTime, deltaFrames){
    pumpkinAttackTimer += deltaTime;

    if (pumpkinAttackTimer >= pumpkinAttackInterval && !pumpkinSliding && !bossWarning && !pumpkinJumping && !pumpkinFalling){
        pumpkinAttackTimer = 0;
        bossWarning = true;
        bossWarningTimer = bossWarningDuration;
    }

    if (bossWarning) {
        bossWarningTimer -= deltaTime;

        if (bossWarningTimer <= 0) {
            bossWarning = false;
            if (nextJump){
                startPumpkinJump();
            }else {
                startPumpkinAttack()
            }
            nextJump = !nextJump
        }
    }



    if (pumpkinSliding) {
        const leftTarget = -boss.size;
        const rightTarget = canvas.width;

        boss.x += pumpkinSlideDirection * pumpkinSlideSpeed * deltaFrames;

        if (pumpkinSlideDirection === 1 && boss.x >= rightTarget) {
            boss.x = rightTarget;
            pumpkinSliding = false;
        }

        if (pumpkinSlideDirection === -1 && boss.x <= leftTarget) {
            boss.x = leftTarget;
            pumpkinSliding = false;
        }
    }
}



function damagePlayer(amount) {
    if (shieldActive) {
        shieldFlashTimer = shieldFlashDuration;
        console.log("Shield absorbed damage");
        return;
    }

    health -= amount;
    health = Math.max(0, health);
}

function checkPumpkinContact() {
    const playerBottom = player.y + player.size;

    const playerSideLeft = player.x + 50;
    const playerSideRight = player.x + player.size - 50;

    const pumpkinLeft = boss.x + 70;
    const pumpkinRight = boss.x + boss.size - 70;

    const playerNearGround =
        playerBottom > boss.y + 100;

    const touching =
        playerSideRight > pumpkinLeft &&
        playerSideLeft < pumpkinRight;

    if (
        touching &&
        playerNearGround &&
        pumpkinDamageCooldown <= 0
    ) {
        
        damagePlayer(pumpkinContactDamage);

        pumpkinDamageCooldown = pumpkinDamageCooldownDuration;
    }
}


function checkLidBossContact10() {
    const playerBottom = player.y + player.size;

    const playerSideLeft = player.x + 50;
    const playerSideRight = player.x + player.size - 50;

    const lidBossLeft = lidBoss.x + 70;
    const lidBossRight = lidBoss.x + lidBoss.size - 70;

    const playerNearGround =
        playerBottom > lidBoss.y + 100;

    const touching =
        playerSideRight > lidBossLeft &&
        playerSideLeft < lidBossRight;

    if (
        touching &&
        playerNearGround &&
        lidBossContactCooldown <= 0
    ) {

        damagePlayer(10);

        lidBossContactCooldown = lidBossContactCooldownDuration;
    }
}


function updateParticles(deltaFrames){
    for(let particle of particles){
        particle.y -= particle.speed * deltaFrames;
        if (particle.y < 0){
            particle.y = canvas.height;
            particle.x = Math.random() * canvas.width;
        }
    }
}

function drawParticles(){
    for (let paricle of particles){
        ctx.fillStyle = "greenyellow";
        ctx.beginPath();
        ctx.arc(paricle.x, paricle.y, paricle.size, 0, Math.PI * 2);
        ctx.fill();
    }
}



function updateFlicker(deltaTime) {
    flickerTimer += deltaTime;

    if (flickerTimer >= nextFlicker) {
        lightIntensity = Math.random() * 0.2 + 0.7;
        flickerTimer = 0;
        nextFlicker = Math.random() * 4000 + 3000;
    }
}


function createSpark(){
    sparks.push({
        x: Math.random() * canvas.width,
        y:Math.random() * canvas.height,
        life:150,
        size:Math.random() * 4 + 3,
        angle:Math.random() * Math.PI * 2
    })
}

function updateSparks(deltaTime) {
    sparkTimer += deltaTime;

    if (sparkTimer >= nextSpark) {
        createSpark();
        sparkTimer = 0;
        nextSpark = Math.random() * 1500 + 500;
    }

    for (let spark of sparks) {
        spark.life -= deltaTime;
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
        if (sparks[i].life <= 0) {
            sparks.splice(i, 1);
        }
    }
}

function drawSparks() {
    for (let spark of sparks) {
        ctx.save();

        ctx.globalAlpha = spark.life / 150;
        ctx.strokeStyle = "#7df9ff";
        ctx.shadowColor = "#00eaff";
        ctx.shadowBlur = 15;
        ctx.lineWidth = spark.size;

        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(
            spark.x + Math.cos(spark.angle) * 1200,
            spark.y + Math.sin(spark.angle) * 1200
        );
        ctx.stroke();

        ctx.restore();
    } 
}


function animateBotDrop(){
    if (botDropping){
        player.y += 12;

        if (player.y >= landingY){
            player.y =  landingY;
            botDropping = false;
        }
    }
}

function drawBossWarning(){
    if(bossWarning){
        ctx.fillStyle = "red";
        ctx.font = "bold 35px Arial";
        ctx.textAlign = "center";

        ctx.fillText("!!" , boss.x + boss.size / 2,boss.y - 20)
    }
}


function drawBoss() {
    const image = pumpkinSliding ? pumpkinAttack : pumpkinImages[pumpkinFrame];

    ctx.save();

    if (boss.facing === "left") {
        ctx.translate(boss.x + boss.size, 0);
        ctx.scale(-1, 1);

        ctx.drawImage(
            image,
            0, boss.y,
            boss.size, boss.size
        );
    } else {
        ctx.drawImage(
            image,
            boss.x, boss.y,
            boss.size, boss.size
        );
    }

    ctx.restore();      
}

function drawLidBoss() {
    const images = lidBoss.fighting
        ? lidBossFightImages
        : lidBossIdleImages;

    const image = images[lidBossFrame];

    if (!image || !image.complete || image.naturalWidth === 0) return;

    ctx.save();

    if (lidBoss.facing === "left") {
        ctx.translate(lidBoss.x + lidBoss.size, 0);
        ctx.scale(-1, 1);

        ctx.drawImage(
            image,
            0,
            lidBoss.y,
            lidBoss.size,
            lidBoss.size
        );
    } else {
        ctx.drawImage(
            image,
            lidBoss.x,
            lidBoss.y,
            lidBoss.size,
            lidBoss.size
        );
    }

    ctx.restore();
}


function drawLightning(){
    if (!lightningActive) return;

    const centerX = lidBoss.x + lidBoss.size / 2;
    const startY = 0;
    const endY = lidBoss.y + 40;
    ctx.save()

    ctx.strokeStyle = "#7df9ff";
    ctx.lineWidth = 6;
    ctx.shadowColor = "#00eaff";
    ctx.shadowBlur = 25;
    ctx.beginPath();
    ctx.moveTo(centerX ,startY);
    ctx.lineTo(centerX - 35, endY * 0.25);
    ctx.lineTo(centerX + 25, endY * 0.5);
    ctx.lineTo(centerX - 20, endY * 0.75);
    ctx.lineTo(centerX, endY);
    ctx.stroke();
    ctx.restore();
}




function drawHealthBar() {
    const barWidth = 240;
    const barHeight = 65;
    const x = 30;
    const y = 30;

    ctx.fillStyle = "#07111b";
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.strokeStyle = "#0d415f";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, barWidth, barHeight);

    ctx.fillStyle = "#a5b6c3";
    ctx.textAlign = "left";
    ctx.font = "12px monospace";
    ctx.fillText("ROBOT INTEGRITY", x + 12, y + 18);

    const barX = x + 12;
    const barY = y + 27;
    const w = 216;
    const h = 12;
    const segments = 10;
    const gap = 3;

    const segmentWidth = (w - gap * (segments - 1)) / segments;

    for (let i = 0; i < segments; i++) {
        const segmentX = barX + i * (segmentWidth + gap);

        ctx.fillStyle = "#152630";
        ctx.fillRect(segmentX, barY, segmentWidth, h);

        if (i < (health / maxhealth) * segments) {
            ctx.fillStyle = "#35e6a1";
            ctx.fillRect(segmentX, barY, segmentWidth, h);
        }
    }

   
    ctx.fillStyle = "#35e6a1";
    ctx.font = "bold 14px monospace";
    ctx.fillText(`${health}%`, x + 12, y + 55);

}



function drawBossHealthBar() {
    const barWidth = 500;
    const barHeight = 65;
    const x = (canvas.width - barWidth) / 2;
    const y = 30;


    ctx.fillStyle = "#07111b";
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.strokeStyle = "#5f1520";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, barWidth, barHeight);
    ctx.fillStyle = "#ff4d5a";
    ctx.textAlign = "left";
    ctx.font = "bold 14px monospace";
    ctx.fillText("POWERSAVER CORE", x + 12, y + 18);


    const barX = x + 12;
    const barY = y + 27;
    const w = barWidth - 24;
    const h = 12;
    const segments = 20;
    const gap = 3;

    const segmentWidth = (w - gap * (segments - 1)) / segments;

    for (let i = 0; i < segments; i++) {
        const segmentX = barX + i * (segmentWidth + gap);

       
        ctx.fillStyle = "#30151a";
        ctx.fillRect(segmentX, barY, segmentWidth, h);
        if (i < (boss.health / boss.maxHealth) * segments) {
            ctx.fillStyle = "#ff3548";
            ctx.fillRect(segmentX, barY, segmentWidth, h);
        }
    }

    const healthPercentage = Math.ceil(
        (boss.health / boss.maxHealth) * 100
    );

    ctx.fillStyle = "#ff4d5a";
    ctx.textAlign = "left";
    ctx.font = "bold 14px monospace";
    ctx.fillText(`${healthPercentage}%`, x + 12, y + 55);
}


function drawLidBossHealthBar() {
    const barWidth = 500;
    const barHeight = 65;
    const x = (canvas.width - barWidth) / 2;
    const y = 30;


    ctx.fillStyle = "#07111b";
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.strokeStyle = "#5f1520";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, barWidth, barHeight);
    ctx.fillStyle = "#ff4d5a";
    ctx.font = "bold 14px monospace";
    ctx.fillText("LID ARENA CORE", x + 12, y + 18);


    const barX = x + 12;
    const barY = y + 27;
    const w = barWidth - 24;
    const h = 12;
    const segments = 20;
    const gap = 3;

    const segmentWidth = (w - gap * (segments - 1)) / segments;

    for (let i = 0; i < segments; i++) {
        const segmentX = barX + i * (segmentWidth + gap);

       
        ctx.fillStyle = "#30151a";
        ctx.fillRect(segmentX, barY, segmentWidth, h);
        if (i < (lidBoss.health / lidBoss.maxHealth) * segments) {
            ctx.fillStyle = "#ff3548";
            ctx.fillRect(segmentX, barY, segmentWidth, h);
        }
    }

    const healthPercentage = Math.ceil(
        (lidBoss.health / lidBoss.maxHealth) * 100
    );

    ctx.fillStyle = "#ff4d5a";
    ctx.font = "bold 14px monospace";
    ctx.fillText(`${healthPercentage}%`, x + 12, y + 55);
}



function animateAttack(deltaTime){
    if (!isAttacking) return;

    if (laserActive) {
        laserTimer += deltaTime;
        if (laserTimer >= laserDuration) laserActive = false;
    }

    attackFrameTimer += deltaTime;
    if(attackFrameTimer >= attackFrameDuration){
        attackFrameTimer -= attackFrameDuration;
        attackFrame++

        if (attackFrame >= totalAttackFrames){
            isAttacking = false;
            attackFrame = 0;
            attackFrameTimer = 0;
        }
    }
}

function animatePumpkin(deltaTime) {
    pumpkinFrameTimer += deltaTime;

    if (pumpkinFrameTimer >= pumpkinFrameDuration) {
        pumpkinFrameTimer -= pumpkinFrameDuration;
        pumpkinFrame = (pumpkinFrame + 1) % 5;
    }
}

function checkLidBossContact() {
    const playerBottom = player.y + player.size;

    const playerSideLeft = player.x + 50;
    const playerSideRight = player.x + player.size - 50;

    const lidBossLeft = lidBoss.x + 70;
    const lidBossRight = lidBoss.x + lidBoss.size - 70;

    const playerNearGround =
        playerBottom > lidBoss.y + 100;

    const touching =
        playerSideRight > lidBossLeft &&
        playerSideLeft < lidBossRight;

    if (touching && playerNearGround && lidBossDamageCooldown <= 0) {
        damagePlayer(30);
        lidBossDamageCooldown = lidBossDamageCooldownDuration;
        punchMusic.currentTime = 0;
        punchMusic.play();
    }
}

function animateLidBoss(deltaTime) {
    lidBossFrameTimer += deltaTime;

    if (lidBossFrameTimer >= lidBossFrameDuration) {
        lidBossFrameTimer -= lidBossFrameDuration;

        lidBossFrame++;

        if (lidBoss.fighting) {
            if (lidBossFrame >= 4) {
                lidBossPunchCount++;
                checkLidBossContact()

                if (lidBossPunchCount < lidBossMaxPunches){
                    const playerCenter = player.x + player.size / 2;
                    const bossCenter = lidBoss.x + lidBoss.size / 2;
                    lidBoss.facing = playerCenter > bossCenter ? "right" : "left";
                    lidBoss.x = playerCenter - lidBoss.size / 2;
                    lidBossFrame = 0;
                } else {

                    lidBoss.fighting = false;
                    lidBossAttacking = false;
                    lidBossFrame = 0;
                    lidBossPunchCount = 0;
                    lidBossCooldown = lidBossCooldownDuration;
                }
            }
        } else {
            lidBossFrame = lidBossFrame % 3;
        }
    }
}

function startLidBossAttack() {
    if (lidBossAttacking) return;

    lidBossAttacking = true;
    lidBoss.fighting = true;
    lidBossPunchCount = 0;
    lidBossFrame = 0;
    lidBossFrameTimer = 0;
}

function moveLidBoss(deltaFrames,deltaTime) {
    if (lidBossAttacking) return;

    if (lidBossCooldown > 0){
        lidBossCooldown -= deltaTime;
        return;
    }
    const playerCenter = player.x + player.size / 2;
    const bossCenter = lidBoss.x + lidBoss.size / 2;

    const distance = playerCenter - bossCenter;

    lidBoss.facing = distance > 0 ? "right" : "left";

    if (Math.abs(distance) > lidBossStopDistance) {
        lidBossSliding = true;

        const movement = Math.min(
            Math.abs(distance) - lidBossStopDistance,
            lidBossSpeed * deltaFrames
        );

        lidBoss.x += Math.sign(distance) * movement;
    } else {
        lidBossSliding = false;
        
        startLidBossAttack();
        
    }
}


function checkLaserHit() {
    if (!isAttacking || hasHitBoss) return;

    const targetBoss = gameState === "playing" ? boss : lidBoss;
    const playerCenter = player.x + player.size / 2;
    const bossCenter = targetBoss.x + targetBoss.size / 2;
    const distance = bossCenter - playerCenter;
    const bossInFront = facing === "right" ? distance > 0 : distance < 0;

    if (bossInFront && Math.abs(distance) <= attackRange) {
        targetBoss.health -= attackDamage;
        targetBoss.health = Math.max(0, targetBoss.health);

        hasHitBoss = true;

        if (gameState === "playing") {
            createBossDamageParticles();

            if (boss.health <= 0) {
                pumpkinFeatureOverlay = true;

                WinMusic.currentTime = 0;
                WinMusic.play();
            }
        } else {
            createLidBossDamageParticles();
        }
    }
}


function drawLaser() {
    if (!laserActive) return;

    const laserY = player.y + player.size * 0.45;

    const startX = facing === "right"
        ? player.x + player.size * 0.9
        : player.x + player.size * 0.1;

    let endX = facing === "right"
        ? startX + attackRange
        : startX - attackRange;

    if (gameState === "playing" || gameState === "lidbackground") {
        const targetBoss = gameState === "playing" ? boss : lidBoss;
        const bossCenter = targetBoss.x + targetBoss.size / 2;
        const distance = bossCenter - (player.x + player.size / 2);
        const bossInFront = facing === "right" ? distance > 0 : distance < 0;

        if (bossInFront && Math.abs(distance) <= attackRange) {
            endX = facing === "right" ? targetBoss.x : targetBoss.x + targetBoss.size;
        }
    }

    ctx.save();
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(startX, laserY);
    ctx.lineTo(endX, laserY);
    ctx.strokeStyle = "rgba(0, 210, 255, 0.35)";
    ctx.lineWidth = 16;
    ctx.shadowColor = "#00d2ff";
    ctx.shadowBlur = 22;
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(startX, laserY);
    ctx.lineTo(endX, laserY);
    ctx.strokeStyle = "#16cfff";
    ctx.lineWidth = 7;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(startX, laserY);
    ctx.lineTo(endX, laserY);
    ctx.strokeStyle = "#eaffff";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(startX, laserY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#eaffff";
    ctx.shadowColor = "#00d2ff";
    ctx.shadowBlur = 18;
    ctx.fill();
    ctx.restore();
}



function createBossDamageParticles() {
    for (let i = 0; i < 15; i++) {
        bossHitParticles.push({
            x: boss.x + Math.random() * boss.size,
            y: boss.y + Math.random() * boss.size,

            vx: (Math.random() - 0.5) * 10,
            vy: (Math.random() - 0.5) * 10,

            size: Math.random() * 5 + 2,
            life: 500,
            maxLife: 500
        });
    }
}

function createLidBossDamageParticles() {
    for (let i = 0; i < 30; i++) {
        bossHitParticles.push({
            x: lidBoss.x + Math.random() * lidBoss.size,
            y: lidBoss.y + Math.random() * lidBoss.size,

            vx: (Math.random() - 0.5) * 16,
            vy: (Math.random() - 0.5) * 16,

            size: Math.random() * 7 + 3,
            life: 650,
            maxLife: 650,
            color: "#00eaff"
        });
    }
}




function updateBossDamageParticles(deltaFrames, deltaTime) {
    for (let particle of bossHitParticles) {
        particle.x += particle.vx * deltaFrames;
        particle.y += particle.vy * deltaFrames;

        particle.life -= deltaTime;
    }

    for (let i = bossHitParticles.length - 1; i >= 0; i--) {
        if (bossHitParticles[i].life <= 0) {
            bossHitParticles.splice(i, 1);
        }
    }
}


function drawBossDamageParticles() {
    for (let particle of bossHitParticles) {
        ctx.save();

        ctx.globalAlpha = particle.life / particle.maxLife;

        if (particle.color === "#00eaff") {
            ctx.strokeStyle = "red";
            ctx.shadowColor = "#ff0000";
            ctx.shadowBlur = 25;
            ctx.lineWidth = 3;

            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(
                particle.x - particle.vx * 2,
                particle.y - particle.vy * 2
            );
            ctx.stroke();

        } else {
            ctx.fillStyle = "orange";

            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        ctx.restore();
    }
}


function drawDescent(){
    if (descentSegment === 1){
    ctx.filter = "none";
    ctx.drawImage(descent_background,0,0,canvas.width,canvas.height);

    }


    if (descentSegment === 2){
    ctx.drawImage(segment2_background,0,0,canvas.width,canvas.height)
    ctx.filter = "none";
    }
}





function drawLidBackground(){
    if (lidbackground.complete && lidbackground.naturalWidth > 0){
        ctx.drawImage(lidbackground,0,0,canvas.width,canvas.height);
        ctx.fillStyle = `rgba(0, 0, 0, ${1 - lightIntensity})`;
        ctx.fillRect(0,0,canvas.width,canvas.height)
    }
}




function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const showingLidScreen = gameState === "lidbackground" || (gameState === "paused" && previousGameState === "lidbackground");
    
    if(showingLidScreen){
        drawLidBackground();
        drawParticles()
        drawSparks();
        drawShield();
        drawShieldCooldown()
        drawLightningCooldown();
    }else if(gameState !== "descent"){
        if (background.complete && background.naturalWidth > 0){
            ctx.drawImage(background,0,0,canvas.width,canvas.height)
        }
    }else{
        drawDescent();
    }
    if (teleporting) {
        const frameX = (teleportFrame % 10) * 256;
        const frameY = Math.floor(teleportFrame / 10) * 256;

        ctx.save();

        if (facing === "left") {
            ctx.translate(player.x + player.size, 0);
            ctx.scale(-1, 1);

            ctx.drawImage(
                teleportSprite,
                frameX, frameY, 256, 256,
                0, player.y, player.size, player.size
            );
        } else {
            ctx.drawImage(
                teleportSprite,
                frameX, frameY, 256, 256,
                player.x, player.y, player.size, player.size
            );
        }
        
        ctx.restore();


    }

    else if (playerSprite.complete && playerSprite.naturalWidth > 0) {
        let activeSprite;
        let activeFrame;
        let frameX;
        let frameY;

        if (isAttacking){
            activeSprite = attackSprite;
            activeFrame = attackFrame;

            frameX = (attackFrame % 8) * 256;
            frameY = Math.floor(attackFrame / 8) * 256;
        } else if (isWalking){
            activeSprite = walkingSprite;
            activeFrame = walkFrame;

            frameX = walkFrame * 256;
            frameY = 0;
        } else {
            activeSprite = playerSprite;
            activeFrame = currentFrame;
            
            frameX = (currentFrame % 8) * 256;
            frameY = Math.floor(currentFrame / 8) * 256;
        }

    

        ctx.save();

        if (facing == "left"){
            ctx.translate(player.x + player.size, 0);
            ctx.scale(-1,1);

            ctx.drawImage(
                activeSprite,frameX,frameY,256,256,0,player.y,player.size,player.size
            );

        }else {
            ctx.drawImage(activeSprite,frameX, frameY,256, 256,player.x, player.y,player.size, player.size);
        }

        ctx.restore();
    }
    

    drawLaser()
    

    if (gameState === "playing") {
        drawHealthBar();
        drawBoss();
        drawBossDamageParticles();
        drawBossWarning();
        drawBossHealthBar();
    }
    if (showingLidScreen) {
        drawHealthBar();

        if (!lidBossDead) {
            drawBossDamageParticles();
            drawLidBossHealthBar();
            drawLidBoss();
        }

        drawLightning();
    }
    
    
    if (gameState === "menu"){
        drawMenu()
    }
if (gameState === "story" || (gameState === "descent" && descentDialogueActive) || segment2DialogueActive || segment3DialogueActive || (showingLidScreen && lidDialogueActive)) {
    drawDialogue();
}


    if (gameState === "victory"){
        ctx.fillStyle = "#07111b";
        ctx.fillRect(0,0,canvas.width,canvas.height);

        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 50px Arial";
        ctx.textAlign = "center";

        ctx.fillText("You Won!", canvas.width / 2,canvas.height / 2 - 60);

        ctx.fillStyle = "#ffffff";
        ctx.font = "24px Arial";
        ctx.fillText(
            "DozeGuard win and completed your tasks without system interference.",canvas.width / 2,canvas.height / 2
        )

        victoryButtonX = canvas.width / 2 - gameOverButtonWidth / 2;
        victoryButtonY = canvas.height / 2 + 60;

        ctx.fillStyle = "#087cff";
        ctx.fillRect(victoryButtonX,victoryButtonY,gameOverButtonWidth,gameOverButtonHeight);
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";

        ctx.fillText("Return to menu",canvas.width / 2, victoryButtonY + 36);
        victoryWebsiteX = canvas.width / 2 - victoryLinkWidth / 2;
        victoryWebsiteY = victoryButtonY + 75;

        ctx.font = "16px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.textAlign = "center";

        ctx.fillText(
            "Visit DozeGuard Website ↗",
            canvas.width / 2,
            victoryWebsiteY + 20
        );


        victoryGithubX = canvas.width / 2 - victoryLinkWidth / 2;
        victoryGithubY = victoryWebsiteY + 35;

        ctx.fillStyle = "#35e6a1";

        ctx.fillText(
            "View GitHub Repository ↗",
            canvas.width / 2,
            victoryGithubY + 20
        );
    }



    if (gameState === "gameover"){
        ctx.fillStyle = "#07111b";
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle = "#ff3548";
        ctx.font = "bold 50px Arial";
        ctx.textAlign = "center";

        ctx.fillText("MISSION FAILED - DOZEGUARD DEFEATED", canvas.width / 2, canvas.height / 2)

        gameOverButtonX = canvas.width / 2 - gameOverButtonWidth / 2;
        gameOverButtonY = canvas.height / 2 + 60;

        ctx.fillStyle = "#087cff";
        ctx.fillRect(gameOverButtonX,gameOverButtonY,gameOverButtonWidth,gameOverButtonHeight);

        ctx.fillStyle = "white";
        ctx.font = "bold 22px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "Play again",canvas.width / 2,gameOverButtonY + 36
        )
    }

    if (gameState === "paused"){
        ctx.fillStyle = "white";
        ctx.font = "24px Arial";
        ctx.textAlign = "center";

        ctx.fillText("game paused",canvas.width / 2,canvas.height / 2);

        ctx.font = "16px Arial";
        ctx.fillText("Press ESC to resume",canvas.width / 2 , canvas.height / 2 + 35)
    }

    if (showingLidScreen){
        drawControls()
    }

    if (pumpkinFeatureOverlay){
        ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#0b1722";
        ctx.beginPath();
        ctx.roundRect(
            canvas.width / 2 - 350,
            canvas.height / 2 - 220,
            700,
            440,
            18
        );
        ctx.fill();

        ctx.strokeStyle = "#35e6a1";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 24px Arial";
        ctx.textAlign = "left";

        ctx.fillText("DOZEGUARD",canvas.width / 2 - 310,canvas.height / 2 - 165)

        ctx.fillStyle = "#82959f";
        ctx.font = "12px Arial";
        ctx.textAlign = "left";

        ctx.fillText("LAPTOP POWER MANAGEMENT",canvas.width / 2 - 310,canvas.height / 2 - 145)
        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 32px Arial";
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 34px Arial";
        ctx.textAlign = "left";

        ctx.fillText(
            "Your tasks. Without interruptions",
            canvas.width / 2 - 310,
            canvas.height / 2 - 70
        );
        ctx.fillStyle = "#aab8c2";
        ctx.font = "17px Arial";
        ctx.textAlign = "left";

        ctx.fillText("Keep your laptop awake while you step away", canvas.width / 2 - 310, canvas.height / 2 - 35
        );

        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 18px Arial";
        ctx.fillText("Keep Awake Mode",canvas.width / 2 - 310 ,canvas.height / 2 + 50);


        ctx.fillStyle = "#aab8c2";
        ctx.font = "15px Arial";

        ctx.fillText("Prevent automatic sleep for a selected duration or until manually stopped.", canvas.width / 2 - 310, canvas.height / 2 + 75);


        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 18px Arial";
        ctx.fillText("Background Operation", canvas.width / 2 - 310, canvas.height / 2 + 95);

        ctx.fillStyle = "#aab8c2";
        ctx.font = "15px Arial";
        ctx.fillText("Keep downloads, coding agents, and long-running tasks running while you step away.", canvas.width / 2 - 310, canvas.height / 2 + 120);
        
        ctx.fillStyle = "#35e6a1";
        ctx.beginPath();
        ctx.roundRect(canvas.width / 2 - 310,canvas.height / 2 + 155,210,42,8)
        ctx.fill();
        ctx.fillStyle = "#07111b";
        ctx.font = "bold 15px Arial";
        ctx.textAlign = "center";
        
        ctx.fillText("Visit DozeGuard",canvas.width / 2 - 205,canvas.height / 2 + 181);

        ctx.fillStyle = "#263744";
        ctx.beginPath();
        ctx.roundRect(canvas.width / 2 + 295,canvas.height / 2 - 195,35,35,8);
        ctx.fill();

        ctx.fillStyle = "white";
        ctx.font = "bold 22px Arial";
        ctx.textAlign = "center";

        ctx.fillText("x",canvas.width / 2 + 312,canvas.height / 2 - 170)

        ctx.fillStyle = "#aab8c2";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Click outside this panel to continue", canvas.width / 2, canvas.height / 2 + 205);
    }
    
    if (lidFeatureOverlay) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#0b1722";
        ctx.beginPath();
        ctx.roundRect(
            canvas.width / 2 - 350,
            canvas.height / 2 - 220,
            700,
            440,
            18
        );
        ctx.fill();

        ctx.strokeStyle = "#35e6a1";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 24px Arial";
        ctx.textAlign = "left";

        ctx.fillText("DOZEGUARD",canvas.width / 2 - 310,canvas.height / 2 - 165)

        ctx.fillStyle = "#82959f";
        ctx.font = "12px Arial";
        ctx.textAlign = "left";

        ctx.fillText("LAPTOP POWER MANAGEMENT",canvas.width / 2 - 310,canvas.height / 2 - 145)
        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 32px Arial";
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 34px Arial";
        ctx.textAlign = "left";

        ctx.fillText(
            "Keep your laptop awake.",
            canvas.width / 2 - 310,
            canvas.height / 2 - 70
        );
        ctx.fillStyle = "#aab8c2";
        ctx.font = "17px Arial";
        ctx.textAlign = "left";

        ctx.fillText("Even when the lid is closed.", canvas.width / 2 - 310, canvas.height / 2 - 35
        );

        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 18px Arial";
        ctx.fillText("Lid Mode",canvas.width / 2 - 310 ,canvas.height / 2 + 50);


        ctx.fillStyle = "#aab8c2";
        ctx.font = "15px Arial";

        ctx.fillText("Keep working even when your laptop lid is closed.", canvas.width / 2 - 310, canvas.height / 2 + 75);


        ctx.fillStyle = "#35e6a1";
        ctx.font = "bold 18px Arial";
        ctx.fillText("Battery Safety", canvas.width / 2 - 310, canvas.height / 2 + 95);

        ctx.fillStyle = "#aab8c2";
        ctx.font = "15px Arial";
        ctx.fillText("Set a minimum battery level for your sessions.", canvas.width / 2 - 310, canvas.height / 2 + 120);
        
        ctx.fillStyle = "#35e6a1";
        ctx.beginPath();
        ctx.roundRect(canvas.width / 2 - 310,canvas.height / 2 + 155,210,42,8)
        ctx.fill();
        ctx.fillStyle = "#07111b";
        ctx.font = "bold 15px Arial";
        ctx.textAlign = "center";
        
        ctx.fillText("Visit DozeGuard",canvas.width / 2 - 205,canvas.height / 2 + 181);

        ctx.fillStyle = "#263744";
        ctx.beginPath();
        ctx.roundRect(canvas.width / 2 + 295,canvas.height / 2 - 195,35,35,8);
        ctx.fill();

        ctx.fillStyle = "white";
        ctx.font = "bold 22px Arial";
        ctx.textAlign = "center";

        ctx.fillText("x",canvas.width / 2 + 312,canvas.height / 2 - 170)
    }
}




function animateIdle(deltaTime) {
    frameTimer += deltaTime;

    if (frameTimer >= frameDuration) {
        currentFrame = (currentFrame + 1) % 10;
        frameTimer -= frameDuration;


    }
}




function animateWalk(deltatime){
    walkFrameTimer += deltatime;

    if(walkFrameTimer >= walkFrameDuration){
        walkFrame = (walkFrame + 1) % 8;
        walkFrameTimer -= walkFrameDuration;
    }
}



function animateTeleport(deltaTime){
    if (!teleporting) return;

    teleportFrameTimer += deltaTime;
    if(teleportFrameTimer >= teleportFrameDuration){
        teleportFrameTimer -=  teleportFrameDuration;
        teleportFrame++;

        if (teleportFrame === 10){
            if (teleportTarget){
                player.y = teleportTarget.y - player.size;
                jumpRemaining =maxJumps;
                jumpVelocity = 0;
                isJumping = false
            }
        }
        if (teleportFrame >= 20){
                teleporting =false;
                teleportFrame = 0;
                teleportFrameTimer = 0;
                teleportTarget = null
            }
    }
}


function drawMenu() {
    const menux = canvas.width * 0.65;
    const menuy = canvas.height * 0.35;
    const glow = 12 + Math.sin(Date.now() / 180) * 5;


    
    ctx.textAlign = "center";
    ctx.font = "bold 14px monospace";
    ctx.fillStyle = "#35e6a1";
    ctx.fillText("● SYSTEM PROTECTION ONLINE", menux, menuy - 65);

    ctx.font = "bold 64px Arial";
    ctx.fillStyle = "#00aaff";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#00aaff";
    ctx.fillText("DOZEGUARD", menux, menuy);

    ctx.shadowBlur = 0;
    ctx.font = "16px Arial";
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("Protect the system. Keep the mission alive.", menux, menuy + 40);

    buttonx = menux - buttonWidth / 2;
    buttony = menuy + 75;
    ctx.shadowBlur = isButtonHovered ? glow : 0;
    ctx.shadowColor = "#35e6a1";

    const buttonGradient = ctx.createLinearGradient(
        buttonx,
        buttony,
        buttonx + buttonWidth,
        buttony
    );

    buttonGradient.addColorStop(0, "#087cff");
    buttonGradient.addColorStop(1, "#00aaff");

    ctx.fillStyle = buttonGradient;
    ctx.fillRect(buttonx, buttony, buttonWidth, buttonHeight);

    
    ctx.strokeStyle = "#35e6a1";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(buttonx, buttony, buttonWidth, buttonHeight);
    ctx.shadowBlur = 0;
    ctx.font = "bold 22px Arial";
    ctx.fillStyle = "#ffffff";

    ctx.fillText(
        "START GAME",
        buttonx + buttonWidth / 2,
        buttony + 36
    );
    ctx.font = "14px Arial";
    ctx.fillStyle = "#94a3b8";

    ctx.fillText(
        "An interactive promotional experience by DozeGuard",
        menux,
        buttony + 95
    );
    linkX = menux - linkWidth / 2;
    linkY = buttony + 113;

    ctx.font = "14px Arial";
    ctx.fillStyle = "#38bdf8";

    ctx.shadowBlur = isLinkHovered ? glow : 0;
    ctx.shadowColor = "#35e6a1";

    ctx.fillText(
        "Discover DozeGuard ↗",
        linkX + linkWidth / 2,
        linkY + linkHeight / 2
    );

    ctx.shadowBlur = 0;
}



function drawDialogue() {    
    ctx.fillStyle = "#071a32";
    ctx.fillRect(
        canvas.width * 0.1,
        canvas.height - 150,
        canvas.width * 0.7,
        110
    );

    ctx.font = "18px Arial";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    ctx.fillText(
        gameState === "lidbackground" ? activeLidDialogues[lidDialogueIndex]:segment3DialogueActive ? segment3Dialgue : segment2DialogueActive ? segment2Dialogue : gameState === "descent" ? descentDialogues[descentDialogueIndex] : dialogues[dialogueIndex],
        canvas.width * 0.13,
        canvas.height - 100
    );
    ctx.font = "14px Arial";
    ctx.fillStyle = "#38bdf8";
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";

    ctx.fillText(
        "CLICK TO CONTINUE →",
        canvas.width * 0.78,
        canvas.height - 55
    );

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
}

let mousex;
let mousey;
let isButtonHovered = false;
let isLinkHovered = false;


canvas.addEventListener("mousemove",(e) => {

    mousex = e.offsetX;
    mousey = e.offsetY;
})



function checkhover(){
    isButtonHovered = false;
    isLinkHovered = false;

}

let lidDialogueActive = true;

canvas.addEventListener("click", (e) => {
    const previousState = gameState;

    const rect = canvas.getBoundingClientRect();

    mousex = (e.clientX - rect.left) * (canvas.width / rect.width);
    mousey = (e.clientY - rect.top) * (canvas.height / rect.height);

    if (previousState === "playing" && pumpkinFeatureOverlay) {

        if (
            mousex >= canvas.width / 2 - 310 &&
            mousex <= canvas.width / 2 - 100 &&
            mousey >= canvas.height / 2 + 155 &&
            mousey <= canvas.height / 2 + 197
        ) {
            window.open("https://dozeguard.vercel.app/", "_blank");
            return;
        }

        
        const insideOverlay =
            mousex >= canvas.width / 2 - 350 &&
            mousex <= canvas.width / 2 + 350 &&
            mousey >= canvas.height / 2 - 220 &&
            mousey <= canvas.height / 2 + 220;

        if (
            !insideOverlay ||
            (
                mousex >= canvas.width / 2 + 295 &&
                mousex <= canvas.width / 2 + 330 &&
                mousey >= canvas.height / 2 - 195 &&
                mousey <= canvas.height / 2 - 160
            )
        ) {
            pumpkinFeatureOverlay = false;

            gameState = "descent";
            player.x = 80;
            player.y = 120;

            descentProgress = 0;
            descentSegment = 1;
            descentDialogueIndex = 0;
            descentDialogueActive = false;

            setTimeout(() => {
                descentDialogueActive = true;
            }, 800);
        }

        return;
    }

    if (previousState === "lidbackground" && lidFeatureOverlay){
        if (
            mousex >= canvas.width / 2 - 310 &&
            mousex <= canvas.width / 2 - 100 &&
            mousey >= canvas.height / 2 + 155 &&
            mousey <= canvas.height / 2 + 197
        ) {
            window.open("https://dozeguard.vercel.app/", "_blank");
            return;
        }

        const insideOverlay =
            mousex >= canvas.width / 2 - 350 &&
            mousex <= canvas.width / 2 + 350 &&
            mousey >= canvas.height / 2 - 220 &&
            mousey <= canvas.height / 2 + 220;

        if (!insideOverlay){
            closeLidOverlay();
            return
        }

        if (
            mousex >= canvas.width / 2 + 295 &&
            mousex <= canvas.width / 2 + 330 &&
            mousey >= canvas.height / 2 - 195 &&
            mousey <= canvas.height / 2 - 160
        ) {
            closeLidOverlay();
        }

        return;
    }


    if (
        previousState === "menu" &&
        mousex >= buttonx &&
        mousex <= buttonx + buttonWidth &&
        mousey >= buttony &&
        mousey <= buttony + buttonHeight
    ) {
        gameState = "story";
        dialogueIndex = 0;
        ClickMusic.currentTime = 0;
        ClickMusic.play();
        backgroundMusic.play();
        

    }

    if (
        previousState === "menu" &&
        mousex >= linkX &&
        mousex <= linkX + linkWidth &&
        mousey >= linkY &&
        mousey <= linkY + linkHeight
    ) {
        window.open("https://dozeguard.vercel.app/", "_blank");
    }

    if (previousState === "story") {
        ClickMusic.currentTime = 0;
        ClickMusic.play();
        dialogueIndex++;
        if (dialogueIndex == 3){
            botDropping = true;
            player.y = -player.size
            ClickMusic.currentTime = 0
            ClickMusic.play()
        }
        if (dialogueIndex >= dialogues.length) {
            gameState = "playing";
        }
    }
    if (
        previousState === "gameover" &&
        mousex >= gameOverButtonX &&
        mousex <= gameOverButtonX + gameOverButtonWidth &&
        mousey >= gameOverButtonY &&
        mousey <= gameOverButtonY + gameOverButtonHeight
    ) {
        health = maxhealth;
        player.x = 120;
        player.y = -player.size;
        boss.x = 800;
        boss.health = boss.maxHealth;
        pumpkinSliding = false;
        pumpkinAttackTimer = 0;
        pumpkinDamageCooldown = 0;
        isAttacking = false;
        hasHitBoss = false;
        jumpRemaining = maxJumps;
        jumpVelocity = 0;
        isJumping = false;
        teleporting = false;
        botDropping = false;
        dialogueIndex = 0;
        dialogueIndex = 0;

        if (losingArena === "lidbackground") {
            player.x = 50;
            player.y = groundY - 80;

            lidBoss.x = canvas.width - lidBoss.size - 10;
            lidBoss.y = groundY - 80;
            lidBoss.health = lidBoss.maxHealth;

            lidBoss.fighting = false;
            lidBossAttacking = false;
            lidBossPunchCount = 0;
            lidBossFrame = 0;
            lidBossCooldown = 0;
            lidBossContactCooldown = 0;

            lidDialogueActive = false;
            playerHalfDia = false;
            bosshalfDia = false;

            lightningActive = false;
            lightningCooldown = 0;
            shieldActive = false;
            shieldCooldownRemaining = 0;
            lidOverlayShown = false;

            lidFeatureOverlay = false
            gameState = "lidbackground";
        } else {
            gameState = "menu";
        }
        losingArena = "playing";
    }
        
    if (
        previousState === "victory" &&
        mousex >= victoryButtonX &&
        mousex <= victoryButtonX + gameOverButtonWidth &&
        mousey >= victoryButtonY &&
        mousey <= victoryButtonY + gameOverButtonHeight
    ) {
        health = maxhealth;
        player.x = 120;
        player.y = -player.size;

        boss.x = 800;
        boss.health = boss.maxHealth;
        pumpkinSliding = false;
        pumpkinAttackTimer = 0;
        pumpkinDamageCooldown = 0;
        isAttacking = false;
        hasHitBoss = false;

        jumpRemaining = maxJumps;
        jumpVelocity = 0;
        isJumping = false;
        teleporting = false;
        botDropping = false;

        dialogueIndex = 0;
        lidBoss.health = lidBoss.maxHealth;
        lidBoss.fighting = false;
        lidBossAttacking = false;
        lidBossDead = false;
        lidBossDying = false;
        lidDialogueIndex = 0;
        lidDialogueActive = true;
        playerHalfDia = false;
        bosshalfDia = false;
        lightningCooldown = 0;
        shieldActive = false;
        shieldCooldownRemaining = 0;
        descentSegment = 1;
        backgroundMusic.currentTime = 0;
        backgroundMusic.play();
        gameState = "menu"

    }
    if (
        previousState === "victory" &&
        mousex >= victoryWebsiteX &&
        mousex <= victoryWebsiteX + victoryLinkWidth &&
        mousey >= victoryWebsiteY &&
        mousey <= victoryWebsiteY + victoryLinkHeight
    ) {
        window.open("https://dozeguard.vercel.app/", "_blank");
    }
    if (
        previousState === "victory" &&
        mousex >= victoryGithubX &&
        mousex <= victoryGithubX + victoryLinkWidth &&
        mousey >= victoryGithubY &&
        mousey <= victoryGithubY + victoryLinkHeight
    ) {
        window.open("https://github.com/SatyamInnovates/DozeGuard/", "_blank");
    }

    if (previousState === "descent" && descentDialogueActive) {
        ClickMusic.currentTime = 0;
        ClickMusic.play()
        descentDialogueIndex++;

        if (descentDialogueIndex >= descentDialogues.length) {
            descentDialogueActive = false;
            player.y = rampY(player.x);
        }
    }

    if (previousState === "descent" && segment2DialogueActive ){
        ClickMusic.currentTime = 0;
        ClickMusic.play();
        
        segment2DialogueActive = false;
        player.y = rampY(player.x)
    }

    if (previousState === "descent" && segment3DialogueActive){
        ClickMusic.currentTime = 0;
        ClickMusic.play();
        segment3DialogueActive = false;
        player.y = rampY(player.x);
    }

    if (previousState === "lidbackground" && lidDialogueActive) {
        ClickMusic.currentTime = 0;
        ClickMusic.play();

        lidDialogueIndex++;

        if (lidDialogueIndex >= activeLidDialogues.length) {
            lidDialogueIndex = activeLidDialogues.length - 1;
            lidDialogueActive = false;
            activeLidDialogues = Lid_Dialogues;
        }
    }
});




function changeDescentScreen(){
    if(facing === "right" && player.x + player.size >= canvas.width - 10){
        descentSegment ++; 
        player.x = 0;


    if (descentSegment === 1){
        descentDialogueActive = true;
        descentDialogueIndex = 0;
    } else if (descentSegment === 2){
        setTimeout(() => {
            segment2DialogueActive = true;
        }, 1000);
    }else if(descentSegment === 3){
        setTimeout(() => {
            segment3DialogueActive = true;
        }, 800);
    }else if(descentSegment === 4){
        health = maxhealth;
        gameState = "lidbackground";
        lidbackgroundMusic.currentTime = 0;
        backgroundMusic.pause()
        lidbackgroundMusic.play();
        showControls = true;
        controlsTimer = 0
        player.x = 50;
        player.y = groundY - 80
        isWalking = false;
        lidDialogueIndex = 0;
        lidDialogueActive = true;
    } 
    }
}




function rampY(x) {
    const flatEnd = canvas.width * 0.30;
    const slopeEnd = canvas.width * 0.68;

    const flatY = canvas.height * 0.46;
    const slopeY = canvas.height * 0.57;

    const offset = player.size * 0.85;

    if (x < flatEnd) {
        return flatY - offset;
    }

    if (x < slopeEnd) {
        const progress = (x - flatEnd) / (slopeEnd - flatEnd);

        const surfaceY = flatY + (slopeY - flatY) * progress;

        return surfaceY - offset;
    }

    return slopeY - offset;
}


let lidOverlayShown = false;
let lidBossDying = false;
let lidBossDead = false;

function gameLoop(timestamp) {
    if (!gameLoop.lastTime) {
        gameLoop.lastTime = timestamp;
    }

    const deltaTime = timestamp - gameLoop.lastTime;
    const deltaFrames = deltaTime / (1000 / 60);
    gameLoop.lastTime = timestamp;
    if (gameState === "playing" && !pumpkinFeatureOverlay) {
        updatePlayerMovement(deltaFrames);
        update(deltaFrames,deltaTime)
    }

    if (gameState === "lidbackground" && !lidDialogueActive && !lidBossDead){
        updatePlayerMovement(deltaFrames);
    }
    


    if (gameState === "gameover") {
        draw();
        requestAnimationFrame(gameLoop);
        return;
    }



    if (isWalking !== wasWalking) {
        transitionTimer = transitionDuration;
        wasWalking = isWalking;
    }

    if (transitionTimer > 0) {
        transitionTimer -= deltaTime;
    }

    if (gameState !== "paused"){
        animateTeleport(deltaTime);
        if(isAttacking){
            animateAttack(deltaTime);

        }else if(isWalking){
            animateWalk(deltaTime)
        } else {
            animateIdle(deltaTime);
        }

        animateBotDrop(deltaTime);
        animatePumpkin(deltaTime);

    } 

    checkhover();
    animateBotDrop(deltaTime);

    animatePumpkin(deltaTime);


    if (gameState === "playing") {
        checkLaserHit();
        updateBossDamageParticles(deltaFrames, deltaTime);
    }

    if (gameState === "lidbackground"){
        updateBossDamageParticles(deltaFrames,deltaTime)
    }
    if (gameState === "lidbackground" && lightningActive && !lightningHasHit){
        lidBoss.health -= 400;
        lidBoss.health = Math.max(0,lidBoss.health);
        lightningHasHit = true;
    }

    if (gameState === "lidbackground"){
        checkLaserHit();
    }

    if (gameState === "lidbackground" && !lidDialogueActive && !lidBossDying && !lidBossDead){
        moveLidBoss(deltaFrames,deltaTime);
        animateLidBoss(deltaTime);
    }

    if (gameState === "lidbackground" && lidBoss.health <= 0 && !lidBossDying && !lidBossDead) {
        lidBossDying = true;
        lidDialogueActive = true;
        activeLidDialogues = Lid_SpecialDialogues.slice(2);
        lidDialogueIndex = 0;
    }

    if (gameState === "lidbackground" && lidBossDying && !lidDialogueActive && !lidBossDead){
        lidBossDead = true;
        lidOverlayShown = true;
        setTimeout(() => {
            lidFeatureOverlay = true;
        }, 500);
    }


    if (gameState === "descent" || gameState === "lidbackground") {
        isWalking = false;

        if (gameState === "lidbackground" ? !lidDialogueActive : !descentDialogueActive && !segment2DialogueActive && !segment3DialogueActive) {

            if (keys["a"] || keys["arrowleft"]) {
                player.x -= player.speed * deltaFrames;
                facing = "left";
                isWalking = true;
            }

            if (keys["d"] || keys["arrowright"]) {
                player.x += player.speed * deltaFrames;
                facing = "right";
                isWalking = true;
            }

            player.x = Math.max(0, Math.min(canvas.width - player.size, player.x));

            if (gameState === "descent") {
                player.y = rampY(player.x);
                changeDescentScreen();
            }
        }
    }



    if ( gameState === "lidbackground") {
        updateShield(deltaTime);
    }

    if (gameState === "lidbackground" ) {
        updateControls(deltaTime);
        updateParticles(deltaFrames);
        updateFlicker(deltaTime);
        updateSparks(deltaTime);

        }
    
    if (gameState === "lidbackground" && !lidBossDefeat && !lidBossDying && !lidBossDead)  {
        if (lidBossDamageCooldown > 0) {
            lidBossDamageCooldown -= deltaTime;
        }

        if (lidBossContactCooldown > 0) {
            lidBossContactCooldown -= deltaTime;
        }

        checkLidBossContact10();
    }

    if (gameState === "lidbackground" && health <= 0){
        losingArena = "lidbackground"
        gameState = "gameover";
        LoseMusic.currentTime = 0;
        LoseMusic.play();
    }

    if (gameState === "lidbackground" && !lidDialogueActive) {

        if (health <= maxhealth / 2 && !playerHalfDia) {
            playerHalfDia = true;

            activeLidDialogues = [Lid_SpecialDialogues[0]];
            lidDialogueIndex = 0;
            lidDialogueActive = true;
        }

        else if (lidBoss.health > 0 && lidBoss.health <= lidBoss.maxHealth / 2 && !bosshalfDia && !lidBossDying) { 
            bosshalfDia = true;

            activeLidDialogues = [Lid_SpecialDialogues[1]];
            lidDialogueIndex = 0;
            lidDialogueActive = true;
        }
    }

    if (gameState === "lidbackground"){
        if (lightningCooldown > 0){
            lightningCooldown -= deltaTime;
        }

        if (lightningActive){
            lightningTimer += deltaTime;

            if (lightningTimer >= lightningDuration){
                lightningActive = false;
            }
        }
    }


    draw();
    requestAnimationFrame(gameLoop);
}



requestAnimationFrame(gameLoop);

