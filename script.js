const board = document.querySelector('.board');
const blockHeight = 50;
const blockWidth = 50;
const rows = Math.floor(board.clientHeight / blockHeight);
const cols = Math.floor(board.clientWidth / blockWidth);
const startBtn = document.getElementById('start-btn');
const modal = document.querySelector('.modal');
const startGameBtn = document.getElementById('start-btn');
const gameoverModal = document.querySelector('.game-over');
const restartBtn = document.getElementById('restart-btn');
const highScoreEl = document.getElementById('high-score');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('time');

let score = 0;
let highScore = 0;
let time = `00-00`;
let highScoreStr = localStorage.getItem('highScore')||0;
highScoreEl.innerText = highScoreStr;
let timerInterval;


startBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    Intvalid = setInterval(() => {
        render();
    },500);
    timerInterval = setInterval(() => {
        let [min,sec] = time.split('-').map( t => parseInt(t));
        sec += 1;
        if (sec === 60) {
            min += 1;
            sec = 0;
        }
        time = `${min.toString().padStart(2,'0')}-${sec.toString().padStart(2,'0')}`;
        timerEl.innerText = time;
    },1000);
});



restartBtn.addEventListener('click', () => {
    blocks[ `${food.x}-${food.y}`].classList.remove('food');
    snake.forEach( segment => {
        blocks[ `${segment.x}-${segment.y}`].classList.remove('fill'); 
    });
    modal.style.display = 'none';
    direction = 'right';
    snake = [ 
        {
        x:1,y:3
      }
    ];
    food = {x:Math.floor(Math.random()*rows), y:Math.floor(Math.random()*cols)};
    Intvalid = setInterval(() => {
        render();
    },300);
    score = 0;
    time = `00-00`;
    scoreEl.innerText = score;
    timerEl.innerText = time;
   highScoreEl.innerText = highScore
});

let Intvalid = null;
let food = {x:Math.floor(Math.random()*rows), y:Math.floor(Math.random()*cols)};

const blocks = {};
let snake = [ 
    {
    x:1,y:3
  }
   
];

let direction = 'right';


for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        // block.innerText = `${r},${c}`;
        blocks[ `${r}-${c}`] = block;
    }
}

function render () {
    blocks[ `${food.x}-${food.y}`].classList.add('food');
    let head = null;
    if (direction === 'left') {
        head = { x: snake[0].x  , y: snake[0].y - 1 };
    } else if (direction === 'right') {
        head = { x: snake[0].x  , y: snake[0].y + 1 };
    } else if (direction === 'up') {
        head = { x: snake[0].x - 1 , y: snake[0].y  };
    } else if (direction === 'down') {
        head = { x: snake[0].x + 1 , y: snake[0].y  };
    }
    // Check for collisions with walls
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols ) {
        
       modal.style.display = 'flex';
       startGameBtn.style.display = 'none';
       gameoverModal.style.display = 'block';
        clearInterval(Intvalid);
        return;
    }
    snake.forEach( segment => {
        blocks[ `${segment.x}-${segment.y}`].classList.remove('fill'); 
    });
    snake.unshift(head);
    snake.pop();
   
    snake.forEach( segment => {
        blocks[ `${segment.x}-${segment.y}`].classList.add('fill'); 
    });
    // Check if head is on food
     if (head.x === food.x && head.y === food.y) {
      
        blocks[ `${food.x}-${food.y}`].classList.remove('food');
          food = {x:Math.floor(Math.random()*rows), y:Math.floor(Math.random()*cols)};
          blocks[ `${food.x}-${food.y}`].classList.add('food');
          snake.unshift({...snake[0]});
            score += 10;
            scoreEl.innerText = score;
            if (score > highScore) {
                highScore = score;
                localStorage.setItem('highScore', highScore.toString());
            }
      
    }
    
}
 Intvalid = setInterval(() => {
   
render();
},700);

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        if (direction !== 'down') {
            direction = 'up';
        }
    } else if (e.key === 'ArrowDown') {
        if (direction !== 'up') {
            direction = 'down';
        }
    }
    else if (e.key === 'ArrowLeft') {
        if (direction !== 'right') {
            direction = 'left';
        }
    }   
    else if (e.key === 'ArrowRight') {
        if (direction !== 'left') {
            direction = 'right';
        }
    }
});
function render () {
    blocks[`${food.x}-${food.y}`].classList.add('food');
    let head = null;
    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }

    // Wall collision
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        modal.style.display = 'flex';
        startGameBtn.style.display = 'none';
        gameoverModal.style.display = 'block';
        clearInterval(Intvalid);
        return;
    }

    // Self collision
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        modal.style.display = 'flex';
        startGameBtn.style.display = 'none';
        gameoverModal.style.display = 'block';
        clearInterval(Intvalid);
        return;
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });
    snake.unshift(head);
    snake.pop();
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    });

    // Food collision
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        blocks[`${food.x}-${food.y}`].classList.add('food');
        snake.unshift({ ...snake[0] });
        score += 10;
        scoreEl.innerText = score;
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('highScore', highScore.toString());
        }
    }
}





