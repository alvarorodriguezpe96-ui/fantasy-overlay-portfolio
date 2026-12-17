import { newMatchup, nextEvent, leader, scoreDifference, totalEvents } from './score-core.mjs';

const byId = id => document.getElementById(id);
const board = byId('scoreboard');
const modeButtons = [...document.querySelectorAll('[data-mode]')];
const nextButton = byId('next');
const playButton = byId('play');
const resetButton = byId('reset');
let snapshot = newMatchup();
let timer = null;

function stop() {
  if (timer !== null) clearInterval(timer);
  timer = null;
  playButton.textContent = 'Reproducir';
  playButton.setAttribute('aria-pressed', 'false');
}

function render(label) {
  const ahead = leader(snapshot);
  for (const side of ['home', 'away']) {
    const team = snapshot[side];
    byId(side + '-score').textContent = team.score.toFixed(2);
    byId(side + '-remaining').textContent = String(team.remaining);
    byId(side + '-card').classList.toggle('leading', ahead === side);
    byId(side + '-status').textContent = ahead === 'tie' ? 'Empate' : ahead === side ? 'En ventaja' : 'En juego';
  }
  const name = ahead === 'home' ? snapshot.home.name : snapshot.away.name;
  byId('difference').textContent = ahead === 'tie' ? 'Enfrentamiento empatado' : name + ' lidera por ' + scoreDifference(snapshot).toFixed(2) + ' puntos';
  byId('round').textContent = 'Jugada ' + snapshot.revision + ' / ' + totalEvents;
  byId('message').textContent = label;
  nextButton.disabled = snapshot.revision >= totalEvents;
  playButton.disabled = snapshot.revision >= totalEvents;
}

function advance() {
  const result = nextEvent(snapshot);
  snapshot = result.snapshot;
  if (result.finished) stop();
  render(result.label + (result.finished ? ' · Fin de la demo' : ''));
}

for (const button of modeButtons) button.addEventListener('click', () => {
  board.classList.remove('micro', 'compact', 'dashboard');
  board.classList.add(button.dataset.mode);
  for (const item of modeButtons) item.setAttribute('aria-pressed', String(item === button));
});

nextButton.addEventListener('click', () => { stop(); advance(); });
playButton.addEventListener('click', () => {
  if (timer !== null) { stop(); byId('message').textContent = 'Simulación en pausa.'; return; }
  playButton.textContent = 'Pausar';
  playButton.setAttribute('aria-pressed', 'true');
  timer = setInterval(advance, 1800);
  advance();
});
resetButton.addEventListener('click', () => {
  stop();
  snapshot = newMatchup();
  render('Demostración reiniciada.');
});

stop();
render('Listo para iniciar la secuencia.');
