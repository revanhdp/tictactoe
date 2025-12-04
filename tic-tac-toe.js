// Tic Tac Toe Game Logic
const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const playerXIndicator = document.getElementById('playerX');
const playerOIndicator = document.getElementById('playerO');

let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

// Winning combinations
const winningConditions = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6]  // Diagonal top-right to bottom-left
];

// Initialize game
function initGame() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    resetBtn.addEventListener('click', resetGame);
    updatePlayerIndicators();
}

// Handle cell click
function handleCellClick(e) {
    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));
    
    // Check if cell is already taken or game is not active
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }
    
    // Update game state
    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer === 'X' ? '❌' : '⭕';
    cell.classList.add('taken', currentPlayer.toLowerCase());
    
    // Check for winner or draw
    if (checkWinner()) {
        gameActive = false;
        status.textContent = `🎉 Pemain ${currentPlayer} Menang!`;
        status.classList.add('win');
        highlightWinningCells();
        return;
    }
    
    if (checkDraw()) {
        gameActive = false;
        status.textContent = '🤝 Permainan Seri!';
        status.classList.add('draw');
        return;
    }
    
    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Giliran Pemain ${currentPlayer}`;
    updatePlayerIndicators();
}

// Check for winner
function checkWinner() {
    return winningConditions.some(condition => {
        const [a, b, c] = condition;
        return gameBoard[a] !== '' && 
               gameBoard[a] === gameBoard[b] && 
               gameBoard[a] === gameBoard[c];
    });
}

// Check for draw
function checkDraw() {
    return gameBoard.every(cell => cell !== '');
}

// Highlight winning cells
function highlightWinningCells() {
    winningConditions.forEach(condition => {
        const [a, b, c] = condition;
        if (gameBoard[a] !== '' && 
            gameBoard[a] === gameBoard[b] && 
            gameBoard[a] === gameBoard[c]) {
            cells[a].classList.add('winner');
            cells[b].classList.add('winner');
            cells[c].classList.add('winner');
        }
    });
}

// Update player indicators
function updatePlayerIndicators() {
    if (currentPlayer === 'X') {
        playerXIndicator.classList.add('active');
        playerOIndicator.classList.remove('active');
    } else {
        playerOIndicator.classList.add('active');
        playerXIndicator.classList.remove('active');
    }
}

// Reset game
function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    status.textContent = 'Giliran Pemain X';
    status.classList.remove('win', 'draw');
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o', 'winner');
    });
    
    updatePlayerIndicators();
}

// Start the game
initGame();
