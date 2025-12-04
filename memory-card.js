// Memory Card Game Logic
const memoryBoard = document.getElementById('memoryBoard');
const movesEl = document.getElementById('moves');
const matchesEl = document.getElementById('matches');
const timerEl = document.getElementById('timer');
const statusEl = document.getElementById('status');
const winMessage = document.getElementById('winMessage');
const finalStats = document.getElementById('finalStats');
const newGameBtn = document.getElementById('newGameBtn');
const resetBtn = document.getElementById('resetBtn');

// Game state
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let gameStarted = false;
let timer = 0;
let timerInterval = null;

// Card emojis (8 pairs = 16 cards)
const cardEmojis = ['🎮', '🎯', '🎲', '🎪', '🎨', '🎭', '🎸', '🎹'];

// Initialize game
function initGame() {
    newGameBtn.addEventListener('click', startNewGame);
    resetBtn.addEventListener('click', resetGame);
    startNewGame();
}

// Start new game
function startNewGame() {
    // Reset game state
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    gameStarted = false;
    timer = 0;
    
    // Clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // Update UI
    movesEl.textContent = '0';
    matchesEl.textContent = '0/8';
    timerEl.textContent = '0:00';
    statusEl.textContent = 'Klik kartu untuk mulai!';
    winMessage.classList.remove('show');
    
    // Create shuffled cards
    createCards();
    renderCards();
}

// Create and shuffle cards
function createCards() {
    // Create pairs
    const cardPairs = [...cardEmojis, ...cardEmojis];
    
    // Shuffle using Fisher-Yates algorithm
    for (let i = cardPairs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardPairs[i], cardPairs[j]] = [cardPairs[j], cardPairs[i]];
    }
    
    // Create card objects
    cards = cardPairs.map((emoji, index) => ({
        id: index,
        emoji: emoji,
        flipped: false,
        matched: false
    }));
}

// Render cards to DOM
function renderCards() {
    memoryBoard.innerHTML = '';
    
    cards.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.className = 'memory-card';
        cardElement.dataset.id = card.id;
        
        cardElement.innerHTML = `
            <div class="card-inner">
                <div class="card-face card-front"></div>
                <div class="card-face card-back">${card.emoji}</div>
            </div>
        `;
        
        cardElement.addEventListener('click', () => handleCardClick(card.id));
        memoryBoard.appendChild(cardElement);
    });
}

// Handle card click
function handleCardClick(cardId) {
    const card = cards[cardId];
    const cardElement = document.querySelector(`[data-id="${cardId}"]`);
    
    // Start timer on first click
    if (!gameStarted) {
        startTimer();
        gameStarted = true;
        statusEl.textContent = 'Cari pasangan kartu!';
    }
    
    // Ignore if card already flipped or matched, or if two cards are already flipped
    if (card.flipped || card.matched || flippedCards.length === 2) {
        return;
    }
    
    // Flip card
    card.flipped = true;
    cardElement.classList.add('flipped');
    flippedCards.push(card);
    
    // Check for match when two cards are flipped
    if (flippedCards.length === 2) {
        moves++;
        movesEl.textContent = moves;
        checkMatch();
    }
}

// Check if flipped cards match
function checkMatch() {
    const [card1, card2] = flippedCards;
    const card1Element = document.querySelector(`[data-id="${card1.id}"]`);
    const card2Element = document.querySelector(`[data-id="${card2.id}"]`);
    
    if (card1.emoji === card2.emoji) {
        // Match found!
        setTimeout(() => {
            card1.matched = true;
            card2.matched = true;
            card1Element.classList.add('matched');
            card2Element.classList.add('matched');
            
            matchedPairs++;
            matchesEl.textContent = `${matchedPairs}/8`;
            statusEl.textContent = '✨ Cocok!';
            
            flippedCards = [];
            
            // Check if game is won
            if (matchedPairs === 8) {
                gameWon();
            } else {
                setTimeout(() => {
                    statusEl.textContent = 'Cari pasangan kartu!';
                }, 1000);
            }
        }, 500);
    } else {
        // No match
        statusEl.textContent = '❌ Tidak cocok!';
        card1Element.classList.add('wrong');
        card2Element.classList.add('wrong');
        
        setTimeout(() => {
            card1.flipped = false;
            card2.flipped = false;
            card1Element.classList.remove('flipped', 'wrong');
            card2Element.classList.remove('flipped', 'wrong');
            
            flippedCards = [];
            statusEl.textContent = 'Cari pasangan kartu!';
        }, 1000);
    }
}

// Start timer
function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        timerEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

// Game won
function gameWon() {
    clearInterval(timerInterval);
    
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    statusEl.textContent = '🎉 Permainan Selesai!';
    finalStats.textContent = `Waktu: ${timeString} | Gerakan: ${moves}`;
    
    setTimeout(() => {
        winMessage.classList.add('show');
    }, 500);
}

// Reset game (same shuffle)
function resetGame() {
    // Reset card states
    cards.forEach(card => {
        card.flipped = false;
        card.matched = false;
    });
    
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    gameStarted = false;
    timer = 0;
    
    // Clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // Update UI
    movesEl.textContent = '0';
    matchesEl.textContent = '0/8';
    timerEl.textContent = '0:00';
    statusEl.textContent = 'Klik kartu untuk mulai!';
    winMessage.classList.remove('show');
    
    // Re-render cards
    renderCards();
}

// Start the game
initGame();
