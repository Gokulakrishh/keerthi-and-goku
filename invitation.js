'use strict';

const cover = document.getElementById('cover');
const invitation = document.getElementById('invitation');
const openButton = document.getElementById('open-invitation');
const musicToggle = document.getElementById('music-toggle');
const reopenButton = document.getElementById('reopen-cover');
const statusMessage = document.getElementById('status');
let audioContext, master, timer, isPlaying = false, nextNoteTime = 0, noteIndex = 0, statusTimer;

// Original instrumental sample synthesized locally; no external audio or tracking.
const melody = [72,76,79,76,74,72,67,null,69,72,76,72,71,69,64,null,65,69,72,76,74,72,69,null,67,71,74,79,76,74,72,null];
const chords = [[48,55,60],[45,52,57],[41,48,53],[43,50,55]];

function announce(message) {
  clearTimeout(statusTimer);
  statusMessage.textContent = message;
  statusTimer = setTimeout(() => { statusMessage.textContent = ''; }, 4500);
}
function setMusicUI() {
  musicToggle.classList.toggle('playing', isPlaying);
  musicToggle.setAttribute('aria-pressed', String(isPlaying));
  musicToggle.setAttribute('aria-label', isPlaying ? 'Pause preview music' : 'Play preview music');
  musicToggle.title = isPlaying ? 'Pause sample music' : 'Play sample music';
  document.getElementById('music-label').textContent = isPlaying ? 'Music on' : 'Music off';
}
function tone(midi, time, duration, volume) {
  const frequency = 440 * Math.pow(2, (midi - 69) / 12);
  [1,2,3].forEach((partial, index) => {
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = frequency * partial;
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(volume * [1,.19,.055][index], time + .025);
    envelope.gain.exponentialRampToValueAtTime(.0001, time + duration);
    oscillator.connect(envelope); envelope.connect(master);
    oscillator.start(time); oscillator.stop(time + duration + .05);
    oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
  });
}
function scheduleMusic() {
  while (nextNoteTime < audioContext.currentTime + .3) {
    const note = melody[noteIndex % melody.length];
    if (note !== null) tone(note, nextNoteTime, 2.8, .12);
    if (noteIndex % 4 === 0) {
      chords[Math.floor((noteIndex % 32) / 8)].forEach((note, i) => tone(note, nextNoteTime + i * .12, 3.8, .052));
    }
    noteIndex++; nextNoteTime += .65;
  }
}
async function startMusic() {
  if (isPlaying) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error('Audio unavailable');
    if (!audioContext) {
      audioContext = new AudioContextClass();
      master = audioContext.createGain(); master.gain.value = .6; master.connect(audioContext.destination);
    }
    await audioContext.resume();
    if (document.hidden) { await audioContext.suspend(); return; }
    isPlaying = true; nextNoteTime = audioContext.currentTime + .08;
    scheduleMusic(); timer = setInterval(scheduleMusic, 100); setMusicUI();
  } catch { announce('Music could not start in this browser. You can still enjoy the invitation.'); }
}
async function stopMusic() {
  isPlaying = false; clearInterval(timer); setMusicUI();
  if (audioContext && audioContext.state === 'running') await audioContext.suspend();
}
openButton.addEventListener('click', () => {
  openButton.disabled = true;
  if (document.getElementById('with-music').checked) startMusic();
  cover.classList.add('leaving');
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 550;
  setTimeout(() => {
    cover.hidden = true; invitation.hidden = false; musicToggle.hidden = false; invitation.classList.add('invitation-enter');
    window.scrollTo({top:0, behavior:'instant'});
    document.getElementById('couple-names').focus({preventScroll:true});
  }, delay);
});
musicToggle.addEventListener('click', async () => {
  musicToggle.disabled = true;
  try { if (isPlaying) await stopMusic(); else await startMusic(); }
  finally { musicToggle.disabled = false; }
});
reopenButton.addEventListener('click', async () => {
  await stopMusic(); invitation.hidden = true; cover.hidden = false; musicToggle.hidden = true;
  cover.classList.remove('leaving'); openButton.disabled = false;
  window.scrollTo({top:0, behavior:'instant'}); openButton.focus({preventScroll:true});
});
document.addEventListener('visibilitychange', () => { if (document.hidden && isPlaying) stopMusic(); });
// Without JavaScript, the complete invitation remains readable and maps still work.
invitation.hidden = true; cover.hidden = false; musicToggle.hidden = true; reopenButton.hidden = false;
