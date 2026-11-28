/* Responsive helpers for embedded figures in blog posts. */
(function () {
  "use strict";

  // 1. Let .wide-embed blocks use the space to the right of the text column
  //    (up to data-max-width), but never wider than the screen.
  function sizeWideEmbeds() {
    var vw = document.documentElement.clientWidth;
    var els = document.querySelectorAll(".wide-embed");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.style.width = "100%";
      var colWidth = el.getBoundingClientRect().width;
      var left = el.getBoundingClientRect().left;
      var max = parseInt(el.getAttribute("data-max-width"), 10) || 985;
      var w = Math.max(colWidth, Math.min(max, vw - left - 16));
      el.style.width = Math.floor(w) + "px";
    }
  }
  var t;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(sizeWideEmbeds, 100); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sizeWideEmbeds);
  else sizeWideEmbeds();

  // 2. Auto-size iframe heights from messages sent by the embedded page:
  //    Datawrapper charts send {"datawrapper-height": {id: px}};
  //    our own embeds send {"embed-height": px}.
  window.addEventListener("message", function (e) {
    var d = e.data, h = null;
    if (!d || typeof d !== "object") return;
    if (d["datawrapper-height"]) { for (var k in d["datawrapper-height"]) h = d["datawrapper-height"][k]; }
    else if (typeof d["embed-height"] === "number") h = d["embed-height"];
    if (!h) return;
    var frames = document.getElementsByTagName("iframe");
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === e.source) frames[i].style.height = Math.ceil(h) + "px";
    }
  });
})();
