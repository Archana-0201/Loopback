function getReturnEligibility(orderDate, returnWindowDays, now = new Date()) {
  if (!Number.isFinite(returnWindowDays) || returnWindowDays <= 0) {
    return {
      eligible: false,
      deadline: null,
      reason: 'This item is non-returnable',
    };
  }

  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(orderDate)).split('-').map(Number);

  const [year, month, day] = parts;
  const deadlineDate = new Date(Date.UTC(year, month - 1, day + returnWindowDays));
  const deadline = new Date(`${deadlineDate.toISOString().slice(0, 10)}T23:59:59.999+05:30`);

  return {
    eligible: now.getTime() <= deadline.getTime(),
    deadline: deadline.toISOString(),
    reason: now.getTime() <= deadline.getTime()
      ? 'Eligible for return'
      : 'Return window expired',
  };
}

module.exports = { getReturnEligibility };
