// Code-drawn characters, hazards and props for THE TURKEY HEIST.
// One clear job: draw Gus, the farmer, and every gameplay object in code
// on top of the AI background photo, so gameplay always stays dominant.

var GUS = window.GUS || {};

GUS.drawGroundShadow = function (ctx, x, y, w) {
  ctx.save();
  ctx.fillStyle = "rgba(30,16,4,0.35)";
  ctx.beginPath();
  ctx.ellipse(x, y + 6, w, w * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

GUS.drawTurkey = function (ctx, x, y, s, opts) {
  opts = opts || {};
  var run = opts.flap || 0;
  var legSwing = Math.sin(run * 10) * 8 * s;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#3a2200";
  ctx.lineJoin = "round";
  if (!opts.peeking) {
    ctx.fillStyle = "#3a2200";
    ctx.beginPath(); ctx.ellipse(-26, 34, 7, 16, 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(26, 34, 7, 16, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f6a623";
    ctx.beginPath(); ctx.ellipse(-26, 48, 9, 5, 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(26, 48, 9, 5, -0.15, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#5d3a1a";
  ctx.strokeStyle = "#3a2200";
  var feathers = [-52, -28, 0, 28, 52];
  for (var i = 0; i < feathers.length; i++) {
    var a = feathers[i] * Math.PI / 180;
    ctx.save();
    ctx.translate(Math.sin(a) * 34, -Math.cos(a) * 40 - 6);
    ctx.rotate(a * 0.9);
    ctx.beginPath(); ctx.ellipse(0, 0, 13, 30, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#c96a2e";
    ctx.beginPath(); ctx.ellipse(0, -6, 8, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffe9a3";
    ctx.beginPath(); ctx.ellipse(0, -14, 4.5, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#5d3a1a";
    ctx.restore();
  }
  ctx.fillStyle = "#6b4226";
  ctx.beginPath(); ctx.ellipse(0, 0, 42, 38, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#8a5a30";
  ctx.beginPath(); ctx.ellipse(0, 8, 30, 24, 0, 0, Math.PI * 2); ctx.fill();
  var wingY = -4 + Math.sin(run * 10) * 3;
  ctx.fillStyle = "#4e2f14";
  ctx.beginPath(); ctx.ellipse(14, wingY, 24, 14, -0.5, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#7a4a22";
  ctx.beginPath(); ctx.ellipse(30, -34, 17, 20, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#d93b2b";
  ctx.beginPath(); ctx.ellipse(34, -14, 6, 13, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f6a623";
  ctx.beginPath(); ctx.moveTo(44, -36); ctx.lineTo(62, -30); ctx.lineTo(44, -26);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(34, -42, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1c1005";
  ctx.beginPath(); ctx.arc(36, -42, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#d93b2b";
  ctx.beginPath(); ctx.ellipse(24, -52, 5, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
};

GUS.drawTurkeyPeeking = function (ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#3a2200";
  var feathers = [-40, 0, 40];
  ctx.fillStyle = "#5d3a1a";
  for (var i = 0; i < feathers.length; i++) {
    var a = feathers[i] * Math.PI / 180;
    ctx.save();
    ctx.translate(Math.sin(a) * 30, -Math.cos(a) * 26 - 4);
    ctx.rotate(a * 0.9);
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 26, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#c96a2e";
    ctx.beginPath(); ctx.ellipse(0, -4, 7, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#5d3a1a";
    ctx.restore();
  }
  ctx.fillStyle = "#7a4a22";
  ctx.beginPath(); ctx.ellipse(30, -26, 16, 18, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#d93b2b";
  ctx.beginPath(); ctx.ellipse(34, -8, 5, 11, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f6a623";
  ctx.beginPath(); ctx.moveTo(43, -28); ctx.lineTo(59, -23); ctx.lineTo(43, -19);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(33, -33, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1c1005";
  ctx.beginPath(); ctx.arc(35, -33, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
};

GUS.drawFarmer = function (ctx, x, y, s, opts) {
  opts = opts || {};
  var walk = opts.walkPhase || 0;
  var swing = Math.sin(walk) * 6 * s;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#2a1a08";
  ctx.lineJoin = "round";
  ctx.fillStyle = "#5b3a1e";
  ctx.beginPath(); ctx.ellipse(-14, 42, 10, 20, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(14, 42, 10, 20, -0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2f6db3";
  ctx.fillRect(-26, -6, 52, 46);
  ctx.strokeRect(-26, -6, 52, 46);
  ctx.fillStyle = "#2f6db3";
  ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(-20, -30); ctx.lineTo(-6, -30); ctx.lineTo(-6, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, -6); ctx.lineTo(20, -30); ctx.lineTo(6, -30); ctx.lineTo(6, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#c94f38";
  ctx.beginPath(); ctx.ellipse(0, -18, 34, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#e8e0c8";
  ctx.beginPath(); ctx.arc(0, -18, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f2c98a";
  ctx.beginPath(); ctx.arc(0, -58, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#8a5a30";
  ctx.beginPath(); ctx.ellipse(-8, -52, 8, 5, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(10, -52, 8, 5, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(-6, -60, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(8, -60, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1c1005";
  ctx.beginPath(); ctx.arc(-5, -60, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(9, -60, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e8b64c";
  ctx.beginPath(); ctx.ellipse(0, -74, 30, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -80, 18, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#6b4a1a";
  ctx.beginPath(); ctx.moveTo(38, -10); ctx.lineTo(58, -70 + swing); ctx.stroke();
  ctx.strokeStyle = "#c9c9c9";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(58, -70 + swing); ctx.lineTo(50, -84 + swing); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(58, -70 + swing); ctx.lineTo(58, -86 + swing); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(58, -70 + swing); ctx.lineTo(66, -84 + swing); ctx.stroke();
  ctx.restore();
  if (opts.emote) {
    ctx.save();
    ctx.font = "900 54px HeistSans, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 10;
    ctx.strokeStyle = "#3a2200";
    ctx.fillStyle = opts.emote === "!" ? "#ff3b30" : "#ffe9a3";
    ctx.strokeText(opts.emote, x + 52, y - 150);
    ctx.fillText(opts.emote, x + 52, y - 150);
    ctx.restore();
  }
};

GUS.drawVisionCone = function (ctx, fx, fy, dir, len, spread, alpha) {
  ctx.save();
  ctx.translate(fx, fy);
  var center = dir > 0 ? 0 : Math.PI;
  var a1 = center - spread;
  var a2 = center + spread;
  var grad = ctx.createLinearGradient(0, 0, Math.cos(center) * len, Math.sin(center) * len);
  grad.addColorStop(0, "rgba(255,222,60," + alpha + ")");
  grad.addColorStop(1, "rgba(255,222,60,0.06)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(a1) * len, Math.sin(a1) * len);
  ctx.lineTo(Math.cos(a2) * len, Math.sin(a2) * len);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,200,20,0.85)";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a1) * len, Math.sin(a1) * len); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a2) * len, Math.sin(a2) * len); ctx.stroke();
  ctx.restore();
};

GUS.drawHaystack = function (ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#7a5410";
  ctx.fillStyle = "#f2c14e";
  ctx.beginPath();
  ctx.moveTo(-70, 10);
  ctx.quadraticCurveTo(-68, -58, 0, -66);
  ctx.quadraticCurveTo(68, -58, 70, 10);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#c98f1b";
  ctx.lineWidth = 3;
  for (var i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 16, -52 + Math.abs(i) * 8);
    ctx.quadraticCurveTo(i * 18, -20, i * 22, 8);
    ctx.stroke();
  }
  ctx.strokeStyle = "#ffe9a3";
  ctx.lineWidth = 2;
  for (var j = -2; j <= 2; j++) {
    ctx.beginPath();
    ctx.moveTo(j * 22, -44 + Math.abs(j) * 6);
    ctx.quadraticCurveTo(j * 24, -14, j * 26, 6);
    ctx.stroke();
  }
  ctx.restore();
};

GUS.drawFence = function (ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = "#7a4a22";
  ctx.strokeStyle = "#4a2c10";
  ctx.lineWidth = 3;
  ctx.fillRect(-8, -46, 16, 56);
  ctx.strokeRect(-8, -46, 16, 56);
  ctx.beginPath(); ctx.moveTo(-8, -46); ctx.lineTo(0, -58); ctx.lineTo(8, -46); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillRect(-120, -34, 240, 12);
  ctx.strokeRect(-120, -34, 240, 12);
  ctx.fillRect(-120, -10, 240, 12);
  ctx.strokeRect(-120, -10, 240, 12);
  ctx.restore();
};

GUS.drawCorn = function (ctx, x, y, s, bob) {
  ctx.save();
  ctx.translate(x, y + Math.sin(bob || 0) * 4);
  ctx.scale(s, s);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#7a5410";
  ctx.fillStyle = "#ffd23e";
  ctx.beginPath(); ctx.ellipse(0, 0, 14, 24, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#e8a91c";
  ctx.lineWidth = 2;
  for (var i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * 5, -18); ctx.lineTo(i * 5, 18); ctx.stroke();
  }
  ctx.strokeStyle = "#3f7a2a";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-12, 6); ctx.quadraticCurveTo(-26, -6, -24, -20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, 6); ctx.quadraticCurveTo(26, -6, 24, -20); ctx.stroke();
  ctx.restore();
};

GUS.drawOven = function (ctx, x, y, s, glow) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#241207";
  if (glow) {
    ctx.save();
    ctx.fillStyle = "rgba(255,140,0,0.35)";
    ctx.beginPath(); ctx.arc(0, -10, 78, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#3a3a3a";
  ctx.beginPath(); ctx.roundRect(-58, -92, 116, 102, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#222222";
  ctx.beginPath(); ctx.roundRect(-46, -78, 92, 52, 6); ctx.fill(); ctx.stroke();
  var flick = 0.75 + Math.sin((glow || 0) * 6) * 0.25;
  ctx.fillStyle = "rgba(255," + Math.floor(120 + 80 * flick) + ",20,0.95)";
  ctx.beginPath(); ctx.roundRect(-38, -70, 76, 36, 4); ctx.fill();
  ctx.fillStyle = "#ffe9a3";
  for (var i = 0; i < 4; i++) {
    ctx.fillRect(-30 + i * 18, -66, 8, 28);
  }
  ctx.fillStyle = "#c9c9c9";
  ctx.beginPath(); ctx.roundRect(-58, -20, 116, 10, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ff8c00";
  ctx.beginPath(); ctx.arc(-30, -15, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(30, -15, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
};

GUS.drawKnife = function (ctx, x, y, s, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle || 0);
  ctx.scale(s, s);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#241207";
  ctx.fillStyle = "#dfe6ea";
  ctx.beginPath();
  ctx.moveTo(-8, -70);
  ctx.quadraticCurveTo(10, -40, 6, 6);
  ctx.lineTo(-14, 6);
  ctx.quadraticCurveTo(-16, -30, -8, -70);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#9aa5ab";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-4, -58); ctx.lineTo(0, -4); ctx.stroke();
  ctx.fillStyle = "#5b3a1e";
  ctx.strokeStyle = "#241207";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-14, 6, 22, 42, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ffe9a3";
  ctx.beginPath(); ctx.arc(-3, 18, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-3, 32, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
};

GUS.drawPan = function (ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#241207";
  ctx.fillStyle = "#2b2b2b";
  ctx.beginPath(); ctx.ellipse(0, 0, 52, 18, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ff8c00";
  ctx.beginPath(); ctx.ellipse(0, -4, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#7a4a1a";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(50, -2); ctx.lineTo(92, -10); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-14, -16); ctx.quadraticCurveTo(-20, -34, -12, -44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, -16); ctx.quadraticCurveTo(16, -34, 8, -46); ctx.stroke();
  ctx.restore();
};

GUS.drawGravyBoat = function (ctx, x, y, s, bob) {
  ctx.save();
  ctx.translate(x, y + Math.sin(bob || 0) * 4);
  ctx.scale(s, s);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#3a2200";
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(-26, -8);
  ctx.quadraticCurveTo(-30, 16, 0, 18);
  ctx.quadraticCurveTo(30, 16, 26, -8);
  ctx.quadraticCurveTo(10, -16, -10, -14);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#8a5a2a";
  ctx.beginPath(); ctx.ellipse(0, -8, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#3a2200";
  ctx.beginPath(); ctx.moveTo(26, -6); ctx.quadraticCurveTo(44, -2, 40, 12); ctx.stroke();
  ctx.fillStyle = "#ffd23e";
  ctx.beginPath();
  ctx.moveTo(-14, 22); ctx.lineTo(0, 40); ctx.lineTo(14, 22);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#3a2200";
  ctx.font = "900 22px HeistSans, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("+", 0, 34);
  ctx.restore();
};

GUS.drawHeart = function (ctx, x, y, s, filled) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = filled ? "#e63946" : "rgba(60,30,10,0.35)";
  ctx.strokeStyle = "#3a2200";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.bezierCurveTo(-16, -2, -12, -14, 0, -6);
  ctx.bezierCurveTo(12, -14, 16, -2, 0, 12);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
};
