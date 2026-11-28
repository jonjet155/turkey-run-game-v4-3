// Game constants and state factory for THE TURKEY HEIST.
// One clear job: hold every tunable number and build a fresh game state.

var GUS = window.GUS || {};
GUS.W = 1280;
GUS.H = 800;
GUS.GROUND_Y = 648;
GUS.FEAST_SECONDS = 150;
GUS.ESCAPE_DISTANCE = 1000;
GUS.TURKEY_X = 380;
GUS.FARMER_HOME_X = 130;

GUS.STAGES = [
  { name: "BARNYARD", from: 0, to: 400, bg: "farm" },
  { name: "KITCHEN", from: 400, to: 700, bg: "kitchen" },
  { name: "WOODS", from: 700, to: 1000, bg: "woods" },
];

GUS.stageForDistance = function (d) {
  for (var i = 0; i < GUS.STAGES.length; i++) {
    if (d < GUS.STAGES[i].to) return GUS.STAGES[i];
  }
  return GUS.STAGES[GUS.STAGES.length - 1];
};

GUS.newState = function () {
  return {
    screen: "cover",
    score: 0,
    distance: 0,
    hearts: 3,
    shield: false,
    feast: GUS.FEAST_SECONDS,
    time: 0,
    speed: 9.5,
    muted: false,
    turkey: {
      x: GUS.TURKEY_X, y: GUS.GROUND_Y, vy: 0, grounded: true,
      hidden: false, hideTime: 0, flap: 0, invulnerable: 0,
    },
    farmer: {
      x: GUS.FARMER_HOME_X, gap: 28, suspicion: 0.12,
      state: "patrol", bob: 0, walkPhase: 0,
    },
    keys: { down: false },
    entities: [],
    spawn: { corn: 0.8, hay: 4.5, hazard: 2.2, gravy: 14 },
    message: "",
    messageT: 0,
    flashes: [],
    runId: 0,
  };
};

GUS.formatClock = function (seconds) {
  var s = Math.max(0, Math.ceil(seconds));
  var m = Math.floor(s / 60);
  var r = s % 60;
  return m + ":" + (r < 10 ? "0" + r : "" + r);
};
