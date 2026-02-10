const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const finalScoreEl = document.getElementById('finalScore');
const overlay = document.getElementById('overlay');
const restartBtn = document.getElementById('restart');
const restartBtn2 = document.getElementById('restart2');

const CELL = 20;
const COLS = Math.floor(canvas.width / CELL);
const ROWS = Math.floor(canvas.height / CELL);
let snake, dir, nextDir, apple, score, loopId, gameOver;

function init(){
  snake = [{x: Math.floor(COLS/2), y: Math.floor(ROWS/2)}];
  // start with length 4
  for(let i=1;i<4;i++) snake.push({x: snake[0].x - i, y: snake[0].y});
  dir = {x:1,y:0};
  nextDir = dir;
  score = 0;
  gameOver = false;
  placeApple();
  scoreEl.textContent = score;
  overlay.classList.add('hidden');
  if(loopId) clearInterval(loopId);
  loopId = setInterval(tick, 100);
}

function placeApple(){
  while(true){
    const p = {x: Math.floor(Math.random()*COLS), y: Math.floor(Math.random()*ROWS)};
    if(!snake.some(s=>s.x===p.x && s.y===p.y)){ apple = p; break; }
  }
}

function tick(){
  dir = nextDir;
  const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
  // collisions murs
  if(head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS){ endGame(); return; }
  // collision corps
  if(snake.some(s=>s.x===head.x && s.y===head.y)){ endGame(); return; }
  snake.unshift(head);
  // apple ?
  if(head.x === apple.x && head.y === apple.y){
    score += 1;
    scoreEl.textContent = score;
    placeApple();
  } else {
    snake.pop();
  }
  draw();
}

function endGame(){
  gameOver = true;
  clearInterval(loopId);
  finalScoreEl.textContent = score;
  overlay.classList.remove('hidden');
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // draw apple
  ctx.fillStyle = '#ff0000';
  ctx.fillRect(apple.x*CELL, apple.y*CELL, CELL, CELL);
  // draw snake
  ctx.fillStyle = '#bada55';
  for(let i=0;i<snake.length;i++){
    const s = snake[i];
    ctx.fillRect(s.x*CELL+1, s.y*CELL+1, CELL-2, CELL-2);
  }
}

window.addEventListener('keydown', e=>{
  const k = e.key;
  if(k === 'ArrowUp' && dir.y!==1) nextDir = {x:0,y:-1};
  if(k === 'ArrowDown' && dir.y!==-1) nextDir = {x:0,y:1};
  if(k === 'ArrowLeft' && dir.x!==1) nextDir = {x:-1,y:0};
  if(k === 'ArrowRight' && dir.x!==-1) nextDir = {x:1,y:0};
});

restartBtn.addEventListener('click', init);
restartBtn2.addEventListener('click', init);

//init();
