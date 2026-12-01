(function () {
  // Wordmark: letters rise in one by one. The plain text stays as the accessible name.
  var h1 = document.getElementById("wordmark");
  if (h1) {
    var text = h1.textContent;
    h1.textContent = "";
    text.split("").forEach(function (c, i) {
      var s = document.createElement("span");
      s.setAttribute("aria-hidden", "true");
      if (c === " ") { s.className = "sp"; }
      else { s.className = "ch"; s.textContent = c; s.style.animationDelay = (0.15 + i * 0.07) + "s"; }
      h1.appendChild(s);
    });
  }

  // Newsletter: placeholder only.
  var form = document.getElementById("form"), status = document.getElementById("status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = "Trial site: connect MailerLite or Buttondown to collect real signups.";
    });
  }

  // Sound: a small synthesized 126 BPM groove, started only when the visitor asks for it.
  var btn = document.getElementById("sound"), label = document.getElementById("soundLabel"), now = document.getElementById("now");
  var BPM = 126, spb = 60 / BPM / 4, ac = null, master = null, timer = null, nextT = 0, step = 0, buf = null, playing = false;
  function noise() {
    if (buf) return buf;
    buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }
  function kick(t) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.14);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.4);
  }
  function hat(t, open) {
    var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), d = open ? 0.18 : 0.04;
    s.buffer = noise(); f.type = "highpass"; f.frequency.value = 7500;
    g.gain.setValueAtTime(open ? 0.16 : 0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + d + 0.02);
  }
  function clap(t) {
    var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise(); f.type = "bandpass"; f.frequency.value = 1600; f.Q.value = 1.2;
    g.gain.setValueAtTime(0.24, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 0.18);
  }
  function bass(t, hz) {
    var o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = "sawtooth"; o.frequency.value = hz; f.type = "lowpass";
    f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(120, t + 0.2);
    g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + 0.24);
  }
  function hit(s, t) {
    if (s % 4 === 0) kick(t);
    if (s % 4 === 2) hat(t, true); else if (s % 2 === 1) hat(t, false);
    if (s === 4 || s === 12) clap(t);
    if (s === 3 || s === 6) bass(t, 55);
    if (s === 10) bass(t, 65.41);
    if (s === 15) bass(t, 49);
  }
  function tick() {
    while (nextT < ac.currentTime + 0.15) {
      hit(step, nextT + (step % 2 ? spb * 0.1 : 0));
      nextT += spb; step = (step + 1) % 16;
    }
  }
  function start() {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
    master = ac.createGain(); master.gain.value = 0;
    master.gain.setTargetAtTime(0.5, ac.currentTime, 0.05);
    master.connect(ac.destination);
    nextT = ac.currentTime + 0.06; step = 0;
    timer = setInterval(tick, 25);
  }
  function stop() {
    clearInterval(timer); timer = null;
    var m = master;
    if (m) { m.gain.setTargetAtTime(0, ac.currentTime, 0.04); setTimeout(function () { try { m.disconnect(); } catch (e) {} }, 400); }
  }
  btn.addEventListener("click", function () {
    try { playing = !playing; if (playing) start(); else stop(); } catch (e) { playing = false; }
    document.body.classList.toggle("on", playing);
    btn.setAttribute("aria-pressed", playing ? "true" : "false");
    label.textContent = playing ? "Sound on" : "Sound off";
    now.textContent = playing ? "Now playing: studio loop (demo)" : "Headphones recommended";
  });
})();
