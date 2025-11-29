let maze = [];
let player = [0,0];
let goal = [9,9];

function fetchMaze() {
    fetch("/get_maze")
    .then(res => res.json())
    .then(data => {
        maze = data.maze;
        player = data.player;
        goal = data.goal;
        drawMaze();
    });
}

function drawMaze() {
    const mazeDiv = document.getElementById("maze");
    mazeDiv.innerHTML = '';
    for(let i=0;i<maze.length;i++){
        for(let j=0;j<maze[i].length;j++){
            const cell = document.createElement('div');
            cell.classList.add('cell');
            if(maze[i][j] === 1) cell.classList.add('wall');
            else cell.classList.add('empty');
            if(i === player[0] && j === player[1]) cell.classList.add('player');
            if(i === goal[0] && j === goal[1]) cell.classList.add('goal');
            mazeDiv.appendChild(cell);
        }
    }
}

function move(dx,dy){
    fetch("/move", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({dx:dx, dy:dy})
    }).then(res=>res.json())
    .then(data=>{
        player = data.player;
        drawMaze();
        if(data.won) alert("🎉 You reached the goal!");
    });
}

document.addEventListener("keydown", e=>{
    if(e.key==="ArrowUp") move(-1,0);
    else if(e.key==="ArrowDown") move(1,0);
    else if(e.key==="ArrowLeft") move(0,-1);
    else if(e.key==="ArrowRight") move(0,1);
});

document.getElementById("resetBtn").addEventListener("click", ()=>{
    fetch("/reset", {method:"POST"})
    .then(res=>res.json())
    .then(data=>{
        maze = data.maze;
        player = data.player;
        goal = data.goal;
        drawMaze();
    });
});

// initial load
fetchMaze();
