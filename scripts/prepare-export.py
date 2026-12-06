"""Prepare the owner's published Canva export for independent static hosting.
The original response is kept in .review/ and is not committed.
"""
from pathlib import Path
import shutil
import re
source=Path('.review/canva-source.html').read_text()
source=source.replace('Mangalya Elite Wedding Events', 'Mangalya Heritage Venue')
old='https://owl-4pf52t.my.canva.site/you-are-invited'
source=source.replace('<base href="/you-are-invited/">','<base href="/">')
source=source.replace(old+'/page-2','https://gokuwedskeerthi.com/page-2/')
source=source.replace(old+'/_assets/','https://gokuwedskeerthi.com/_assets/')
source=re.sub(r'https://www\.google\.com/maps/place/Mangalya[^"\s]+', 'https://maps.app.goo.gl/2wJUNz9GS64gnXf59', source)
source=re.sub(r'https://www\.google\.com/maps/place/Aakash[^"\s]+', 'https://maps.app.goo.gl/mmfGWS4YfMHiQ9m18', source)
source=source.replace('<head>','<head><meta name="robots" content="noindex, nofollow"><link rel="canonical" href="https://gokuwedskeerthi.com/">',1)
# Canva validates navigation URLs as absolute URLs. Resolve this one against the
# current host so both Cloudflare preview URLs and the custom domain work.
local_navigation = """<script>(function localNavigation(value) {
  if (!value || typeof value !== 'object') return;
  for (const key of Object.keys(value)) {
    if (value[key] === 'https://gokuwedskeerthi.com/page-2/') {
      value[key] = new URL('/page-2/', window.location.href).href;
    } else if (typeof value[key] === 'object') localNavigation(value[key]);
  }
})(window.bootstrap);
// Keep the original invisible seal link and visible prompt usable on every
// viewport, including when Canva's artwork overlaps the link after animation.
function invitationEntrance(target) {
  return target instanceof Element && target.closest('#LBZMspT9Lt4mslGJ, #LBpCrng5452fBcpL');
}
// Start music from the guest's reveal tap. Browsers require this user gesture.
const themeAudio = new Audio('/_assets/myTheme.mp3');
themeAudio.loop = true;
themeAudio.preload = 'none';
function openInvitation(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  try { sessionStorage.setItem('play-theme-music', 'yes'); } catch (_) {}
  themeAudio.play().catch(function() {});
  window.location.assign('/page-2/');
}
document.addEventListener('click', function(event) {
  if (invitationEntrance(event.target)) openInvitation(event);
}, true);
document.addEventListener('keydown', function(event) {
  if (event.key === 'Enter' && invitationEntrance(event.target)) openInvitation(event);
}, true);
document.addEventListener('DOMContentLoaded', function() {
  try {
    if (sessionStorage.getItem('play-theme-music') === 'yes') {
      sessionStorage.removeItem('play-theme-music');
      themeAudio.play().catch(function() {});
    }
  } catch (_) {}
});
const entranceObserver = new MutationObserver(function() {
  const prompt = document.getElementById('LBZMspT9Lt4mslGJ');
  if (prompt) {
    prompt.setAttribute('role', 'link');
    prompt.setAttribute('tabindex', '0');
    prompt.setAttribute('aria-label', 'Open wedding invitation');
    prompt.style.cursor = 'pointer';
    entranceObserver.disconnect();
  }
});
entranceObserver.observe(document.getElementById('root'), {childList:true, subtree:true});
// Make the visible venue text clickable as well as the original map hotspots.
const venueLinks = [
  {textId:'LB4XwQzjsJcC1GgZ', hotspotId:'LB0Y8dLbrqs9s2vC', name:'Mangalya Heritage Venue', url:'https://maps.app.goo.gl/2wJUNz9GS64gnXf59'},
  {textId:'LBZcqdC3wXV79Gq0', hotspotId:'LBkQBtByhCHcWhZs', name:'Aakash Family Club', url:'https://maps.app.goo.gl/mmfGWS4YfMHiQ9m18'}
];
function openVenue(event) {
  if (!(event.target instanceof Element)) return;
  const venue = venueLinks.find(v => event.target.closest('#'+v.textId+', #'+v.hotspotId));
  if (!venue) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  window.open(venue.url, '_blank', 'noopener,noreferrer');
}
document.addEventListener('click', openVenue, true);
document.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') openVenue(event);
}, true);
const venueObserver = new MutationObserver(function() {
  let found = 0;
  for (const venue of venueLinks) {
    const text = document.getElementById(venue.textId);
    if (!text) continue;
    text.setAttribute('role', 'link');
    text.setAttribute('tabindex', '0');
    text.setAttribute('aria-label', 'Open '+venue.name+' in Google Maps');
    text.style.cursor = 'pointer';
    found++;
  }
  if (found === venueLinks.length) venueObserver.disconnect();
});
venueObserver.observe(document.getElementById('root'), {childList:true, subtree:true});
</script>"""
source=source.replace('<script crossorigin="anonymous" src="_assets/32bcb9c0b47896d7.runtime.js"',local_navigation+'<script crossorigin="anonymous" src="_assets/32bcb9c0b47896d7.runtime.js"',1)
# Keep both URLs used by the exported router available on static hosting.
Path('index.html').write_text(source)
Path('page-2').mkdir(exist_ok=True)
Path('page-2/index.html').write_text(source.replace('href="https://gokuwedskeerthi.com/"','href="https://gokuwedskeerthi.com/page-2/"'))
shutil.copy2('myTheme.mp3', '_assets/myTheme.mp3')
assert old not in source
print('Prepared original export at / and /page-2/.')
