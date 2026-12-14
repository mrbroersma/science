// Course data — source: "8th Grade Science Plan - 2026-2027" (Google Sheet)
// Shared by the homepage and unit pages.

// ACTIVITY GUIDES — the web app URL of the Science Assignments Apps Script
// (Deploy > Manage deployments > Web app URL). Each Activity Guide button opens SCRIPT_URL + "?a=" + key.
// Leave it '' until the script is deployed; the buttons then say "Coming soon".
window.SCRIPT_URL = 'https://script.google.com/a/macros/dmcsemail.org/s/AKfycbwYmyL8VY6sXjPxQB0F2OoJ39diAmjGoG86N9KsKs2f9-UTX6y47yffadK0y_T2y8p4/exec';

// The new assignment system ("All My Classes" script). A topic whose materials say newScript: true
// opens its guide here instead, using the new registry's key (like sci8-u2-t11). Moved one topic at a time.
window.NEW_SCRIPT_URL = 'https://script.google.com/a/macros/dmcsemail.org/s/AKfycbxYTRUeeUmyBpnyJaWnOhgzpFA6ApII1OsIJqfnsyvryiAoQ7Uf2vOV3nvtY-reKOGm/exec';

// TEACHER PREVIEW — open any page with ?preview on the end (science.dmcsemail.org/?preview) to turn it on or
// off for this Chromebook. While it's on, Activity Guide buttons open the master guide instead of making a copy
// (the script checks that it's the teacher), and every page shows a note saying preview is on.
(function () {
  var on = false;
  try {
    var q = new URLSearchParams(location.search);
    if (q.has("preview")) {
      if (localStorage.getItem("sciPreview") === "1") localStorage.removeItem("sciPreview");
      else localStorage.setItem("sciPreview", "1");
      q.delete("preview");   // so a reload doesn't flip it back
      history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
    }
    on = localStorage.getItem("sciPreview") === "1";
  } catch (e) {}
  window.SCI_PREVIEW = on;
  if (!on) return;
  document.addEventListener("DOMContentLoaded", function () {
    var main = document.querySelector("main") || document.body;
    var note = document.createElement("div");
    note.className = "panel";
    note.style.cssText = "background:#E3EDF8;border-left:5px solid #1565C0";
    var off = location.pathname + (location.search ? location.search + "&" : "?") + "preview";
    note.innerHTML = 'Preview mode is on for this Chromebook: Activity Guide buttons open the master guide instead of making a copy. <a href="' + off + '">Turn it off</a>';
    main.insertBefore(note, main.firstChild);
  });
})();

window.SUBJECTS = {
  inquiry:  { name: "Engineering & Inquiry", color: "#1565C0", dark: "#0D2B5E" },
  physical: { name: "Physical Science",      color: "#B71C1C", dark: "#8B0000" },
  life:     { name: "Life Science",          color: "#2D6A4F", dark: "#1B4332" },
  earth:    { name: "Earth Science",         color: "#BF5700", dark: "#8A3F00" }
};

window.UNITS = [
  {
    num: 1, slug: "unit-1", subject: "inquiry",
    title: "Scientific Inquiry & Science Literacy",
    weeks: "Weeks 1–3",
    standards: ["SEP 1–8"],
    targets: [
      "I can investigate God's creation through observation and inquiry.",
      "I can design and conduct scientific investigations.",
      "I can collect, organize, and analyze scientific data.",
      "I can communicate scientific explanations using evidence.",
      "I can evaluate scientific information with wisdom and discernment."
    ],
    topics: ["What is Science?", "Scientific Inquiry", "Scientific Method", "Variables & Controls",
      "Data Collection", "Data Analysis", "Scientific Communication", "Science Literacy",
      "Experimental Design Lab", "Unit Review", "Unit Assessment"]
  },
  {
    num: 2, slug: "unit-2", subject: "physical",
    title: "Matter, Atoms, and Molecules",
    weeks: "Weeks 4–9",
    standards: ["MS-PS1-1", "MS-PS1-4"],
    targets: [
      "I can describe the structure of atoms and identify their components.",
      "I can distinguish between elements, compounds, and mixtures.",
      "I can explain how atoms combine to form molecules and extended structures.",
      "I can use models to represent matter at the atomic level.",
      "I can recognize the order and complexity of God's creation at both visible and microscopic scales."
    ],
    topics: ["Properties of Matter", "Classification of Matter", "History of Atomic Theory",
      "Structure of the Atom", "Atomic Number & Mass", "Isotopes & Ions", "The Periodic Table",
      "Electron Energy Levels", "Chemical Bonding", "Ionic Compounds", "Covalent Compounds",
      "Molecular Models", "Conservation of Matter", "Unit Review", "Unit Assessment"]
  },
  {
    num: 3, slug: "unit-3", subject: "physical",
    title: "Chemical Reactions & Energy",
    weeks: "Weeks 10–15",
    standards: ["MS-PS1-2", "MS-PS1-3", "MS-PS1-5", "MS-PS1-6"],
    targets: [
      "I can identify evidence that a chemical reaction has occurred.",
      "I can explain how atoms are rearranged during chemical reactions.",
      "I can apply the law of conservation of mass to chemical reactions.",
      "I can explain how thermal energy affects particle motion and changes of state.",
      "I can recognize that God created an orderly universe governed by consistent physical laws."
    ],
    topics: ["Evidence of Chemical Change", "Physical vs. Chemical Changes", "Reactants & Products",
      "Conservation of Mass", "Balancing Reactions (Intro)", "Thermal Energy", "States of Matter",
      "Heating & Cooling Curves", "Endothermic & Exothermic Reactions", "Unit Review", "Unit Assessment"]
  },
  {
    num: 4, slug: "unit-4", subject: "life",
    title: "Genetics & Heredity",
    weeks: "Weeks 16–23",
    standards: ["MS-LS1-5", "MS-LS3-1", "MS-LS3-2"],
    targets: [
      "I can explain how genetic information is stored and passed from parents to offspring.",
      "I can predict patterns of inheritance using genetic models.",
      "I can compare sexual and asexual reproduction.",
      "I can explain how mutations can affect traits and organisms.",
      "I can appreciate the diversity and uniqueness found within God's creation."
    ],
    topics: ["DNA & Genes", "Chromosomes", "Traits & Inheritance", "Dominant & Recessive Traits",
      "Punnett Squares", "Genotype & Phenotype", "Sexual Reproduction", "Asexual Reproduction",
      "Mutations", "Genetic Probability Lab", "Unit Review", "Unit Assessment"]
  },
  {
    num: 5, slug: "unit-5", subject: "life",
    title: "Evolution & Natural Selection",
    weeks: "Weeks 24–30",
    standards: ["MS-LS4-1", "MS-LS4-2", "MS-LS4-3", "MS-LS4-4", "MS-LS4-5", "MS-LS4-6"],
    targets: [
      "I can analyze evidence that supports relationships among organisms.",
      "I can explain how genetic variation contributes to survival and reproduction.",
      "I can describe how natural selection affects populations over time.",
      "I can use evidence to explain changes in species throughout Earth's history.",
      "I can respectfully examine scientific evidence while recognizing that Christians may hold different views regarding origins."
    ],
    topics: ["Evidence for Evolution", "Fossil Record", "Comparative Anatomy", "Genetic Evidence",
      "Variation Within Populations", "Natural Selection", "Adaptations", "Speciation",
      "Human Perspectives on Origins", "Unit Review", "Unit Assessment"]
  },
  {
    num: 6, slug: "unit-6", subject: "earth",
    title: "Weather & Climate",
    weeks: "Weeks 31–33",
    standards: ["MS-ESS2-4", "MS-ESS2-5", "MS-ESS2-6"],
    targets: [
      "I can explain how water moves through Earth's systems.",
      "I can analyze weather data to identify patterns and make predictions.",
      "I can explain how interactions between air masses influence weather conditions.",
      "I can describe how atmospheric and oceanic circulation affect climate.",
      "I can recognize God's provision and power through the systems that sustain life on Earth."
    ],
    topics: ["Earth's Water Systems", "Water Cycle", "Atmosphere Basics", "Air Masses & Fronts",
      "Weather Variables", "Weather Forecasting", "Ocean Currents", "Climate vs. Weather",
      "Global Climate Patterns", "Unit Review", "Unit Assessment"]
  },
  {
    num: 7, slug: "unit-7", subject: "inquiry",
    title: "Human Impact, Climate Change & Engineering",
    weeks: "Weeks 34–36",
    standards: ["MS-ESS3-3", "MS-ESS3-4", "MS-ESS3-5", "MS-ETS1-1", "MS-ETS1-2", "MS-ETS1-3", "MS-ETS1-4"],
    targets: [
      "I can analyze how human activities impact Earth's systems.",
      "I can evaluate evidence related to global climate change.",
      "I can explain factors that contribute to changes in global temperatures.",
      "I can apply the engineering design process to solve real-world problems.",
      "I can practice responsible stewardship of God's creation through informed decision-making and problem-solving."
    ],
    topics: ["Human Impact on Earth Systems", "Natural Resources", "Pollution", "Climate Change Evidence",
      "Causes of Climate Change", "Mitigation & Adaptation", "Engineering Design Process",
      "Defining Problems", "Building & Testing Solutions", "Stewardship of Creation",
      "Unit Review", "Unit Assessment"]
  }
];
