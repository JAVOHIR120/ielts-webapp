let timerInterval;
let seconds = 0;

// NAVIGATION
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s =>
    s.classList.add('hidden')
  );
  document.getElementById(id).classList.remove('hidden');
}

// TIMER
function startTimer() {
  seconds = 0;
  updateTimer();

  timerInterval = setInterval(() => {
    seconds++;
    updateTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  savePractice();
}

function updateTimer() {
  const min = String(Math.floor(seconds / 60)).padStart(2, '0');
  const sec = String(seconds % 60).padStart(2, '0');
  document.getElementById('timer').innerText = `${min}:${sec}`;
}

// PROGRESS
function savePractice() {
  let total = Number(localStorage.getItem('total') || 0);
  total++;
  localStorage.setItem('total', total);

  let streak = Number(localStorage.getItem('streak') || 0);
  streak++;
  localStorage.setItem('streak', streak);

  updateStats();
}

function updateStats() {
  document.getElementById('total').innerText =
    localStorage.getItem('total') || 0;
  document.getElementById('streak').innerText =
    localStorage.getItem('streak') || 0;
}

// TELEGRAM WEB APP SUPPORT
if (window.Telegram?.WebApp) {
  const tg = window.Telegram.WebApp;
  tg.expand();
  document.getElementById('username').innerText =
    tg.initDataUnsafe.user?.first_name || 'User';
}

// INIT
updateStats();
