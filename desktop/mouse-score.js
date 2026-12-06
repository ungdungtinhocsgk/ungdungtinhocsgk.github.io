export const mouseScoreRule = "mouse-practice-v1";

export function scoreMouseStage(previous, activeTimeMs, misses) {
  const delay = Math.max(0, activeTimeMs - previous.activeTimeMs);
  const timeDeduction = Math.min(30, Math.floor(delay / 250));
  const missDeduction = Math.min(40, (misses - previous.misses) * 10);

  return {
    total: previous.total + 100 - timeDeduction - missDeduction,
    activeTimeMs,
    misses,
  };
}

export function mouseScoreRating(score) {
  if (score >= 85) return "Tốt";
  if (score >= 60) return "Đạt";
  return "Cần luyện";
}

export function summarizeMouseScore(run) {
  if (!run?.bookScore || !run.successes) return null;
  const score = Math.round(run.bookScore.total / run.successes);
  return { score, rating: mouseScoreRating(score), scoreRuleId: mouseScoreRule };
}

export function isMouseBookScore({ score, rating, scoreRuleId }) {
  if (score === null && rating === null && scoreRuleId === null) return true;
  return scoreRuleId === mouseScoreRule
    && Number.isInteger(score) && score >= 0 && score <= 100
    && rating === mouseScoreRating(score);
}
