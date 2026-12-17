import test from 'node:test';
import assert from 'node:assert/strict';
import { newMatchup, initialMatchup, validateSnapshot, leader, nextEvent, scoreDifference, totalEvents } from './score-core.mjs';

test('initial fictitious matchup starts with valid numbers and a home lead', () => {
  const s = newMatchup();
  assert.equal(validateSnapshot(s).source, 'mock');
  assert.equal(leader(s), 'home');
  assert.equal(scoreDifference(s), 3.7);
});

test('independent copies cannot mutate the initial fixture', () => {
  const a = newMatchup();
  a.home.score = 5;
  assert.equal(newMatchup().home.score, 112.4);
  assert.equal(initialMatchup.home.score, 112.4);
});

test('leader handles tie and away lead', () => {
  const s = newMatchup();
  s.away.score = s.home.score;
  assert.equal(leader(s), 'tie');
  s.away.score += 1;
  assert.equal(leader(s), 'away');
});

test('fixed event sequence changes scores, revision and remaining players', () => {
  let s = newMatchup(), result;
  const expected = [ [118.4,108.7], [118.4,117.1], [118.4,121.3], [120.9,121.3], [120.9,121.3], [123.9,121.3] ];
  for (let i = 0; i < totalEvents; i++) {
    result = nextEvent(s);
    assert.equal(result.snapshot.revision, i + 1);
    assert.deepEqual([result.snapshot.home.score,result.snapshot.away.score],expected[i]);
    assert.equal(result.finished,i===totalEvents-1);
    assert.ok(result.snapshot.home.remaining >= 0 && result.snapshot.away.remaining >= 0);
    s = result.snapshot;
  }
  assert.equal(nextEvent(s).snapshot, s);
  assert.equal(nextEvent(s).finished, true);
  assert.equal(leader(s), 'home');
  assert.equal(scoreDifference(s),2.6);
});

test('invalid sources, malformed values and negative revisions fail closed', () => {
  assert.throws(() => validateSnapshot({ ...newMatchup(), source: 'live' }));
  assert.throws(() => validateSnapshot({ ...newMatchup(), revision: -1 }));
  assert.throws(() => validateSnapshot({ ...newMatchup(), home: { ...newMatchup().home, score: Infinity } }));
  assert.throws(() => validateSnapshot({ ...newMatchup(), away: { ...newMatchup().away, remaining: -2 } }));
});
