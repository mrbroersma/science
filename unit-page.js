// Renders a unit page from units.js (and the unit's materials.js, if it has one).
// Each units/unit-N/index.html sets data-unit="N" on <body>.
(function () {
  var n = +document.body.dataset.unit;
  var u = window.UNITS.filter(function (x) { return x.num === n; })[0];
  if (!u) return;
  var s = window.SUBJECTS[u.subject];
  var M = window.MATERIALS || {};
  var C = window.CURRENT || {};
  var cur = C.unit === n ? C.topic : (C.unit > n ? Infinity : 0); // topics before this are done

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

  function url(id, type, copy) {
    var kind = type === "slides" ? "presentation" : "document";
    return "https://docs.google.com/" + kind + "/d/" + id + (copy ? "/copy" : "/edit?usp=sharing");
  }
  function btn(cls, icon, label, href, sub) {
    var a = document.createElement("a");
    a.className = "mbtn " + cls;
    a.href = href; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<span class="ic" aria-hidden="true">' + icon + '</span><span class="lb"></span>' + (sub ? '<span class="sub"></span>' : "");
    a.querySelector(".lb").textContent = label;
    if (sub) a.querySelector(".sub").textContent = sub;
    return a;
  }
  function buttons(m) {
    var wrap = document.createElement("div");
    wrap.className = "mbtns";
    if (m.notes) wrap.appendChild(btn("notes", "📝", "Notes", url(m.notes, "doc", true), "Class notes"));
    if (m.slides) wrap.appendChild(btn("slides", "📽", "Slideshow", url(m.slides, "slides", false), "Look back"));
    if (m.guide) {
      if (window.SCRIPT_URL) {
        wrap.appendChild(btn("guide", "🔬", "Activity Guide", window.SCRIPT_URL + "?a=" + encodeURIComponent(m.guide), "Open my copy"));
      } else {
        var soonBtn = btn("guide off", "🔬", "Activity Guide", "#", "Coming soon");
        soonBtn.removeAttribute("target");
        soonBtn.setAttribute("aria-disabled", "true");
        soonBtn.addEventListener("click", function (e) { e.preventDefault(); });
        wrap.appendChild(soonBtn);
      }
    }
    if (m.assignment) wrap.appendChild(btn("assign", "✅", "Assignment", url(m.assignment, "doc", true), "Make a copy"));
    (m.extras || []).forEach(function (x) {
      wrap.appendChild(btn("extra", "📎", x.label, url(x.id, x.type, x.copy), x.copy ? "Make a copy" : "View"));
    });
    return wrap;
  }

  var hasMaterials = Object.keys(M).length > 0;

  // Today box
  var today = document.getElementById("today");
  if (today && C.unit === n && u.topics[C.topic - 1]) {
    var m = M[C.topic] || {};
    today.hidden = false;
    today.querySelector(".today-label").textContent = "Today · Topic " + C.topic;
    today.querySelector(".today-title").textContent = u.topics[C.topic - 1];
    var target = (window.TOPIC_TARGETS || {})[C.topic];
    if (target) today.querySelector(".today-target").textContent = "I can " + target.charAt(0).toLowerCase() + target.slice(1) + ".";
    today.querySelector(".today-body").appendChild(buttons(m));
  }

  // Topic list
  var soon = document.getElementById("soon");
  if (soon && hasMaterials) soon.textContent = "Click a topic to see what it's about and get its notes, slideshow, and activity guide.";
  var tp = document.getElementById("topics");
  tp.className = hasMaterials ? "topic-grid" : "topic-list";
  var goals = window.TOPIC_TARGETS || {};
  u.topics.forEach(function (x, i) {
    var num = i + 1;
    var isEnd = /^Unit (Review|Assessment)$/.test(x);
    var state = num < cur ? "done" : (num === cur ? "now" : "next");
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
    if (state === "now") card.id = "current-topic";   // lets the homepage "Open today's lesson" link jump here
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
