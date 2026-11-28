// Game loop, farmer AI, spawning and collisions for THE TURKEY HEIST.
// One clear job: run the escape — input, physics, farmer states, hazards,
// scoring, and the four fixed screenshot states used by the maker.

var GUS = window.GUS || {};

GUS.engine = {
  canvas: null,
  ctx: null,
  st: null,
  shot: null,
  lastT: 0,
  raf: 0,

  init: function (canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.st = GUS.newState();
    var params = new URLSearchParams(window.location.search);
    this.shot = params.get("shot");
    if (this.shot) this.applyShot(this.shot);
    this.bindInput();
    this.lastT = performance.now();
    var self = this;
    var loop = function (t) {
      self.tick(t);
      self.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  },

  applyShot: function (shot) {
    var st = this.st;
    if (shot === "cover") {
      st.screen = "cover";
      st.score = 0;
      st.distance = 0;
      st.feast = 150;
      st.farmer.state = "suspicious";
      st.farmer.suspicion = 0.5;
      st.farmer.gap = 22;
      st.farmer.x = 180;
      st.turkey.x = 430;
      st.turkey.flap = 0.6;
    } else if (shot === "farm") {
      st.screen = "play";
      st.score = 350;
      st.distance = 120;
      st.feast = 125;
      st.farmer.state = "suspicious";
      st.farmer.suspicion = 0.55;
      st.farmer.gap = 18;
      st.farmer.x = 150;
      st.turkey.hidden = true;
      st.turkey.hideTime = 1.2;
      st.turkey.x = 350;
      st.entities = [
        { kind: "hay", x: 350, y: GUS.GROUND_Y },
        { kind: "corn", x: 560, y: GUS.GROUND_Y - 120, bob: 0.4 },
        { kind: "corn", x: 640, y: GUS.GROUND_Y - 60, bob: 1.1 },
        { kind: "fence", x: 1050, y: GUS.GROUND_Y },
      ];
    } else if (shot === "kitchen") {
      st.screen = "play";
      st.score = 1250;
      st.distance = 520;
      st.feast = 92;
      st.shield = true;
      st.farmer.state = "chase";
      st.farmer.suspicion = 0.95;
      st.farmer.gap = 8;
      st.farmer.x = 150;
      st.turkey.x = 380;
      st.turkey.flap = 0.8;
      st.entities = [
        { kind: "oven", x: 230, y: GUS.GROUND_Y, s: 1.5 },
        { kind: "knife", x: 920, y: GUS.GROUND_Y - 40, angle: -0.5 },
        { kind: "pan", x: 1090, y: GUS.GROUND_Y },
        { kind: "gravy", x: 540, y: GUS.GROUND_Y - 40, bob: 0.7 },
        { kind: "corn", x: 780, y: GUS.GROUND_Y - 130, bob: 0.2 },
      ];
    } else if (shot === "end") {
      st.screen = "escaped";
      st.score = 2400;
      st.distance = 1000;
      st.feast = 48;
      st.turkey.x = GUS.W / 2;
    }
  },

  bindInput: function () {
    var self = this;
    window.addEventListener("keydown", function (e) {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        self.onJump();
      } else if (e.code === "ArrowDown") {
        e.preventDefault();
        self.st.keys.down = true;
      } else if (e.code === "KeyR") {
        self.restart();
      } else if (e.code === "Enter") {
        self.onJump();
      }
    });
    window.addEventListener("keyup", function (e) {
      if (e.code === "ArrowDown") self.st.keys.down = false;
    });
    this.canvas.addEventListener("mousedown", function () {
      GUS.audio.resume();
      self.onJump();
    });
  },

  onJump: function () {
    GUS.audio.resume();
    var st = this.st;
    if (st.screen === "cover") {
      st.screen = "play";
      GUS.audio.gobble();
      return;
    }
    if (st.screen === "caught" || st.screen === "escaped") return;
    if (st.turkey.grounded && !st.turkey.hidden) {
      st.turkey.vy = -760;
      st.turkey.grounded = false;
      GUS.audio.jump();
    }
  },

  restart: function () {
    var keepShot = this.shot;
    this.st = GUS.newState();
    this.st.screen = "play";
    if (keepShot) this.applyShot(keepShot);
    GUS.audio.gobble();
  },

  nearHay: function () {
    var st = this.st;
    for (var i = 0; i < st.entities.length; i++) {
      var e = st.entities[i];
      if (e.kind === "hay" && Math.abs(e.x - st.turkey.x) < 90) return e;
    }
    return null;
  },

  tick: function (t) {
    var dt = Math.min(0.05, (t - this.lastT) / 1000 || 0.016);
    this.lastT = t;
    var st = this.st;
    if (this.shot) {
      this.render();
      return;
    }
    if (st.screen === "play") this.update(dt);
    this.render();
  },

  update: function (dt) {
    var st = this.st;
    st.time += dt;
    st.feast -= dt;
    if (st.feast <= 0) {
      st.feast = 0;
      this.endRun("caught");
      return;
    }
    var stage = GUS.stageForDistance(st.distance);
    st.speed = 9.5 + (st.distance / 1000) * 3.5;
    st.distance += st.speed * dt;
    if (st.distance >= GUS.ESCAPE_DISTANCE) {
      st.distance = GUS.ESCAPE_DISTANCE;
      this.endRun("escaped");
      return;
    }
    var tk = st.turkey;
    tk.flap += dt;
    if (tk.invulnerable > 0) tk.invulnerable -= dt;
    var hay = this.nearHay();
    if (st.keys.down && hay && tk.grounded) {
      if (!tk.hidden) {
        tk.hidden = true;
        tk.hideTime = 0;
        st.score += 250;
        st.message = "HIDDEN! +250";
        st.messageT = 1.4;
        GUS.audio.hide();
      }
      tk.hideTime += dt;
    } else {
      tk.hidden = false;
    }
    if (!tk.grounded) {
      tk.vy += 2100 * dt;
      tk.y += tk.vy * dt;
      if (tk.y >= GUS.GROUND_Y) {
        tk.y = GUS.GROUND_Y;
        tk.vy = 0;
        tk.grounded = true;
      }
    }
    this.updateFarmer(dt);
    this.updateEntities(dt);
    this.spawn(dt, stage);
    if (st.messageT > 0) st.messageT -= dt;
  },

  updateFarmer: function (dt) {
    var st = this.st;
    var f = st.farmer;
    f.walkPhase += dt * (f.state === "chase" ? 11 : 6);
    f.bob += dt;
    var visible = !st.turkey.hidden;
    if (visible) f.suspicion += dt * 0.22;
    else f.suspicion -= dt * 0.55;
    if (st.turkey.y < GUS.GROUND_Y - 120) f.suspicion += dt * 0.1;
    f.suspicion = Math.max(0, Math.min(1, f.suspicion));
    if (f.suspicion > 0.75) {
      if (f.state !== "chase") { f.state = "chase"; GUS.audio.alarm(); }
    } else if (f.suspicion > 0.35) {
      f.state = "suspicious";
    } else {
      f.state = "patrol";
    }
    if (f.state === "chase") f.gap -= dt * 4.2;
    else if (f.state === "suspicious") f.gap -= dt * 1.1;
    else f.gap += dt * 0.8;
    f.gap = Math.max(2, Math.min(30, f.gap));
    f.x = GUS.FARMER_HOME_X + (30 - f.gap) * 2;
    if (f.gap <= 2.5) this.endRun("caught");
  },

  updateEntities: function (dt) {
    var st = this.st;
    var scroll = st.speed * 34 * dt;
    var tk = st.turkey;
    for (var i = st.entities.length - 1; i >= 0; i--) {
      var e = st.entities[i];
      e.x -= scroll;
      if (e.bob !== undefined) e.bob += dt * 3;
      if (e.x < -140) {
        st.entities.splice(i, 1);
        continue;
      }
      var dx = Math.abs(e.x - tk.x);
      var dy = Math.abs((e.y || GUS.GROUND_Y) - tk.y);
      if (tk.hidden) continue;
      if (e.kind === "corn" && dx < 55 && dy < 90) {
        st.score += 100;
        st.entities.splice(i, 1);
        GUS.audio.corn();
      } else if (e.kind === "gravy" && dx < 60 && dy < 100) {
        st.shield = true;
        st.entities.splice(i, 1);
        st.message = "SHIELD!";
        st.messageT = 1.4;
        GUS.audio.shield();
      } else if ((e.kind === "oven" || e.kind === "knife" || e.kind === "pan" || e.kind === "fence") && dx < 62 && dy < 110) {
        this.hitHazard(e);
        st.entities.splice(i, 1);
      }
    }
  },

  hitHazard: function (e) {
    var st = this.st;
    if (st.turkey.invulnerable > 0) return;
    if (st.shield) {
      st.shield = false;
      st.turkey.invulnerable = 1.6;
      st.message = "SHIELD SAVED GUS!";
      st.messageT = 1.4;
      GUS.audio.shield();
      return;
    }
    st.hearts -= 1;
    st.turkey.invulnerable = 1.6;
    GUS.audio.hurt();
    if (e.kind === "oven" || e.kind === "pan") GUS.audio.sizzle();
    if (st.hearts <= 0) this.endRun("caught");
  },

  spawn: function (dt, stage) {
    var st = this.st;
    var sp = st.spawn;
    sp.corn -= dt;
    if (sp.corn <= 0) {
      sp.corn = 1.1 + Math.random() * 0.9;
      st.entities.push({
        kind: "corn",
        x: GUS.W + 60,
        y: GUS.GROUND_Y - (Math.random() < 0.5 ? 60 : 130),
        bob: Math.random() * 6,
      });
    }
    sp.hay -= dt;
    if (sp.hay <= 0) {
      sp.hay = 5 + Math.random() * 3;
      st.entities.push({ kind: "hay", x: GUS.W + 80, y: GUS.GROUND_Y });
    }
    sp.hazard -= dt;
    if (sp.hazard <= 0) {
      sp.hazard = 2.0 + Math.random() * 1.2;
      var roll = Math.random();
      var kind = "fence";
      if (stage.name === "KITCHEN") kind = roll < 0.4 ? "oven" : roll < 0.75 ? "knife" : "pan";
      else if (stage.name === "WOODS") kind = roll < 0.5 ? "knife" : "fence";
      st.entities.push({
        kind: kind,
        x: GUS.W + 80,
        y: GUS.GROUND_Y,
        angle: kind === "knife" ? -0.4 - Math.random() * 0.3 : 0,
      });
    }
    sp.gravy -= dt;
    if (sp.gravy <= 0) {
      sp.gravy = 16 + Math.random() * 6;
      st.entities.push({ kind: "gravy", x: GUS.W + 60, y: GUS.GROUND_Y - 90, bob: 0 });
    }
  },

  endRun: function (screen) {
    var st = this.st;
    st.screen = screen;
    st.turkey.hidden = false;
    if (screen === "escaped") GUS.audio.fanfare();
    else GUS.audio.caught();
  },

  render: function () {
    var ctx = this.ctx;
    var st = this.st;
    var stage = GUS.stageForDistance(st.distance);
    ctx.clearRect(0, 0, GUS.W, GUS.H);
    if (st.screen === "escaped") {
      GUS.drawStageBackground(ctx, "woods", GUS.W, GUS.H);
      GUS.drawGroundShadow(ctx, GUS.W / 2, 660, 150);
      GUS.drawTurkey(ctx, GUS.W / 2, 560, 2.3, { flap: 0.4 });
      GUS.drawEscapedScreen(ctx, st);
      GUS.drawHud(ctx, st);
      GUS.drawFooter(ctx);
      return;
    }
    GUS.drawStageBackground(ctx, stage.bg, GUS.W, GUS.H);
    this.drawEntities(ctx);
    var f = st.farmer;
    var coneDir = 1;
    var coneLen = f.state === "chase" ? 560 : f.state === "suspicious" ? 620 : 460;
    var coneSpread = f.state === "suspicious" ? 0.3 : f.state === "chase" ? 0.26 : 0.22;
    var coneAlpha = f.state === "patrol" ? 0.28 : 0.5;
    GUS.drawVisionCone(ctx, f.x + 40, GUS.GROUND_Y - 110, coneDir, coneLen, coneSpread, coneAlpha);
    GUS.drawGroundShadow(ctx, f.x, GUS.GROUND_Y, 60);
    var emote = f.state === "chase" ? "!" : f.state === "suspicious" ? "?" : null;
    GUS.drawFarmer(ctx, f.x, GUS.GROUND_Y, 1.35, { emote: emote, walkPhase: f.walkPhase });
    var tk = st.turkey;
    if (tk.hidden) {
      var hay = this.nearHay();
      var hx = hay ? hay.x : tk.x;
      GUS.drawTurkeyPeeking(ctx, hx, GUS.GROUND_Y - 78, 1.15);
      GUS.drawBigLabel(ctx, "HIDDEN! +250", hx, GUS.GROUND_Y - 260, 40);
    } else {
      if (st.shield) {
        ctx.save();
        ctx.strokeStyle = "rgba(255,210,62,0.95)";
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(tk.x, tk.y - 20, 105, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "rgba(255,210,62,0.4)";
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(tk.x, tk.y - 20, 112, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      var blink = tk.invulnerable > 0 && Math.floor(tk.invulnerable * 8) % 2 === 0;
      if (!blink) {
        GUS.drawGroundShadow(ctx, tk.x, GUS.GROUND_Y, 55);
        GUS.drawTurkey(ctx, tk.x, tk.y - 10, 1.35, { flap: tk.flap });
      }
    }
    if (st.screen === "cover") {
      GUS.drawTitleScreen(ctx, st);
    } else {
      GUS.drawGapBar(ctx, st);
      if (st.messageT > 0 && st.message) {
        GUS.drawBigLabel(ctx, st.message, GUS.W / 2, 180, 40);
      }
      if (this.shot === "farm") {
        GUS.drawBigLabel(ctx, "HIDE!", 350, GUS.GROUND_Y - 340, 44);
      }
      if (this.shot === "kitchen") {
        GUS.drawBigLabel(ctx, "OVEN!", 230, 360, 44);
        GUS.drawBigLabel(ctx, "KNIFE!", 920, GUS.GROUND_Y - 330, 44);
      }
    }
    GUS.drawHud(ctx, st);
    GUS.drawFooter(ctx);
    if (st.screen === "caught") {
      GUS.drawCaughtScreen(ctx, st);
      GUS.drawFooter(ctx);
    }
  },

  drawEntities: function (ctx) {
    var st = this.st;
    for (var i = 0; i < st.entities.length; i++) {
      var e = st.entities[i];
      if (e.kind === "hay") GUS.drawHaystack(ctx, e.x, e.y, 1.15);
      else if (e.kind === "fence") GUS.drawFence(ctx, e.x, e.y, 1.0);
      else if (e.kind === "corn") GUS.drawCorn(ctx, e.x, e.y, 1.0, e.bob || 0);
      else if (e.kind === "oven") GUS.drawOven(ctx, e.x, e.y - 10, e.s || 1.15, st.time || 1);
      else if (e.kind === "knife") GUS.drawKnife(ctx, e.x, e.y - 30, 1.25, e.angle || 0);
      else if (e.kind === "pan") GUS.drawPan(ctx, e.x, e.y - 6, 1.1);
      else if (e.kind === "gravy") GUS.drawGravyBoat(ctx, e.x, e.y, 1.0, e.bob || 0);
    }
  },
};
