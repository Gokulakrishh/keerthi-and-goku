const cover = document.querySelector('#cover');
const invitation = document.querySelector('#invitation');
const theme = document.querySelector('#theme');
const entrance = document.querySelector('.open');

function displayPage() {
  const inside = location.pathname.replace(/\/$/, '') === '/page-2';
  cover.hidden = inside;
  invitation.hidden = !inside;
  if (!inside) theme.pause();
}
entrance.addEventListener('click', event => {
  event.preventDefault();
  theme.play().catch(() => {});
  history.pushState({}, '', '/page-2/');
  displayPage();
  window.scrollTo(0, 0);
  invitation.focus({preventScroll:true});
});
window.addEventListener('popstate', displayPage);
displayPage();
const writing = document.querySelector('.writing');
const phrase = writing.textContent;
writing.setAttribute('aria-label', phrase);
writing.replaceChildren();
for (const [wordIndex, word] of phrase.split(' ').entries()) {
  const group = document.createElement('span');
  group.className = 'word';
  group.setAttribute('aria-hidden', 'true');
  for (const [offset, character] of Array.from(word).entries()) {
    const letter = document.createElement('span');
    letter.textContent = character;
    letter.style.setProperty('--delay', ((wordIndex * 3 + offset) * 45) + 'ms');
    group.append(letter);
  }
  writing.append(group, ' ');
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('h1,h2,.writing,.verse,.chapter,.scene,.signature').forEach(el => observer.observe(el));
}
