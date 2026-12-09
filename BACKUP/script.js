const game = document.querySelector('#game');

function button(label, action, secondary = false) {
  return `<button class="${secondary ? 'secondary' : 'primary'}" onclick="${action}">${label}</button>`;
}

function renderIntro() {
  game.innerHTML = `<section class="screen intro">
    <div class="intro-content">
      <div class="tag">● Chamada em espera · Canal 04</div>
      <h1>CALLING IN<em>THE UNDERWORLD</em></h1>
      <blockquote>“O jogo só termina quando um jogador chega ao final.” <small>— Jumanji</small></blockquote>
      <p>Seu perfil não será medido. Será revelado.</p>
      <div class="actions">${button('COMEÇAR', 'startGame()')}${button('COMO JOGAR', 'renderHowTo()', true)}</div>
    </div>
    <div class="character"><span>EUGENE</span></div>
  </section>`;
}

function renderHowTo() {
  game.innerHTML = `<section class="screen center"><div class="panel">
    <div class="tag">Protocolo de entrada</div><h2>Como o Submundo escuta você</h2>
    <p>Você responderá a quinze perguntas divididas em três etapas. Chief fala sobre personalidade e decisões. River investiga sua rotina, interesses e preferências. Joan e Hayden se revezam nas perguntas de escolaridade e habilidades.</p>
    <p>Antes de cada etapa, uma tela esfumaçada apresenta o próximo entrevistador. Depois, o personagem fala e a pergunta aparece.</p>
    <div class="actions">${button('ENTRAR NO SUBMUNDO', 'startGame()')}${button('VOLTAR', 'renderIntro()', true)}</div>
  </div></section>`;
}

function startGame() {
  resetGameState();
  showCharacterTransition(stageIntroName(stageIndex), renderQuestion);
}

function nextQuestion() {
  questionIndex++;
  if (questionIndex === 5) {
    questionIndex = 0;
    stageIndex++;
    if (stageIndex === stages.length) {
      renderResult();
      return;
    }
    showCharacterTransition(stageIntroName(stageIndex), renderQuestion);
    return;
  }
  if (currentStage().type === 'joan') {
    showCharacterTransition(currentSpeaker(), renderQuestion);
  } else {
    renderQuestion();
  }
}

function renderQuestion() {
  const stage = currentStage();
  const q = currentQuestion();
  const speaker = currentSpeaker();
  const avatar = speaker === 'Hayden' ? 'H' : stage.avatar;
  const speakerClass = speaker.toLowerCase().includes('river') ? 'river' : speaker.toLowerCase().includes('joan') ? 'joan' : speaker.toLowerCase().includes('hayden') ? 'hayden' : 'chief';

  game.innerHTML = `<section class="screen interview">
    <aside class="interviewer"><div class="avatar ${speakerClass}">${avatar}</div><div><div class="tag">${stage.focus}</div><h2>${speaker}</h2><p>Pergunta ${stageIndex * 5 + questionIndex + 1} de 15</p></div></aside>
    <article class="question-card"><div class="tag">Etapa ${stageIndex + 1} · ${stage.focus}</div>
      <div class="speech"><strong>${speaker} diz:</strong><br>“${q[0]}”</div>
      <h3>${q[1]}</h3><p class="hint">Escolha sem calcular. O Submundo está ouvindo.</p>
      <div class="answers">${q[2].map((item, index) => `<button class="answer" onclick="answerQuestion(${index})"><strong>0${index + 1}. ${item}</strong><small>Esta escolha revela uma parte do seu perfil.</small></button>`).join('')}</div>
    </article>
  </section>`;
}

function answerQuestion(index) {
  addAnswerScore(index);
  nextQuestion();
}

function renderResult() {
  const result = finalOutcome();
  game.innerHTML = `<section class="screen"><article class="letter">
    <div class="tag">Departamento de passagens · Resultado</div>
    <h2>Sua área é<br><em>${result[0]}</em></h2>
    <p>Suas respostas revelaram caminhos de curiosidade, decisão e habilidade que podem ganhar forma no mundo.</p>
    <div class="professions"><div>Possíveis passagens</div><br>${result[1]} + ${result[2]}</div>
    <div class="actions">${button('LER OS CRÉDITOS', 'renderCredits()')}</div>
  </article></section>`;
}

function renderCredits() {
  game.innerHTML = `<section class="screen center"><div class="credits"><div class="tag">Fim da linha · início da escolha</div><h2>CALLING IN<br><em>THE UNDERWORLD</em></h2><p>Conexão aceita por você</p><p>Guias: Eugene · Chief · River · Joan · Hayden</p><p>Seu próximo papel ainda está sendo escrito.</p>${button('PULAR CRÉDITOS', 'renderEnd()', true)}</div></section>`;
  setTimeout(renderEnd, 9000);
}

function renderEnd() {
  game.innerHTML = `<section class="screen center ending"><div><div class="tag">Conexão encerrada com sucesso</div><h2>Você não vai querer<br><em>sair do Submundo.</em></h2><p>Mas, quando quiser, a chamada continua aqui.</p>${button('JOGAR NOVAMENTE', 'startGame()')}</div></section>`;
}

renderIntro();
