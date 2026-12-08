/* Interactive India map of working locations.
   Usage: IndiaMap.mount(document.getElementById("map")); */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function h(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function tint(hex, a) {
    var v = parseInt(hex.slice(1), 16);
    return "rgba(" + (v >> 16) + "," + ((v >> 8) & 255) + "," + (v & 255) + "," + a + ")";
  }
  function fmt(n) { return n.toLocaleString("en-IN"); }

  function mount(root) {
    var M = window.INDIA_MAP, S = window.WORK_STATES, L = window.WORK_LOCATIONS;
    if (!M || !S || !L || !root) return;

    var full = { x: M.vb[0], y: M.vb[1], w: M.vb[2], h: M.vb[3] };
    var cur = Object.assign({}, full);
    var selected = { state: null, id: null };
    var proj = function (lon, lat) { return [(lon - M.lon0) * M.cx * M.k, (M.latmax - lat) * M.k]; };

    var picked = {};
    L.forEach(function (l) { picked[l.state + "|" + l.district] = l; });
    // Biswanath is shown on the 2011 map as part of Sonitpur; both are highlighted.

    root.classList.add("imap");
    root.innerHTML = "";

    /* toolbar: state chips */
    var bar = h("div", "imap-chips");
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Filter by state");
    var allChip = h("button", "chip is-active", "All states <span>20</span>");
    allChip.type = "button";
    allChip.addEventListener("click", function () { selectState(null); });
    bar.appendChild(allChip);
    var chips = {};
    Object.keys(S).forEach(function (st) {
      var count = L.filter(function (l) { return l.state === st; }).length;
      var c = h("button", "chip", '<i style="background:' + S[st].color + '"></i>' + st + " <span>" + count + "</span>");
      c.type = "button";
      c.addEventListener("click", function () { selectState(st); });
      chips[st] = c;
      bar.appendChild(c);
    });
    root.appendChild(bar);

    var body = h("div", "imap-body");
    var stage = h("div", "imap-stage");
    var panel = h("aside", "imap-panel");
    panel.setAttribute("aria-live", "polite");
    body.appendChild(stage);
    body.appendChild(panel);
    root.appendChild(body);

    var svg = el("svg", { viewBox: [full.x, full.y, full.w, full.h].join(" "), role: "img", "aria-label": "Map of India showing 20 working districts across 9 states" }, stage);
    var gMap = el("g", { class: "imap-districts" }, svg);
    var gMark = el("g", { class: "imap-markers" }, svg);

    var tip = h("div", "imap-tip");
    stage.appendChild(tip);
    var reset = h("button", "imap-reset", "&#8634; Full India");
    reset.type = "button";
    reset.addEventListener("click", function () { selectState(null); });
    stage.appendChild(reset);
    var legend = h("div", "imap-legend", '<span><b class="lg lg-sel"></b>Working district</span><span><b class="lg lg-st"></b>Working state</span><span><b class="lg lg-oth"></b>Other</span>');
    stage.appendChild(legend);

    /* districts */
    var statePaths = {};
    M.f.forEach(function (f) {
      var loc = picked[f.s + "|" + f.n];
      var inState = !!S[f.s];
      var fill = loc ? S[f.s].color : inState ? tint(S[f.s].color, 0.2) : "#ebe8e1";
      var p = el("path", { d: f.d, fill: fill, class: loc ? "d-sel" : inState ? "d-st" : "d-oth" }, gMap);
      p.__f = f;
      if (inState) (statePaths[f.s] = statePaths[f.s] || []).push(p);
      p.addEventListener("mousemove", function (e) {
        var r = stage.getBoundingClientRect();
        tip.innerHTML = "<b>" + f.n + "</b><span>" + f.s + (loc ? " · Location " + loc.id : "") + "</span>";
        tip.style.left = (e.clientX - r.left) + "px";
        tip.style.top = (e.clientY - r.top) + "px";
        tip.classList.add("on");
      });
      p.addEventListener("mouseleave", function () { tip.classList.remove("on"); });
      p.addEventListener("click", function () {
        if (loc) selectLocation(loc.id);
        else if (inState) selectState(f.s);
      });
    });

    /* markers */
    var markers = {};
    L.forEach(function (l, i) {
      var xy = proj(l.lon, l.lat);
      var g = el("g", { class: "mk", tabindex: "0", role: "button", "aria-label": (l.label || l.district) + ", " + l.state }, gMark);
      g.style.setProperty("--d", (0.4 + i * 0.06) + "s");
      g.__xy = xy;
      var inner = el("g", { class: "mk-in" }, g);
      el("circle", { r: 13, class: "mk-pulse", fill: S[l.state].color }, inner);
      el("circle", { r: 9, fill: "#fff", stroke: S[l.state].color, "stroke-width": 3 }, inner);
      var t = el("text", { "text-anchor": "middle", dy: "3.4", fill: S[l.state].color }, inner);
      t.textContent = l.id;
      g.addEventListener("click", function (e) { e.stopPropagation(); selectLocation(l.id); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectLocation(l.id); } });
      g.addEventListener("mouseenter", function () {
        var r = stage.getBoundingClientRect(), b = g.getBoundingClientRect();
        tip.innerHTML = "<b>" + l.id + ". " + (l.label || l.district) + "</b><span>" + l.state + " · HQ " + l.hq + "</span>";
        tip.style.left = (b.left + b.width / 2 - r.left) + "px";
        tip.style.top = (b.top - r.top) + "px";
        tip.classList.add("on");
      });
      g.addEventListener("mouseleave", function () { tip.classList.remove("on"); });
      markers[l.id] = g;
    });

    function placeMarkers() {
      var s = Math.max(1.45 * cur.w / full.w, 0.4);
      Object.keys(markers).forEach(function (id) {
        var g = markers[id];
        g.setAttribute("transform", "translate(" + g.__xy[0].toFixed(1) + "," + g.__xy[1].toFixed(1) + ") scale(" + s.toFixed(3) + ")");
      });
    }

    var anim;
    function zoomTo(target) {
      cancelAnimationFrame(anim);
      var from = Object.assign({}, cur), t0 = performance.now(), D = 650;
      (function step(now) {
        var t = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - t, 3);
        ["x", "y", "w", "h"].forEach(function (k) { cur[k] = from[k] + (target[k] - from[k]) * e; });
        svg.setAttribute("viewBox", [cur.x, cur.y, cur.w, cur.h].map(function (v) { return v.toFixed(2); }).join(" "));
        placeMarkers();
        if (t < 1) anim = requestAnimationFrame(step);
      })(t0);
    }

    function stateBox(st) {
      var x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      (statePaths[st] || []).forEach(function (p) {
        var b = p.getBBox();
        x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y);
        x2 = Math.max(x2, b.x + b.width); y2 = Math.max(y2, b.y + b.height);
      });
      var w = x2 - x1, hh = y2 - y1, pad = Math.max(w, hh) * 0.25 + 10;
      w += pad * 2; hh += pad * 2;
      var ar = full.w / full.h;
      if (w / hh > ar) hh = w / ar; else w = hh * ar;
      return { x: (x1 + x2) / 2 - w / 2, y: (y1 + y2) / 2 - hh / 2, w: w, h: hh };
    }

    function highlight() {
      Object.keys(chips).forEach(function (st) { chips[st].classList.toggle("is-active", st === selected.state); });
      allChip.classList.toggle("is-active", !selected.state);
      root.classList.toggle("has-focus", !!selected.state);
      gMap.querySelectorAll("path").forEach(function (p) {
        p.classList.toggle("dim", !!selected.state && p.__f.s !== selected.state);
      });
      L.forEach(function (l) {
        var m = markers[l.id];
        m.classList.toggle("dim", !!selected.state && l.state !== selected.state);
        m.classList.toggle("active", l.id === selected.id);
      });
    }

    function selectState(st, keepId) {
      selected.state = st;
      if (!keepId) selected.id = null;
      highlight();
      zoomTo(st ? stateBox(st) : full);
      if (!keepId) renderPanel();
    }

    function selectLocation(id) {
      var l = L.filter(function (x) { return x.id === id; })[0];
      selected.id = id;
      if (selected.state !== l.state) selectState(l.state, true); else highlight();
      renderPanel();
    }

    function renderPanel() {
      var html;
      if (selected.id) {
        var l = L.filter(function (x) { return x.id === selected.id; })[0], c = S[l.state].color;
        html =
          '<button type="button" class="imap-back" data-state="' + l.state + '">&larr; ' + l.state + "</button>" +
          '<div class="imap-card" style="--c:' + c + '">' +
          '<span class="imap-num">' + l.id + "</span>" +
          "<h4>" + (l.label || l.district) + "</h4>" +
          '<p class="imap-sub">' + l.state + "</p>" +
          '<dl><div><dt>Headquarters</dt><dd>' + l.hq + "</dd></div>" +
          "<div><dt>Area</dt><dd>" + fmt(l.area) + " km²</dd></div>" +
          "<div><dt>Coordinates</dt><dd>" + l.lat.toFixed(2) + "°N, " + l.lon.toFixed(2) + "°E</dd></div></dl>" +
          '<p class="imap-info">' + l.info + "</p></div>";
      } else if (selected.state) {
        var st = S[selected.state], list = L.filter(function (x) { return x.state === selected.state; });
        html =
          '<div class="imap-card" style="--c:' + st.color + '">' +
          '<p class="imap-kicker">' + list.length + (list.length > 1 ? " locations" : " location") + "</p>" +
          "<h4>" + selected.state + "</h4>" +
          '<p class="imap-sub">Capital: ' + st.capital + " · " + st.region + "</p>" +
          '<p class="imap-info">' + st.note + "</p>" +
          '<ul class="imap-list">' + list.map(function (x) {
            return '<li><button type="button" data-id="' + x.id + '"><b style="--c:' + st.color + '">' + x.id + "</b>" + (x.label || x.district) + "<small>" + x.hq + "</small></button></li>";
          }).join("") + "</ul></div>";
      } else {
        html =
          '<div class="imap-card imap-overview">' +
          '<p class="imap-kicker">Pragya India · field coverage</p>' +
          "<h4>20 districts, 9 states</h4>" +
          '<div class="imap-stats"><div><b>7</b><span>Himalayan districts</span></div><div><b>4</b><span>North-East districts</span></div><div><b>≈97,900</b><span>km² combined area</span></div></div>' +
          '<p class="imap-info">Select a state above, or click a numbered marker, to see the district and what makes it distinct.</p>' +
          '<ul class="imap-states">' + Object.keys(S).map(function (k) {
            var n = L.filter(function (x) { return x.state === k; }).length;
            return '<li><button type="button" data-state="' + k + '"><i style="background:' + S[k].color + '"></i>' + k + "<small>" + n + "</small></button></li>";
          }).join("") + "</ul></div>";
      }
      panel.innerHTML = html;
      panel.querySelectorAll("[data-id]").forEach(function (b) { b.addEventListener("click", function () { selectLocation(+b.dataset.id); }); });
      panel.querySelectorAll("[data-state]").forEach(function (b) { b.addEventListener("click", function () { selectState(b.dataset.state); }); });
    }

    placeMarkers();
    renderPanel();
    root.classList.add("is-ready");
  }

  window.IndiaMap = { mount: mount };
})();
