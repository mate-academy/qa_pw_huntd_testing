/** Открыть отзыв, выбрать оценку, дописать комментарий и отправить. */
export async function sendFeedback(feedback, { score, comment }) {
  await feedback.open();
  await feedback.form.selectScore(score);
  await feedback.form.fillComment(comment);
  return feedback.form.send();
}
