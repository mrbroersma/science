// Renders a unit page from units.js (and the unit's materials.js, if it has one).
// Each units/unit-N/index.html sets data-unit="N" on <body>.
(function () {
  var n = +document.body.dataset.unit;
  var u = window.UNITS.filter(function (x) { return x.num === n; })[0];
  if (!u) return;
  var s = window.SUBJECTS[u.subject];
  var M = window.MATERIALS || {};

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

  var hasMaterials = Object.keys(M).length > 0;

  // Topic list: each card opens that topic's page (topic.html?t=N)
  var soon = document.getElementById("soon");
  if (soon && hasMaterials) soon.textContent = "Click a topic to see what it's about and get its notes, slideshow, and activity guide.";
  var tp = document.getElementById("topics");
  tp.className = "unit-list";
  var goals = window.TOPIC_TARGETS || {};
  u.topics.forEach(function (x, i) {
    var num = i + 1;
    var isEnd = /^Unit (Review|Assessment)$/.test(x);
    var li = document.createElement("li");
    var card = document.createElement(hasMaterials ? "a" : "span");
    if (hasMaterials) card.href = "topic.html?t=" + num; else card.className = "off";
    var label = document.createElement("span");
    label.className = "n";
    label.textContent = isEnd ? "★" : num;
    card.appendChild(label);
    var tx = document.createElement("span");
    tx.className = "t";
    var name = document.createElement("b");
    name.textContent = x;
    tx.appendChild(name);
    var goal = goals[num];
    if (goal && x !== "Unit Assessment") {
      var g = document.createElement("span");
      g.className = "small";
      g.textContent = goal + ".";
      tx.appendChild(g);
    }
    card.appendChild(tx);
    var go = document.createElement("span");
    go.className = "go";
    go.setAttribute("aria-hidden", "true");
    go.textContent = hasMaterials ? "→" : "";
    card.appendChild(go);
    li.appendChild(card);
    tp.appendChild(li);
  });
})();
