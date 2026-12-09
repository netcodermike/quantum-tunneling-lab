import assert from 'node:assert/strict';
import test from 'node:test';
import { createPacket, planeTransmission, presets } from './model.mjs';

test('empty barriers transmit exactly and the equal-energy limit is continuous', () => {
  assert.equal(planeTransmission({ energy: 1e-10, height: 0, width: 2 }), 1);
  assert.ok(Math.abs(planeTransmission({ energy: 2, height: 2, width: 1 }) - .5) < 1e-14);
  for (const energy of [2 - 1e-7, 2 + 1e-7]) {
    assert.ok(Math.abs(planeTransmission({ energy, height: 2, width: 1 }) - .5) < 1e-7);
  }
  assert.throws(() => planeTransmission({ energy: 0, height: 2, width: 1 }), RangeError);
});
test('packet conserves norm and steps only in validated whole increments', () => {
  const packet = createPacket(presets.tunneling);
  assert.throws(() => packet.advance(.5), RangeError);
  assert.equal(packet.time, 0);
  packet.advance(10);
  assert.equal(packet.time, 10 * packet.dt);
  packet.advance(200);
  const total = Object.values(packet.probabilities()).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(total - 1) < 1e-11);
  assert.throws(() => createPacket({ energy: 1, height: 1, width: 300 }), RangeError);
});
