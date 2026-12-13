const test = require('node:test');
const assert = require('node:assert/strict');
const { isOwner, isAdmin } = require('../utils/authorization');
const { validateDescription } = require('../utils/returnValidation');

test('owner check requires matching customer IDs', () => {
  assert.equal(isOwner('507f1f77bcf86cd799439011', '507f1f77bcf86cd799439011'), true);
  assert.equal(isOwner('507f1f77bcf86cd799439011', '507f191e810c19729de860ea'), false);
});

test('admin check rejects customers and missing users', () => {
  assert.equal(isAdmin({ role: 'admin' }), true);
  assert.equal(isAdmin({ role: 'customer' }), false);
  assert.equal(isAdmin(null), false);
});

test('description validation enforces length limits', () => {
  assert.equal(validateDescription('123456789'), false);
  assert.equal(validateDescription('1234567890'), true);
  assert.equal(validateDescription('x'.repeat(501)), false);
});
