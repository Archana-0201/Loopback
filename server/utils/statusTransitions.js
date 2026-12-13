const ALLOWED_TRANSITIONS = {
  Requested: ['Approved', 'Rejected'],
  Approved: ['Picked Up'],
  'Picked Up': ['Completed'],
  Completed: [],
  Rejected: [],
};

function isValidTransition(from, to) {
  return (ALLOWED_TRANSITIONS[from] || []).includes(to);
}

module.exports = { ALLOWED_TRANSITIONS, isValidTransition };
