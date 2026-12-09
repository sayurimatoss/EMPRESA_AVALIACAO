let stageIndex = 0;
let questionIndex = 0;
let score = [0, 0, 0, 0, 0];
let currentTransition = null;

function resetGameState() {
  stageIndex = 0;
  questionIndex = 0;
  score = [0, 0, 0, 0, 0];
}

function currentStage() {
  return stages[stageIndex];
}

function currentQuestion() {
  return currentStage().questions[questionIndex];
}

function currentSpeaker() {
  const stage = currentStage();
  if (stage.type === 'joan' && questionIndex % 2 === 1) return 'Hayden';
  return stage.name;
}

function addAnswerScore(answerIndex) {
  const profile = (stageIndex + answerIndex + questionIndex) % score.length;
  score[profile] += answerIndex === 0 ? 3 : answerIndex === 1 ? 2 : 1;
}

function finalOutcome() {
  const winner = score.indexOf(Math.max(...score));
  return outcomes[winner];
}
