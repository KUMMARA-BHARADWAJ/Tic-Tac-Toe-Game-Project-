let gameActive = true;
let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];

const WinningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

const statusDislay = document.getElementById('status');

const winningMessage = () => `${currentPlayer} Wins!`;
const drawMessage = () => "Draw!";
const currentPlayerTurn = () => `It's ${currentPlayer}'s turn`;

document.querySelectorAll('.cell').forEach(cell => {
    cell.addEventListener('click', CellClick);
});
document.querySelector('.restart').addEventListener('click', RestartGame);

function CellClick(clickedCellEvent){
    const clickedCell = clickedCellEvent.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));
    
    if(gameState[clickedCellIndex] !== "" || !gameActive){
        return;
    }
    CellPlayed(clickedCell, clickedCellIndex);
    ResultValidation();
}

function CellPlayed(clickedCell, clickedCellIndex){
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.innerHTML = currentPlayer;
}

statusDislay.innerHTML = currentPlayerTurn();

function PlayerChange(){
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDislay.innerHTML = currentPlayerTurn();
}

function ResultValidation(){
    let roundWon = false;
    for(let i=0; i<WinningConditions.length; i++){
        const [aIndex, bIndex, cIndex] = WinningConditions[i];
        let a = gameState[aIndex];
        let b = gameState[bIndex];
        let c = gameState[cIndex];
        
        if(a === '' || b === '' || c === ''){
            continue;
        }
        if(a === b && b === c){
            roundWon = true;
            break;
        }
    }
    if(roundWon){
        statusDislay.innerHTML = winningMessage();
        gameActive = false;
        return;
    }
    let roundDraw = !gameState.includes("");
    if(roundDraw){
        statusDislay.innerHTML = drawMessage();
        gameActive = false;
        return;
    }
    PlayerChange();
}

function RestartGame(){
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusDislay.innerHTML = currentPlayerTurn();
    document.querySelectorAll('.cell').forEach(cell => cell.innerHTML = '');
}