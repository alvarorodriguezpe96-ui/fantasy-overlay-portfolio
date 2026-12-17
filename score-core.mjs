// Modelo de marcador de demostración, adaptado del contrato sintético compartido de Fantasy Overlay.
// No accede nunca a datos externos, cuentas, sesiones ni servicios.
export const initialMatchup = Object.freeze({
  schemaVersion: 1,
  source: 'mock',
  league: 'Sunday League',
  week: 5,
  home: Object.freeze({ id: 'north', name: 'North Stars', shortName: 'NORTH', score: 112.40, projected: 126.80, remaining: 3 }),
  away: Object.freeze({ id: 'south', name: 'South Squad', shortName: 'SOUTH', score: 108.70, projected: 121.20, remaining: 2 }),
  revision: 0,
  stale: false,
});

export function leader(snapshot) {
  return snapshot.home.score === snapshot.away.score
    ? 'tie' : snapshot.home.score > snapshot.away.score ? 'home' : 'away';
}

export function validateSnapshot(snapshot) {
  if (!snapshot || snapshot.schemaVersion !== 1 || snapshot.source !== 'mock' ||
      typeof snapshot.stale !== 'boolean' || !Number.isSafeInteger(snapshot.revision) ||
      snapshot.revision < 0 || !Number.isInteger(snapshot.week) || snapshot.week < 1 ||
      snapshot.week > 30 || typeof snapshot.league !== 'string' || !snapshot.league.trim()) {
    throw new Error('Marcador de demostración inválido');
  }
  for (const team of [snapshot.home, snapshot.away]) {
    if (!team || ![team.id, team.name, team.shortName].every(x => typeof x === 'string' && x.length > 0 && x.length <= 32) ||
        ![team.score, team.projected].every(x => typeof x === 'number' && Number.isFinite(x) && x >= -1000 && x <= 9999) ||
        !Number.isInteger(team.remaining) || team.remaining < 0 || team.remaining > 99) {
      throw new Error('Equipo de demostración inválido');
    }
  }
  return snapshot;
}

const events = Object.freeze([
  Object.freeze({ team: 'home', delta: 6, label: 'North Stars · +6 puntos', remaining: 0 }),
  Object.freeze({ team: 'away', delta: 8.4, label: 'South Squad · +8,40 puntos', remaining: 1 }),
  Object.freeze({ team: 'away', delta: 4.2, label: 'South Squad · +4,20 puntos', remaining: 0 }),
  Object.freeze({ team: 'home', delta: 2.5, label: 'North Stars · +2,50 puntos', remaining: 1 }),
  Object.freeze({ team: 'away', delta: 0, label: 'South Squad · participación finalizada', remaining: 1 }),
  Object.freeze({ team: 'home', delta: 3, label: 'North Stars · +3 puntos', remaining: 1 }),
]);

export const totalEvents = events.length;
export function newMatchup() {
  return { ...initialMatchup, home: { ...initialMatchup.home }, away: { ...initialMatchup.away } };
}

export function nextEvent(snapshot) {
  validateSnapshot(snapshot);
  const event = events[snapshot.revision];
  if (!event) return { snapshot, label: 'Secuencia demo finalizada', finished: true };
  const current = snapshot[event.team];
  const updated = {
    ...snapshot,
    [event.team]: {
      ...current,
      score: Math.round((current.score + event.delta) * 100) / 100,
      remaining: Math.max(0, current.remaining - event.remaining),
    },
    revision: snapshot.revision + 1,
  };
  return { snapshot: validateSnapshot(updated), label: event.label, finished: updated.revision === totalEvents };
}

export function scoreDifference(snapshot) {
  validateSnapshot(snapshot);
  return Math.round(Math.abs(snapshot.home.score - snapshot.away.score) * 100) / 100;
}
