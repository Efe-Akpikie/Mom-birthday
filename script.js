(() => {
  'use strict';

  const invitation = document.getElementById('invitation');
  const card = document.getElementById('birthday-card');
  const openButton = document.getElementById('open-card');
  const replayButton = document.getElementById('replay');
  const headerNote = document.querySelector('.header-note');
  const dialog = document.getElementById('love-note');
  const surpriseButton = document.getElementById('surprise');
  const petals = document.getElementById('petals');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let opening = false;
  let petalCleanup;

  if ('IntersectionObserver' in window) {
    document.body.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  }

  function scatterPetals() {
    if (reducedMotion.matches) return;
    clearTimeout(petalCleanup);
    petals.replaceChildren();
    const colors = ['#bc8b8e', '#dcc2ad', '#b4b79d', '#cba36f'];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 26; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.backgroundColor = colors[i % colors.length];
      petal.style.setProperty('--duration', `${5 + Math.random() * 4}s`);
      petal.style.setProperty('--delay', `${Math.random() * 1.8}s`);
      petal.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
      petal.style.setProperty('--spin', `${Math.random() * 540 - 270}deg`);
      fragment.appendChild(petal);
    }
    petals.appendChild(fragment);
    petalCleanup = setTimeout(() => petals.replaceChildren(), 11000);
  }

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  openButton.addEventListener('click', async () => {
    if (opening) return;
    opening = true;
    openButton.disabled = true;
    invitation.classList.add('is-opening');
    await wait(reducedMotion.matches ? 0 : 1000);
    invitation.classList.add('is-leaving');
    await wait(reducedMotion.matches ? 0 : 400);
    invitation.hidden = true;
    card.hidden = false;
    card.classList.add('card-enter');
    replayButton.hidden = false;
    headerNote.hidden = true;
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('birthday-title').focus({ preventScroll: true });
    scatterPetals();
    opening = false;
  });

  replayButton.addEventListener('click', () => {
    card.hidden = true;
    card.classList.remove('card-enter');
    invitation.hidden = false;
    invitation.classList.remove('is-opening', 'is-leaving');
    openButton.disabled = false;
    replayButton.hidden = true;
    headerNote.hidden = false;
    clearTimeout(petalCleanup);
    petals.replaceChildren();
    // Remove the letter anchor so replay starts at the envelope on refresh.
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    openButton.focus({ preventScroll: true });
  });

  surpriseButton.addEventListener('click', () => {
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    scatterPetals();
  });

  document.getElementById('close-note').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    surpriseButton.focus({ preventScroll: true });
  });
})();
