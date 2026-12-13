const test = require('node:test');
const assert = require('node:assert/strict');

const { getReturnEligibility } = require('../utils/eligibility');
const { isValidTransition } = require('../utils/statusTransitions');

test('return window expires at end of day in IST', () => {
  const result = getReturnEligibility(
    new Date('2026-12-01T00:00:00Z'),
    7,
    new Date('2026-12-08T18:29:59.000Z')
  );
  assert.equal(result.eligible, true);
});

test('non-returnable products are rejected', () => {
  const result = getReturnEligibility(new Date(), 0, new Date());
  assert.equal(result.eligible, false);
  assert.equal(result.reason, 'This item is non-returnable');
});

test('only approved status transitions are allowed', () => {
  assert.equal(isValidTransition('Requested', 'Approved'), true);
  assert.equal(isValidTransition('Requested', 'Rejected'), true);
  assert.equal(isValidTransition('Approved', 'Completed'), false);
  assert.equal(isValidTransition('Completed', 'Rejected'), false);
});
