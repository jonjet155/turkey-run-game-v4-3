// HUD pills, title screens and end screens for THE TURKEY HEIST.
// One clear job: every on-screen word lives in the same high-contrast
// cream pill style, identical in every shot.

var GUS = window.GUS || {};

GUS.PILL_BG = "#ffe9a3";
GUS.PILL_BORDER = "#6b3f17";
GUS.PILL_TEXT = "#3a2200";
GUS.FOOTER_TEXT = "THE TURKEY HEIST \u2022 GUS ESCAPES THANKSGIVING DINNER \u2022 MAKE.FUN";

GUS.drawPill = function (ctx, x, y, w, h, text, opts) {
  opts = opts || {};
  ctx.save();
  ctx.fillStyle = opts.bg || GUS.PILL_BG;
  ctx.strokeStyle = opts.border || GUS.PILL_BORDER;
  ctx.lineWidth = opts.lineWidth || 4;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = opts.color || GUS.PILL_TEXT;
  ctx.font = "900 " + (opts.fontSize || 24) + "px HeistSans, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
};

GUS.drawHud = function (ctx, st) {
  var stage = GUS.stageForDistance(st.distance);
  ctx.save();
  GUS.drawPill(ctx, 24, 18, 218, 46, "SCORE " + st.score);
  GUS.drawPill(ctx, 254, 18, 150, 46, Math.floor(st.distance) + " m");
  GUS.drawPill(ctx, 416, 18, 190, 46, stage.name);
  GUS.drawPill(ctx, 618, 18, 236, 46, "DINNER IN " + GUS.formatClock(st.feast));
  for (var i = 0; i < 3; i++) {
    GUS.drawHeart(ctx, 906 + i * 40, 41, 1.15, i < st.hearts);
  }
  GUS.drawPill(
    ctx, 1030, 18, 226, 46, st.shield ? "SHIELD ON" : "SHIELD",
    st.shield ? { bg: "#ffd23e" } : { bg: "rgba(255,233,163,0.45)" }
  );
  ctx.restore();
};

GUS.drawGapBar = function (ctx, st) {
  var gap = st.farmer.gap;
  var t = Math.max(0, Math.min(1, (30 - gap) / 28));
  var x = 24, y = 76, w = 300, h = 34;
  ctx.save();
  ctx.fillStyle = "rgba(40,20,4,0.55)";
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 17); ctx.fill();
  ctx.fillStyle = t > 0.66 ? "#ff3b30" : t > 0.33 ? "#ff9f1c" : "#7ec850";
  ctx.beginPath(); ctx.roundRect(x + 4, y + 4, (w - 8) * t, h - 8, 13); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 19px HeistSans, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(t > 0.66 ? "CLOSING IN!" : t > 0.33 ? "GETTING CLOSE" : "FAR AWAY", x + w / 2, y + h / 2 + 1);
  ctx.restore();
};

GUS.drawBigLabel = function (ctx, text, x, y, fontSize) {
  ctx.save();
  ctx.font = "900 " + (fontSize || 44) + "px HeistSans, sans-serif";
  var w = ctx.measureText(text).width + 56;
  var h = (fontSize || 44) + 26;
  ctx.fillStyle = "#ffe9a3";
  ctx.strokeStyle = "#6b3f17";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#3a2200";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y + 2);
  ctx.restore();
};

GUS.drawFooter = function (ctx) {
  ctx.save();
  ctx.fillStyle = "rgba(36,18,7,0.88)";
  ctx.fillRect(0, GUS.H - 44, GUS.W, 44);
  ctx.fillStyle = "#ffd23e";
  ctx.font = "900 22px HeistSans, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(GUS.FOOTER_TEXT, GUS.W / 2, GUS.H - 21);
  ctx.restore();
};

GUS.drawGoldTitle = function (ctx, text, x, y, fontSize) {
  ctx.save();
  ctx.font = "900 " + fontSize + "px HeistDisplay, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 12;
  ctx.strokeStyle = "#3a2200";
  ctx.lineJoin = "round";
  ctx.strokeText(text, x, y);
  var grad = ctx.createLinearGradient(0, y - fontSize / 2, 0, y + fontSize / 2);
  grad.addColorStop(0, "#fff3b0");
  grad.addColorStop(0.5, "#ffd23e");
  grad.addColorStop(1, "#e8960c");
  ctx.fillStyle = grad;
  ctx.fillText(text, x, y);
  ctx.restore();
};

GUS.drawTitleScreen = function (ctx, st) {
  ctx.save();
  ctx.fillStyle = "rgba(36,18,7,0.35)";
  ctx.fillRect(0, 120, GUS.W, 300);
  GUS.drawGoldTitle(ctx, "THE TURKEY HEIST", GUS.W / 2, 205, 96);
  ctx.font = "900 34px HeistSans, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#3a2200";
  ctx.strokeText("GUS ESCAPES THANKSGIVING DINNER", GUS.W / 2, 285);
  ctx.fillStyle = "#ffffff";
  ctx.fillText("GUS ESCAPES THANKSGIVING DINNER", GUS.W / 2, 285);
  ctx.font = "900 26px HeistSans, sans-serif";
  ctx.fillStyle = "#ffe9a3";
  ctx.strokeText("SPACE / UP jump  \u2022  HOLD DOWN to hide in hay  \u2022  R restart", GUS.W / 2, 348);
  ctx.fillText("SPACE / UP jump  \u2022  HOLD DOWN to hide in hay  \u2022  R restart", GUS.W / 2, 348);
  ctx.restore();
  GUS.drawBigLabel(ctx, "PRESS SPACE TO RUN", GUS.W / 2, 700, 34);
};

GUS.drawCaughtScreen = function (ctx, st) {
  ctx.save();
  ctx.fillStyle = "rgba(36,18,7,0.55)";
  ctx.fillRect(0, 0, GUS.W, GUS.H);
  GUS.drawGoldTitle(ctx, "CAUGHT!", GUS.W / 2, 250, 110);
  ctx.font = "900 32px HeistSans, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.strokeStyle = "#3a2200";
  var line = st.feast <= 0 ? "DINNER TIME! The feast clock ran out." : "The farmer got Gus before the woods.";
  ctx.strokeText(line, GUS.W / 2, 340);
  ctx.fillText(line, GUS.W / 2, 340);
  GUS.drawPill(ctx, GUS.W / 2 - 190, 400, 380, 56, "SCORE " + st.score + "  \u2022  " + Math.floor(st.distance) + " m", { fontSize: 28 });
  GUS.drawBigLabel(ctx, "PRESS R TO RUN AGAIN", GUS.W / 2, 520, 34);
  ctx.restore();
};

GUS.drawEscapedScreen = function (ctx, st) {
  ctx.save();
  ctx.fillStyle = "rgba(20,40,16,0.30)";
  ctx.fillRect(0, 0, GUS.W, GUS.H);
  GUS.drawGoldTitle(ctx, "ESCAPED!", GUS.W / 2, 150, 104);
  ctx.font = "900 32px HeistSans, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.strokeStyle = "#3a2200";
  ctx.strokeText("Gus made it to the woods. No dinner today!", GUS.W / 2, 225);
  ctx.fillText("Gus made it to the woods. No dinner today!", GUS.W / 2, 225);
  GUS.drawPill(ctx, GUS.W / 2 - 210, 640, 420, 56, "SCORE " + st.score + "  \u2022  1000 m", { fontSize: 28 });
  GUS.drawBigLabel(ctx, "PRESS R TO RUN AGAIN", GUS.W / 2, 730, 30);
  ctx.restore();
};
