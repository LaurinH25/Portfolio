(function () {
  var UPDATED = "December 2026";
  var projects = window.PROJECTS || [];
  var groups = window.GROUPS || [];
  var current = "all";

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  // Stats
  var live = projects.reduce(function (n, p) {
    return n + (p.links || []).filter(function (l) { return /live|pages/i.test(l.text); }).length;
  }, 0);
  var repos = projects.filter(function (p) {
    return (p.links || []).some(function (l) { return /github\.com/.test(l.url); });
  }).length;
  var stats = [
    [projects.length, "projects"],
    [live, "live apps & sites"],
    [repos, "GitHub repositories"],
  ];
  var dl = document.getElementById("stats");
  stats.forEach(function (s) {
    var d = el("div");
    d.appendChild(el("dt", null, String(s[0])));
    d.appendChild(el("dd", null, s[1]));
    dl.appendChild(d);
  });
  document.getElementById("updated").textContent = UPDATED;

  // Filters
  var nav = document.getElementById("filters");
  groups.forEach(function (g) {
    var count = g.id === "all" ? projects.length : projects.filter(function (p) { return p.group === g.id; }).length;
    if (!count) return;
    var b = el("button", "chip", g.name + ' <span>' + count + "</span>");
    b.type = "button";
    b.dataset.group = g.id;
    b.setAttribute("aria-pressed", g.id === current);
    b.addEventListener("click", function () {
      current = g.id;
      nav.querySelectorAll(".chip").forEach(function (c) {
        c.setAttribute("aria-pressed", c.dataset.group === current);
      });
      render();
    });
    nav.appendChild(b);
  });

  // Cards
  function card(p) {
    var a = el("article", "card");
    a.id = p.id;
    a.appendChild(el("p", "label", p.label));
    a.appendChild(el("h3", null, p.title));
    a.appendChild(el("p", "question", p.question));
    if (p.metric) {
      var m = el("div", "metric");
      m.appendChild(el("strong", null, p.metric.value));
      m.appendChild(el("span", null, p.metric.text));
      a.appendChild(m);
    }
    a.appendChild(el("p", "summary", p.summary));

    if (p.findings && p.findings.length) {
      var det = el("details");
      det.appendChild(el("summary", null, "Key findings"));
      var ul = el("ul");
      p.findings.forEach(function (f) { ul.appendChild(el("li", null, f)); });
      det.appendChild(ul);
      a.appendChild(det);
    }

    var tags = el("ul", "tags");
    (p.tools || []).forEach(function (t) { tags.appendChild(el("li", null, t)); });
    a.appendChild(tags);

    if (p.links && p.links.length) {
      var links = el("p", "links");
      p.links.forEach(function (l) {
        var x = el("a", null, l.text + " ↗");
        x.href = l.url;
        x.target = "_blank";
        x.rel = "noopener";
        links.appendChild(x);
      });
      a.appendChild(links);
    }
    return a;
  }

  function render() {
    var grid = document.getElementById("grid");
    grid.innerHTML = "";
    projects
      .filter(function (p) { return current === "all" || p.group === current; })
      .forEach(function (p) { grid.appendChild(card(p)); });
  }
  render();
})();
