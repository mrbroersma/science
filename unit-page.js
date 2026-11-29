// Renders a unit page from units.js. Each units/unit-N/index.html sets data-unit="N" on <body>.
(function () {
  var n = +document.body.dataset.unit;
  var u = window.UNITS.filter(function (x) { return x.num === n; })[0];
  if (!u) return;
  var s = window.SUBJECTS[u.subject];
  document.documentElement.style.setProperty("--c", s.color);
  document.documentElement.style.setProperty("--cd", s.dark);
  document.title = "Unit " + n + ": " + u.title + " · 8th Grade Science";
  document.getElementById("eyebrow").textContent = "Unit " + n + " · " + s.name;
  document.getElementById("title").textContent = u.title;
  document.getElementById("weeks").textContent = u.weeks + " · Standards: " + u.standards.join(", ");
  var t = document.getElementById("targets");
  u.targets.forEach(function (x, i) {
    var li = document.createElement("li");
    li.textContent = x;
    if (i === u.targets.length - 1) li.className = "faith-target";
    t.appendChild(li);
  });
  var tp = document.getElementById("topics");
  u.topics.forEach(function (x, i) {
    var li = document.createElement("li");
    var isEnd = /^Unit (Review|Assessment)$/.test(x);
    var label = document.createElement("span");
    label.className = "n";
    label.textContent = isEnd ? "Wrap-up" : "Topic " + (i + 1);
    li.appendChild(label);
    li.appendChild(document.createTextNode(x));
    tp.appendChild(li);
  });
})();
