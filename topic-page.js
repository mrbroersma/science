// Renders a topic page: units/unit-N/topic.html?t=8
(function () {
  var n = +document.body.dataset.unit;
  var t = +(new URLSearchParams(location.search).get("t") || 0);
  var u = window.UNITS.filter(function (x) { return x.num === n; })[0];
  if (!u || !u.topics[t - 1]) { document.getElementById("title").textContent = "Topic not found"; return; }
  var s = window.SUBJECTS[u.subject];
  var M = (window.MATERIALS || {})[t] || {};
  var I = (window.TOPIC_INFO || {})[t] || {};
  var goal = (window.TOPIC_TARGETS || {})[t];
  var name = u.topics[t - 1];
  var isEnd = /^Unit (Review|Assessment)$/.test(name);

  document.documentElement.style.setProperty("--c", s.color);
  document.documentElement.style.setProperty("--cd", s.dark);
  document.title = (isEnd ? name : "Topic " + t + ": " + name) + " · Unit " + n + " · 8th Grade Science";
  document.getElementById("crumb-here").textContent = isEnd ? name : "Topic " + t;
  document.getElementById("eyebrow").textContent = "Unit " + n + " · " + (isEnd ? "Wrap-up" : "Topic " + t);
  document.getElementById("title").textContent = name;
  if (goal && name !== "Unit Assessment") document.getElementById("goal").textContent = "Goal: " + goal + ".";

  if (I.about) document.getElementById("about").textContent = I.about;
  else document.getElementById("about-panel").hidden = true;

  if (I.learn && I.learn.length) {
    var ul = document.getElementById("learn");
    I.learn.forEach(function (x) { var li = document.createElement("li"); li.textContent = x; ul.appendChild(li); });
    document.getElementById("learn-panel").hidden = false;
  }

  if (I.vocab && I.vocab.length) {
    var dl = document.getElementById("vocab");
    I.vocab.forEach(function (v) {
      var d = document.createElement("div");
      var dt = document.createElement("dt"); dt.textContent = v[0];
      var dd = document.createElement("dd"); dd.textContent = v[1];
      d.appendChild(dt); d.appendChild(dd); dl.appendChild(d);
    });
    document.getElementById("vocab-panel").hidden = false;
  }

  function url(id, type, copy) {
    return "https://docs.google.com/" + (type === "slides" ? "presentation" : "document") + "/d/" + id + (copy ? "/copy" : "/edit?usp=sharing");
  }
  function btn(cls, icon, label, href, sub) {
    var a = document.createElement("a");
    a.className = "mbtn " + cls; a.href = href; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<span class="ic" aria-hidden="true">' + icon + '</span><span class="lb"></span><span class="sub"></span>';
    a.querySelector(".lb").textContent = label;
    a.querySelector(".sub").textContent = sub;
    return a;
  }
  var mat = document.getElementById("materials");
  // Every material this topic has, keyed so a steps list can refer to it:
  // notes, slides, guide, assignment, or an extra's label.
  var items = [];
  if (M.notes) items.push({ key: "notes", el: btn("notes", "📝", "Notes", url(M.notes, "doc", true), "Class notes (make a copy)") });
  if (M.slides) items.push({ key: "slides", el: btn("slides", "📽", "Slideshow", url(M.slides, "slides", false), "Look back at the notes") });
  var guideScript = M.newScript ? window.NEW_SCRIPT_URL : window.SCRIPT_URL;
  if (M.guide && guideScript) items.push({ key: "guide", el: btn("guide", "🔬", "Activity Guide", guideScript + "?a=" + encodeURIComponent(M.guide) + (window.SCI_PREVIEW ? "&preview=1" : ""), window.SCI_PREVIEW ? "Open the master (preview)" : "Open my copy") });
  if (M.assignment) items.push({ key: "assignment", el: btn("assign", "✅", "Assignment", url(M.assignment, "doc", true), "Make a copy") });
  // Classroom assignments (unit tests): one button per class, e.g. { label: "8A", url: "https://classroom.google.com/..." }
  (M.classroom || []).forEach(function (x) { items.push({ key: "classroom-" + x.label, el: btn("classroom", "🏫", x.label + " — " + (M.classroomTitle || "Take the test"), x.url, "Opens in Google Classroom") }); });
  (M.extras || []).forEach(function (x) { items.push({ key: x.label, el: btn("extra", "📎", x.label, url(x.id, x.type, x.copy), x.copy ? "Make a copy" : "View") }); });

  if (M.steps && M.steps.length) {
    // Numbered "do these in order" list. Anything not in the steps is listed underneath.
    var used = {};
    var ol = document.createElement("ol");
    ol.className = "steps";
    M.steps.forEach(function (st) {
      var it = items.filter(function (x) { return x.key === st.item; })[0];
      if (!it) return;
      used[it.key] = true;
      var li = document.createElement("li");
      var txt = document.createElement("div"); txt.className = "step-do";
      var h = document.createElement("strong"); h.textContent = st.title || it.el.querySelector(".lb").textContent;
      var p = document.createElement("span"); p.textContent = st.do || "";
      txt.appendChild(h); txt.appendChild(p);
      li.appendChild(txt); li.appendChild(it.el);
      ol.appendChild(li);
    });
    mat.appendChild(ol);
    var rest = items.filter(function (x) { return !used[x.key]; });
    if (rest.length) {
      var more = document.createElement("p"); more.className = "steps-more"; more.textContent = "Also for this topic";
      var w2 = document.createElement("div"); w2.className = "mbtns";
      rest.forEach(function (x) { w2.appendChild(x.el); });
      mat.appendChild(more); mat.appendChild(w2);
    }
  } else if (items.length) {
    var wrap = document.createElement("div");
    wrap.className = "mbtns big";
    items.forEach(function (x) { wrap.appendChild(x.el); });
    mat.appendChild(wrap);
  } else {
    mat.innerHTML = '<p class="tlater">Materials will be posted here.</p>';
  }

  if (I.links && I.links.length) {
    var ll = document.getElementById("links");
    I.links.forEach(function (x) {
      var li = document.createElement("li");
      var a = document.createElement("a"); a.href = x.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = x.label;
      li.appendChild(a);
      if (x.note) { var sp = document.createElement("span"); sp.textContent = " · " + x.note; li.appendChild(sp); }
      ll.appendChild(li);
    });
    document.getElementById("links-panel").hidden = false;
  }

  if (I.verse) {
    var v = document.getElementById("verse");
    v.textContent = "✝ " + I.verse;
    v.hidden = false;
  }

  var nav = document.getElementById("nav");
  function navLink(num, dir) {
    var a = document.createElement("a");
    a.className = "nav-" + dir;
    a.href = "topic.html?t=" + num;
    var nm = u.topics[num - 1];
    a.innerHTML = '<span class="nav-dir"></span><span class="nav-name"></span>';
    a.querySelector(".nav-dir").textContent = dir === "prev" ? "← Previous" : "Next →";
    a.querySelector(".nav-name").textContent = nm;
    return a;
  }
  nav.appendChild(t > 1 ? navLink(t - 1, "prev") : document.createElement("span"));
  if (t < u.topics.length) nav.appendChild(navLink(t + 1, "next"));
})();
