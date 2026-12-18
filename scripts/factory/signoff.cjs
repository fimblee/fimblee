function hasSoloSignoff(comments, headSha, approver = 'bas') {
  if (
    !Array.isArray(comments) ||
    typeof approver !== 'string' ||
    !approver ||
    !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(headSha || '')
  ) {
    return false;
  }

  const expected = `factory-signoff ${headSha}`;
  return comments.some(comment => {
    if (!comment || typeof comment !== 'object') return false;
    return comment.user?.type === 'User' &&
      comment.user.login?.toLowerCase() === approver.toLowerCase() &&
      typeof comment.body === 'string' &&
      comment.body.trim() === expected;
  });
}

module.exports = { hasSoloSignoff };
