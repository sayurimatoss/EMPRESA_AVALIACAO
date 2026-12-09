function showCharacterTransition(characterName, callback) {
  currentTransition = document.createElement('div');
  currentTransition.className = 'smoke-transition';
  currentTransition.innerHTML = `
    <div class="smoke smoke-one"></div>
    <div class="smoke smoke-two"></div>
    <div class="smoke-content">
      <div class="tag">A próxima chamada foi conectada</div>
      <h2>${characterName}<br><em>irá te entrevistar</em></h2>
      <div class="smoke-line"></div>
    </div>
  `;
  document.body.appendChild(currentTransition);

  window.setTimeout(() => currentTransition.classList.add('visible'), 30);
  window.setTimeout(() => {
    if (typeof callback === 'function') callback();
  }, 1250);
  window.setTimeout(() => {
    if (!currentTransition) return;
    currentTransition.classList.add('leaving');
    window.setTimeout(() => {
      currentTransition.remove();
      currentTransition = null;
    }, 700);
  }, 2250);
}

function stageIntroName(index) {
  if (index === 0) return 'Chief';
  if (index === 1) return 'River';
  return 'Joan e Hayden';
}
