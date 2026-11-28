// Boot for THE TURKEY HEIST.
// One clear job: load the photos and fonts, then start the engine and
// signal the screenshot maker when the first frame is ready.

(function () {
  var canvas = document.getElementById("game");
  function start() {
    GUS.engine.init(canvas);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        window.__shotReady = true;
      });
    } else {
      window.__shotReady = true;
    }
  }
  GUS.loadBackgrounds().then(function () {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
    } else {
      start();
    }
  });
  setTimeout(function () { window.__shotReady = true; }, 6000);
})();
