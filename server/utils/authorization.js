function isOwner(resourceUserId, currentUserId) {
  return Boolean(resourceUserId && currentUserId && resourceUserId.toString() === currentUserId.toString());
}

function isAdmin(user) {
  return Boolean(user && user.role === 'admin');
}

module.exports = { isOwner, isAdmin };
