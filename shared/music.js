/* Plays your MP3 if set, otherwise a soft generated melody (no licensing needed). */
window.Music = (function () {
  let ac, gain, audio, timer, on = false, step = 0, btn, src = '', theme = '';
  const scale = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25];
  const tune = [0,2,3,4,3,2,1,0, 2,3,5,4,3,4,2,1, 3,4,5,6,5,4,3,2, 4,3,2,1,2,1,0,0];
  function note(f, t, len, vol) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(gain); o.start(t); o.stop(t + len);
  }
  function tick() {
    const t = ac.currentTime + .05;
    if (theme === 'mor-mahal') {
      const royal = [329.63, 369.99, 440, 493.88, 440, 369.99, 329.63, 293.66];
      const f = royal[step % royal.length];
      note(f, t, 1.55, .38);
      note(f * 2, t + .08, .8, .12);
      if (step % 4 === 0) note(f / 2, t, 2.6, .22);
      step++;
      return;
    }
    note(scale[tune[step % tune.length]], t, 1.1, .5);
    if (step % 8 === 0) { note(146.83, t, 3.5, .35); note(220, t, 3.5, .2); }
    step++;
  }
  function paint() { btn.textContent = on ? '🔊' : '🔇'; btn.setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on'); }
  async function play() {
    try {
      if (src) { audio = audio || Object.assign(new Audio(src), { loop: true }); await audio.play(); }
      else {
        if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); gain = ac.createGain(); gain.gain.value = .18; gain.connect(ac.destination); }
        await ac.resume();         clearInterval(timer); timer = setInterval(tick, theme === 'mor-mahal' ? 680 : 420);
      }
      on = true;
    } catch (e) { on = false; }
    paint();
  }
  function stop() { on = false; clearInterval(timer); audio && audio.pause(); ac && ac.suspend(); paint(); }
  return {
    init(url, cardTheme) {
      src = url; theme = cardTheme || ''; btn = document.createElement('button'); btn.id = 'sound'; document.body.appendChild(btn); paint();
      btn.onclick = () => on ? stop() : play();
      document.addEventListener('visibilitychange', () => { if (document.hidden && on) stop(); });
    },
    play
  };
})();
