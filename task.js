document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const timeDisplay = document.getElementById('time');
    const movesDisplay = document.getElementById('moves');
    const starsDisplay = document.getElementById('stars');
    const startBtn = document.getElementById('start-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultScreen = document.getElementById('result-screen');
    const resultMessage = document.getElementById('result-message');
    const resultStars = document.getElementById('result-stars');
    const resultMoves = document.getElementById('result-moves');
    const playAgainBtn = document.getElementById('play-again');
    const celebrate = document.getElementById('celebrate');

    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let gameStarted = false;
    let timer;
    let timeLeft = 5 * 60;
    let totalPairs = 8;

    const cardSymbols = [
        '<i class="fas fa-lightbulb emoji-icon"></i>',
        '<i class="fas fa-chart-bar emoji-icon"></i>',
        '<i class="fas fa-chart-line emoji-icon"></i>',
        '<i class="fas fa-mobile-alt emoji-icon"></i>',
        '<i class="fas fa-globe emoji-icon"></i>',
        '<i class="fas fa-lock emoji-icon"></i>',
        '<i class="fas fa-briefcase emoji-icon"></i>',
        '<i class="fas fa-money-bill-wave emoji-icon"></i>',
        '<i class="fas fa-cog emoji-icon"></i>',
        '<i class="fas fa-calendar emoji-icon"></i>',
        '<i class="fas fa-envelope emoji-icon"></i>',
        '<i class="fas fa-search emoji-icon"></i>'
    ];

    function initGame() {
        clearInterval(timer);
        gameBoard.innerHTML = '';
        flippedCards = [];
        matchedPairs = 0;
        moves = 0;
        movesDisplay.textContent = moves;
        updateStars(5);
        timeLeft = 5 * 60;
        timeDisplay.textContent = '05:00';
        gameStarted = false;

        cards = [];
        const selectedSymbols = cardSymbols.slice(0, totalPairs);
        selectedSymbols.forEach(symbol => {
            cards.push(symbol);
            cards.push(symbol);
        });

        shuffleArray(cards);

        cards.forEach((symbol, index) => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.index = index;
            card.dataset.symbol = symbol;
            card.innerHTML = symbol;
            card.addEventListener('click', () => flipCard(card));
            gameBoard.appendChild(card);
        });
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function startGame() {
        if (gameStarted) return;
        gameStarted = true;
        startTimer();
    }

    function startTimer() {
        clearInterval(timer);
        timer = setInterval(() => {
            timeLeft--;
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            if (timeLeft <= 0) {
                clearInterval(timer);
                endGame(false);
            }
        }, 1000);
    }

    function flipCard(card) {
        if (!gameStarted) {
            startGame();
        }
        if (card.classList.contains('flipped') || card.classList.contains('matched')) {
            return;
        }
        if (flippedCards.length === 2) {
            return;
        }
        card.classList.add('flipped');
        flippedCards.push(card);
        if (flippedCards.length === 2) {
            moves++;
            movesDisplay.textContent = moves;
            const starRating = updateStars();
            const [card1, card2] = flippedCards;
            if (card1.dataset.symbol === card2.dataset.symbol) {
                card1.classList.add('matched');
                card2.classList.add('matched');
                flippedCards = [];
                matchedPairs++;
                if (matchedPairs === totalPairs) {
                    setTimeout(() => endGame(true), 500);
                }
            } else {
                setTimeout(() => {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    flippedCards = [];
                }, 1000);
            }
        }
    }

    function updateStars() {
        let stars = 5;
        if (moves > totalPairs * 2) stars--;
        if (moves > totalPairs * 2.5) stars--;
        if (moves > totalPairs * 3) stars--;
        if (moves > totalPairs * 3.5) stars--;
        let starsHTML = '';
        for (let i = 0; i < 5; i++) {
            if (i < stars) {
                starsHTML += '<i class="fas fa-star star-icon"></i>';
            } else {
                starsHTML += '<i class="far fa-star star-empty"></i>';
            }
        }
        starsDisplay.innerHTML = starsHTML;
        return stars;
    }

    function endGame(isWin) {
        clearInterval(timer);
        gameStarted = false;
        const starRating = updateStars();
        resultMoves.textContent = moves;
        let resultStarsHTML = '';
        for (let i = 0; i < 5; i++) {
            if (i < starRating) {
                resultStarsHTML += '<i class="fas fa-star star-icon"></i>';
            } else {
                resultStarsHTML += '<i class="far fa-star star-empty"></i>';
            }
        }
        resultStars.innerHTML = resultStarsHTML;
        if (isWin) {
            if (starRating === 5) {
                resultMessage.textContent = 'Outstanding Performance!';
                celebrate.innerHTML = 'Congratulations! You Won! <i class="fas fa-trophy"></i>';
            } else if (starRating === 4) {
                resultMessage.textContent = 'Excellent Work!';
                celebrate.innerHTML = 'You found all matches! <i class="fas fa-clapping-hands"></i>';
            } else if (starRating === 3) {
                resultMessage.textContent = 'Well Done!';
                celebrate.innerHTML = 'You completed the game! <i class="fas fa-thumbs-up"></i>';
            } else {
                resultMessage.textContent = 'Good Effort!';
                celebrate.innerHTML = 'Try again for more stars! <i class="fas fa-redo"></i>';
            }
        } else {
            resultMessage.textContent = 'Time\'s up!';
            celebrate.innerHTML = 'Try again! <i class="fas fa-redo"></i>';
        }
        resultScreen.style.display = 'flex';
    }

    startBtn.addEventListener('click', () => {
        startGame();
    });

    resetBtn.addEventListener('click', () => {
        initGame();
    });

    playAgainBtn.addEventListener('click', () => {
        resultScreen.style.display = 'none';
        initGame();
    });

    initGame();
});
