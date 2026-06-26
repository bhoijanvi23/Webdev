// script.js

const player = document.getElementById("player");
const coins = document.querySelectorAll(".coin");
const enemies = document.querySelectorAll(".enemy");
const platforms = document.querySelectorAll(".platform");

const scoreText = document.getElementById("score");
const coinText = document.getElementById("coins");
const livesText = document.getElementById("lives");

const flag = document.getElementById("flag");

const gameOverScreen = document.getElementById("gameOverScreen");
const winScreen = document.getElementById("winScreen");

let x = 100;
let y = 100;

let velocityY = 0;

let score = 0;
let collectedCoins = 0;
let lives = 3;

const gravity = 0.8;
const speed = 6;
const jumpPower = -16;

let jumping = true;

const keys = {};

setTimeout(()=>{
  document.getElementById("loadingScreen").style.display = "none";
},2000);

document.addEventListener("keydown",(e)=>{
  keys[e.key] = true;
});

document.addEventListener("keyup",(e)=>{
  keys[e.key] = false;
});


// Mobile Buttons
document.getElementById("leftBtn").ontouchstart = ()=>{
  keys["ArrowLeft"] = true;
};

document.getElementById("leftBtn").ontouchend = ()=>{
  keys["ArrowLeft"] = false;
};

document.getElementById("rightBtn").ontouchstart = ()=>{
  keys["ArrowRight"] = true;
};

document.getElementById("rightBtn").ontouchend = ()=>{
  keys["ArrowRight"] = false;
};

document.getElementById("jumpBtn").ontouchstart = ()=>{
  if(!jumping){
    velocityY = jumpPower;
    jumping = true;
  }
};

function update(){

  // Horizontal movement
  if(keys["ArrowRight"] || keys["d"]){
    x += speed;
    player.style.transform = "scaleX(1)";
  }

  if(keys["ArrowLeft"] || keys["a"]){
    x -= speed;
    player.style.transform = "scaleX(-1)";
  }

  // Jump
  if((keys[" "] || keys["ArrowUp"] || keys["w"]) && !jumping){
    velocityY = jumpPower;
    jumping = true;
  }

  // Gravity
  velocityY += gravity;
  y += velocityY;

  jumping = true;

  // Platform Collision
  platforms.forEach(platform=>{

    const p = platform.getBoundingClientRect();
    const pl = player.getBoundingClientRect();

    if(
      pl.right > p.left &&
      pl.left < p.right &&
      pl.bottom > p.top &&
      pl.bottom < p.top + 25 &&
      velocityY >= 0
    ){
      y = p.top - 70;
      velocityY = 0;
      jumping = false;
    }

  });

  // Coin Collection
  coins.forEach(coin=>{

    if(coin.style.display !== "none"){

      const c = coin.getBoundingClientRect();
      const pl = player.getBoundingClientRect();

      if(
        pl.right > c.left &&
        pl.left < c.right &&
        pl.bottom > c.top &&
        pl.top < c.bottom
      ){

        coin.style.display = "none";

        collectedCoins++;
        score += 100;

        coinText.innerText = collectedCoins;
        scoreText.innerText = score;

      }

    }

  });

  // Enemy Collision
  enemies.forEach(enemy=>{

    if(enemy.style.display !== "none"){

      const e = enemy.getBoundingClientRect();
      const pl = player.getBoundingClientRect();

      if(
        pl.right > e.left &&
        pl.left < e.right &&
        pl.bottom > e.top &&
        pl.top < e.bottom
      ){

        // Kill enemy
        if(velocityY > 0 && pl.bottom < e.top + 25){

          enemy.style.display = "none";

          velocityY = -10;

          score += 200;
          scoreText.innerText = score;

        }else{

          lives--;
          livesText.innerText = lives;

          x = 100;
          y = 100;

          if(lives <= 0){
            gameOver();
          }

        }

      }

    }

  });

  // Win Condition
  const flagRect = flag.getBoundingClientRect();
  const playerRect = player.getBoundingClientRect();

  if(
    playerRect.right > flagRect.left
  ){
    winGame();
  }

  // Fall death
  if(y > window.innerHeight){

    lives--;
    livesText.innerText = lives;

    x = 100;
    y = 100;

    if(lives <= 0){
      gameOver();
    }
  }

  // Camera Follow
  window.scrollTo(x - 300,0);

  // Update Position
  player.style.left = x + "px";
  player.style.top = y + "px";

  requestAnimationFrame(update);
}

function gameOver(){
  gameOverScreen.style.display = "flex";
}

function winGame(){
  winScreen.style.display = "flex";
}

update();