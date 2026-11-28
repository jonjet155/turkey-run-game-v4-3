// WebAudio sound effects for THE TURKEY HEIST.
// One clear job: every sound is synthesized in code, no audio files.

var GUS = window.GUS || {};

GUS.audio = {
  ctx: null,
  enabled: false,

  ensure: function () {
    if (this.ctx) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.enabled = true;
    } catch (e) {
      this.ctx = null;
    }
  },

  resume: function () {
    this.ensure();
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  },

  tone: function (freq, dur, type, vol, slideTo) {
    if (!this.enabled || !this.ctx) return;
    var t = this.ctx.currentTime;
    var o = this.ctx.createOscillator();
    var g = this.ctx.createGain();
    o.type = type || "square";
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  },

  noise: function (dur, vol, low) {
    if (!this.enabled || !this.ctx) return;
    var t = this.ctx.currentTime;
    var len = Math.floor(this.ctx.sampleRate * dur);
    var buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = this.ctx.createBufferSource();
    src.buffer = buf;
    var f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = low || 1200;
    var g = this.ctx.createGain();
    g.gain.setValueAtTime(vol || 0.1, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(this.ctx.destination);
    src.start(t);
  },

  gobble: function () {
    var self = this;
    [520, 430, 560, 420].forEach(function (f, i) {
      setTimeout(function () { self.tone(f, 0.09, "square", 0.1, f * 0.8); }, i * 70);
    });
  },

  jump: function () { this.tone(280, 0.18, "sine", 0.14, 620); },
  corn: function () { this.tone(880, 0.08, "triangle", 0.14); this.tone(1320, 0.12, "triangle", 0.1); },
  hide: function () { this.noise(0.25, 0.08, 500); },
  alarm: function () { this.tone(660, 0.12, "sawtooth", 0.12, 880); this.tone(880, 0.16, "sawtooth", 0.12, 660); },
  hurt: function () { this.tone(220, 0.3, "sawtooth", 0.16, 90); this.noise(0.2, 0.12, 800); },
  shield: function () { this.tone(523, 0.12, "triangle", 0.12); this.tone(784, 0.2, "triangle", 0.12); },
  sizzle: function () { this.noise(0.4, 0.06, 2400); },
  caught: function () {
    var self = this;
    [392, 330, 262, 196].forEach(function (f, i) {
      setTimeout(function () { self.tone(f, 0.25, "triangle", 0.14); }, i * 160);
    });
  },
  fanfare: function () {
    var self = this;
    [523, 659, 784, 1047, 1319].forEach(function (f, i) {
      setTimeout(function () { self.tone(f, 0.28, "triangle", 0.14); }, i * 130);
    });
  },
};
