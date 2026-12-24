const WINNING_SCORE = 5;
const choices = ['pierre', 'feuille', 'ciseaux'];
const beats = {
  pierre: 'ciseaux',
  feuille: 'pierre',
  ciseaux: 'feuille'
};

const choiceButtons = document.querySelectorAll('[data-choice]');
const resetButton = document.querySelector('#reset');
const result = document.querySelector('#result');
const playerDisplay = document.querySelector('#player-score');
const computerDisplay = document.querySelector('#computer-score');
const historyList = document.querySelector('#history-list');

let playerScore = 0;
let computerScore = 0;

function showMessage(message) {
  result.textContent = message;
  result.classList.remove('animate');
  void result.offsetWidth;
  result.classList.add('animate');
}

function setButtonsDisabled(isDisabled) {
  choiceButtons.forEach((button) => {
    button.disabled = isDisabled;
  });
}

function play(playerChoice) {
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  let outcome;

  if (playerChoice === computerChoice) {
    outcome = 'Égalité';
  } else if (beats[playerChoice] === computerChoice) {
    outcome = 'Gagné';
    playerScore++;
  } else {
    outcome = 'Perdu';
    computerScore++;
  }

  playerDisplay.textContent = playerScore;
  computerDisplay.textContent = computerScore;

  const round = `${outcome} : ${playerChoice} contre ${computerChoice}`;
  const item = document.createElement('li');
  item.textContent = round;
  historyList.prepend(item);

  if (playerScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
    const winner = playerScore === WINNING_SCORE ? 'Vous remportez' : 'L’ordinateur remporte';
    showMessage(`${round}. ${winner} la partie !`);
    setButtonsDisabled(true);
    resetButton.focus();
  } else {
    showMessage(round);
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  playerDisplay.textContent = playerScore;
  computerDisplay.textContent = computerScore;
  historyList.replaceChildren();
  setButtonsDisabled(false);
  showMessage('Choisissez pour commencer.');
}

choiceButtons.forEach((button) => {
  button.addEventListener('click', () => play(button.dataset.choice));
});

resetButton.addEventListener('click', resetGame);
