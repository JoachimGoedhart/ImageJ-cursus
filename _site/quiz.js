for (const quiz of document.querySelectorAll('.course-quiz')) {
  for (const question of quiz.querySelectorAll('.quiz-question')) {
    const verdict = question.querySelector('.quiz-verdict');
    const explanation = question.querySelector('.quiz-explanation');

    function showFeedback(selected) {
      const correct = selected.value === question.dataset.answer;
      question.dataset.result = correct ? 'correct' : 'incorrect';
      verdict.textContent = correct ? 'Goed!' : 'Niet juist. Probeer het opnieuw.';
      explanation.hidden = !correct;
    }

    question.addEventListener('change', (event) => showFeedback(event.target));
    const selected = question.querySelector('input:checked');
    if (selected) showFeedback(selected);
  }
  quiz.hidden = false;
}
