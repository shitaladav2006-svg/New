const grid = document.getElementById("grid");
const msg = document.getElementById("message");

let level = 1;
let score = 0;

let sequence = [];
let player = [];

let size = 3;
let playing = false;

let high =
localStorage.getItem("quantumHigh") || 0;

document.getElementById("high").textContent = high;

document.getElementById("startBtn")
.addEventListener("click",startLevel);

function createGrid(){

    grid.innerHTML = "";

    grid.style.gridTemplateColumns =
    `repeat(${size},70px)`;

    for(let i=0;i<size*size;i++){

        const cell = document.createElement("div");

        cell.className = "cell";
        cell.dataset.index = i;

        cell.onclick = choose;

        grid.appendChild(cell);
    }
}

function startLevel(){

    playing = false;
    player = [];
    sequence = [];

    createGrid();

    let length = level + 2;

    for(let i=0;i<length;i++){

        sequence.push(
        Math.floor(Math.random()*(size*size))
        );
    }

    showSequence();
}

async function showSequence(){

    msg.textContent =
    "Memorize the path...";

    const cells =
    document.querySelectorAll(".cell");

    for(let i of sequence){

        cells[i].classList.add("active");

        await wait(
        Math.max(200,700-level*30)
        );

        cells[i].classList.remove("active");

        await wait(150);
    }

    msg.textContent =
    "Repeat the path";

    playing = true;
}

function choose(){

    if(!playing) return;

    const index = +this.dataset.index;

    player.push(index);

    this.classList.add("active");

    setTimeout(()=>{
        this.classList.remove("active");
    },300);

    let current = player.length-1;

    if(player[current] !== sequence[current]){

        this.classList.add("wrong");

        msg.textContent =
        "Wrong sequence! Game Over";

        playing = false;

        if(score > high){
            localStorage.setItem(
            "quantumHigh",score);
        }

        return;
    }

    this.classList.add("correct");

    if(player.length === sequence.length){

        score += level * 10;

        level++;

        if(level % 3 === 0)
            size = Math.min(size+1,6);

        document.getElementById("score")
        .textContent = score;

        document.getElementById("level")
        .textContent = level;

        msg.textContent =
        "Correct! Next Level...";

        setTimeout(startLevel,1000);
    }
}

function wait(ms){
    return new Promise(r=>setTimeout(r,ms));
}

createGrid();