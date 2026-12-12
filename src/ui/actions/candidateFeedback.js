// Open the feedback, select a score, write a comment and send.
export async function sendFeedback(feedback, { score, comment }) {
  await feedback.open();
  await feedback.form.selectScore(score);
  await feedback.form.fillComment(comment);
  return feedback.form.send();
}
