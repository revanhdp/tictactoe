// Rock Paper Scissors Game Logic
const choiceBtns = document.querySelectorAll('.choice-btn');
const status = document.getElementById('status');
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const resultDisplay = document.getElementById('resultDisplay');
const playerChoiceDisplay = document.getElementById('playerChoiceDisplay');
const computerChoiceDisplay = document.getElementById('computerChoiceDisplay');
const resultMessage = document.getElementById('resultMessage');
const resetScoreBtn = document.getElementById('resetScoreBtn');

let playerScore = 0;
let computerScore = 0;

// Choice emojis
const choiceEmojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

// Choice names in Indonesian
const choiceNames = {
    rock: 'Batu',
    paper: 'Kertas',
    scissors: 'Gunting'
};

// Initialize game
function initGame() {
    choiceBtns.forEach(btn => {
        btn.addEventListener('click', handleChoice);
    });
    resetScoreBtn.addEventListener('click', resetScore);
}

// Handle player choice
function handleChoice(e) {
    const playerChoice = e.currentTarget.getAttribute('data-choice');
    const computerChoice = getComputerChoice();
    
    // Visual feedback - highlight selected button
    choiceBtns.forEach(btn => btn.classList.remove('selected'));
    e.currentTarget.classList.add('selected');
    
    // Small delay for better UX
    setTimeout(() => {
        playRound(playerChoice, computerChoice);
        e.currentTarget.classList.remove('selected');
    }, 300);
}

// Get random computer choice
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Play a round
function playRound(playerChoice, computerChoice) {
    // Display choices
    resultDisplay.classList.remove('hidden');
    playerChoiceDisplay.textContent = choiceEmojis[playerChoice];
    computerChoiceDisplay.textContent = choiceEmojis[computerChoice];
    
    // Determine winner
    const result = determineWinner(playerChoice, computerChoice);
    
    // Update scores
    if (result === 'win') {
        playerScore++;
        playerScoreEl.textContent = playerScore;
    } else if (result === 'lose') {
        computerScore++;
        computerScoreEl.textContent = computerScore;
    }
    
    // Display result
    displayResult(result, playerChoice, computerChoice);
}

// Determine winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'draw';
    }
    
    const winConditions = {
        rock: 'scissors',
        paper: 'rock',
        scissors: 'paper'
    };
    
    return winConditions[playerChoice] === computerChoice ? 'win' : 'lose';
}

// Display result
function displayResult(result, playerChoice, computerChoice) {
    resultMessage.classList.remove('hidden', 'win', 'lose', 'draw');
    
    let message = '';
    
    if (result === 'win') {
        message = `🎉 Kamu Menang! ${choiceNames[playerChoice]} mengalahkan ${choiceNames[computerChoice]}`;
        resultMessage.classList.add('win');
        status.textContent = '🏆 Kamu Menang!';
    } else if (result === 'lose') {
        message = `😢 Kamu Kalah! ${choiceNames[computerChoice]} mengalahkan ${choiceNames[playerChoice]}`;
        resultMessage.classList.add('lose');
        status.textContent = '💔 Kamu Kalah!';
    } else {
        message = `🤝 Seri! Kalian berdua memilih ${choiceNames[playerChoice]}`;
        resultMessage.classList.add('draw');
        status.textContent = '🤝 Seri!';
    }
    
    resultMessage.textContent = message;
    
    // Reset status after delay
    setTimeout(() => {
        status.textContent = 'Pilih pilihanmu!';
    }, 2000);
}

// Reset score
function resetScore() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';
    resultDisplay.classList.add('hidden');
    resultMessage.classList.add('hidden');
    status.textContent = 'Skor direset! Pilih pilihanmu!';
    
    setTimeout(() => {
        status.textContent = 'Pilih pilihanmu!';
    }, 2000);
}

// Start the game
initGame();
