const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const mobileInput = document.getElementById("mobileInput");
const mobileInputBox = document.getElementById("mobileInputBox");

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const wordsList = [
  "idea","talk","future","impact","vision",
  "innovation","disruption","sustainability",
  "leader","change","think","create","algorithm","binary",
  "cache","cloud","compiler","data","debug",
  "digital","encryption","firewall","hardware","interface","kernel",
  "network","protocol","server","software","syntax","system",
  "variable","neural","machine","learning","model","dataset",
  "prediction","automation","robotics","intelligence"
];

let fallingWords = [];
let input = "";
let score = 0;
let running = false;
let lives = 4;

let wave = 1;
let wordsSpawned = 0;
let wordsCompleted = 0;

let wordsPerWave = 1;
let baseSpeed = 0.2;

let spawnTimer = 0;
let waveDelay = 0;

let loadProgress = 0;

/* LOADING */
function startLoading(){
  const interval = setInterval(() => {
    loadProgress += Math.random() * 10;

    if(loadProgress >= 100){
      loadProgress = 100;
      clearInterval(interval);

      document.getElementById("loadingScreen").style.display = "none";
      document.getElementById("start").style.display = "flex";
    }

    document.getElementById("progress").style.width = loadProgress + "%";
  }, 150);
}

window.onload = () => {
  mobileInputBox.style.display = "none";
  startLoading();
};

/* START */
function startGame(){
  document.getElementById("start").style.display="none";
  mobileInputBox.style.display = "flex";
  mobileInput.value = "";
  init();
  loop();
}

function restartGame(){
  document.getElementById("gameOver").style.display="none";
  mobileInputBox.style.display = "flex";
  mobileInput.value = "";
  init();
  loop();
}

/* INIT */
function init(){
  fallingWords = [];
  input = "";
  score = 0;
  lives = 4;

  running = true;

  wave = 1;
  wordsSpawned = 0;
  wordsCompleted = 0;

  wordsPerWave = 1;
  baseSpeed = 0.2;

  spawnTimer = 0;
  waveDelay = 0;
}

/* MOBILE INPUT */
mobileInput.addEventListener("input", () => {
  input = mobileInput.value.toLowerCase();
});

/* NEXT WAVE */
function nextWave(){
  wave++;
  wordsSpawned = 0;
  wordsCompleted = 0;

  wordsPerWave += 1;
  baseSpeed += 0.05;

  waveDelay = 60;
}

/* SPAWN */
function spawnWord(){
  const word = wordsList[Math.floor(Math.random()*wordsList.length)];

  fallingWords.push({
    text: word,
    x: Math.random()*(canvas.width-150),
    y: 0,
    speed: baseSpeed + Math.random()*0.3
  });

  wordsSpawned++;
}

/* UPDATE */
function update(){

  if(waveDelay > 0){
    waveDelay--;
    return;
  }

  spawnTimer++;

  if(wordsSpawned < wordsPerWave && spawnTimer > 40){
    spawnWord();
    spawnTimer = 0;
  }

  fallingWords.forEach(w => {
    w.y += w.speed;

    if(w.y > canvas.height){
      lives--;
      wordsCompleted++;

      fallingWords = fallingWords.filter(f => f !== w);

      if(lives <= 0){
        endGame();
      }
    }
  });

  for(let i=0;i<fallingWords.length;i++){
    if(fallingWords[i].text === input){
      fallingWords.splice(i,1);
      score += 10;
      wordsCompleted++;
      input = "";
      mobileInput.value = "";
      break;
    }
  }

  if(wordsCompleted >= wordsPerWave && fallingWords.length === 0){
    nextWave();
  }
}


function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  ctx.font = window.innerWidth < 600 ? "16px Arial" : "22px Arial";

  ctx.lineWidth = 3;
  ctx.strokeStyle = "black";

  fallingWords.forEach(w => {
    ctx.strokeText(w.text, w.x, w.y); 
    ctx.fillStyle = "white";
    ctx.fillText(w.text, w.x, w.y);
   });

  ctx.fillStyle = "red";
  ctx.fillText("TEDx CUSAT", 20, 30);

  ctx.fillStyle = "white";
  ctx.fillText("Score: " + score, 20, 60);
  ctx.fillText("Wave: " + wave, 20, 90);
  ctx.fillText("Lives: " + lives, 20, 120);
}


function loop(){
  if(!running) return;
  update();
  draw();
  requestAnimationFrame(loop);
}


function endGame(){
  running = false;
  mobileInputBox.style.display = "none";
  document.getElementById("gameOver").style.display="flex";
  document.getElementById("scoreText").innerText =
    "Score: " + score + " | Wave: " + wave;
}