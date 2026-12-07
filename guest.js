if (parent !== window && location.search === '?art') {
  fetch('/artwork.html').then(response => {
    if (!response.ok) throw Error('Invitation unavailable');
    return response.text();
  }).then(html => {
    document.open();
    document.write(html);
    document.close();
  }).catch(() => {document.body.textContent = 'Please reload to open the invitation.'});
} else {
  const music = new Audio('/_assets/myTheme.mp3');
  music.loop = true;
  music.preload = 'none';
  const frame = document.createElement('iframe');
  frame.title = 'Gokulakrishnan and Kiruthika’s wedding invitation';
  frame.allow = 'autoplay';
  const render = () => { frame.src = location.pathname + '?art'; };
  window.openWeddingInvitation = () => {
    music.play().catch(() => {});
    history.pushState({}, '', '/page-2/');
    render();
  };
  window.addEventListener('popstate', () => {if (location.pathname === '/') music.pause();render();});
  music.id = 'theme';
  document.body.append(music, frame);
  render();
}
