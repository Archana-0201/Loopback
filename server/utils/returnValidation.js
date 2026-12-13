const RESOLUTIONS = ['Refund', 'Exchange', 'Replacement'];
const REASONS = ['Damaged', 'Defective', 'Wrong item', 'Size or fit', 'Not as described', 'Other'];

function validateDescription(description) {
  const trimmed = typeof description === 'string' ? description.trim() : '';
  return trimmed.length >= 10 && trimmed.length <= 500;
}

module.exports = { RESOLUTIONS, REASONS, validateDescription };
