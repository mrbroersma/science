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
  tp.className = hasMaterials ? "topic-grid" : "topic-list";
  var goals = window.TOPIC_TARGETS || {};
  u.topics.forEach(function (x, i) {
    var num = i + 1;
    var isEnd = /^Unit (Review|Assessment)$/.test(x);
    var li = document.createElement("li");
    if (!hasMaterials) {
      li.innerHTML = '<span class="n"></span>';
      li.firstChild.textContent = isEnd ? "Wrap-up" : "Topic " + num;
      li.appendChild(document.createTextNode(x));
      tp.appendChild(li);
      return;
    }
    li.className = "tcard-li";
    var card = document.createElement("a");
    card.className = "tcard";
    card.href = "topic.html?t=" + num;
    var label = document.createElement("span");
    label.className = "n";
    label.textContent = isEnd ? "Wrap-up" : "Topic " + num;
    card.appendChild(label);
    var name = document.createElement("h3");
    name.className = "tname";
    name.textContent = x;
    card.appendChild(name);
    var goal = goals[num];
    if (goal && x !== "Unit Assessment") {
      var g = document.createElement("p");
      g.className = "tgoal";
      g.textContent = goal + ".";
      card.appendChild(g);
    }
    var go = document.createElement("span");
    go.className = "tgo";
    go.textContent = "Open topic →";
    card.appendChild(go);
    li.appendChild(card);
    tp.appendChild(li);
  });
})();
