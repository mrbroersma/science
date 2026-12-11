// Unit 3 materials — files from the "Unit 3: Chemical Reactions and Energy" folder in Drive.
// Each topic number has its own entry. Add or swap a link by pasting the file ID from its Drive URL
// (the long code between /d/ and /edit).
//
//   slides:     Google Slides ID — opens the deck (students can view, you present)
//   notes:      Google Doc ID   — "Notes" button makes the student their own copy
//   assignment: Google Doc ID   — "Assignment" button makes the student their own copy
//   guide:      activity guide key from the Science Assignment Registry (u2t8). The button opens the
//               student's own copy through the Science Assignments script.
//   extras:     more files for that topic: { label, id, type: "doc" | "slides", copy: true/false }
//   steps:      optional. Shows the materials as numbered steps, in this order:
//               { item: "notes" | "slides" | "guide" | "assignment" | an extra's label, title, do }
// A topic's materials show on its page as soon as they are listed here.

// No practice-sheet "assignment" links in Unit 3: activity guides (guide: "u3tN") replace them as they are made.
window.MATERIALS = {
  1: {
    slides: "12QkNquDvY-Hi76KFrfCnUSCZAFSLH37ucA4O9_EppnE",
    notes: "1fOyEqohKc7W15FkG0G1qP5DglkZ97GRW4i1FxC-oChA"
  },
  2: {
    slides: "1V-rozhns7RRc_GZzLHOXN8ShnKf_yVl4PFwI4vuYs60",
    notes: "1AIfb127xkZP0IyxSQk7QuYPniu5t6Gsn40cCQ6L7D8w"
  },
  3: {
    slides: "1NKPP-1ne4z-BRFckKFx7bCsLQmpngmYrJEnKz0GitWg",
    notes: "1C3-fWe3HWKU6bOb6OkArTiGqlK9rEGtnvKo4I_rp1Cs"
  },
  4: {
    slides: "1goCnfQBGVr4Dnp1IaZeQTDgEmltcA4AtfB_w_SVypwE",
    notes: "1Ht-UrWwa4wW-obD6PvCi25cC_R2FESRjE_Lyqn23bq0"
  },
  5: {
    slides: "1DDLpI-vPO4CY27qcqCpbHac0Z1eU9ko0U6s-OTEfZSQ",
    notes: "1yqp-NNfIZnfVbVxQAlre1_ipFAYP6TL8SKfUoS6EDX8"
  },
  6: {
    slides: "1eQQMxTI783aY9pLuyUT1Cf2g6KTC0ADkwAe39TdqbOI",
    notes: "1ce2SvsAZUwk3EuCWqZOcs3AVe6vQKxOr7KebyWFjf7g"
  },
  7: {
    slides: "1Rkf_Pu4uAcDfTH14ZEE_mpEATjSiGtj_IQ3Xvp2KCx0",
    notes: "1x-1gOY84eGwqJdov41FM9sKB59KoPespeW-4WTfmR3A"
  },
  8: {
    slides: "1CjR4xPhuCVbDzvuw8k5eYg8rTNo2U6VIhNv1ti3mYmE",
    notes: "1Xhzb9210ltRvBaRU0KKvSD_6FRAJle3OOOn4bihSvXQ"
  },
  9: {
    slides: "1zNXqjjonxmuiPpwL5-V3mv9UtmClX0ypdvb1xx4kwo4",
    notes: "1SsWm5cCXiaTTdZ7x8UuX11YvyQ9-glZzPx2s82Xlo2M"
  }
};

// Daily learning targets (from the Unit 3 tab of the 8th Grade Science Plan sheet).
window.TOPIC_TARGETS = {
  1: "Identify signs of chemical reactions",
  2: "Compare physical and chemical changes",
  3: "Describe what happens during reactions",
  4: "Explain that matter is conserved",
  5: "Model conservation of atoms",
  6: "Explain how energy affects particles",
  7: "Relate particle motion to state changes",
  8: "Interpret temperature and energy changes",
  9: "Compare energy transfer in reactions",
  10: "Review all targets",
  11: "Demonstrate understanding"
};

// Topic pages (topic.html?t=N): what each topic is about, what students learn, key words, and outside links.
// vocab: [term, definition] pairs from the notes page's Vocabulary Review.
// Summaries follow the Unit 3 notes pages.
window.TOPIC_INFO = {
  1: {
    about: "How can you tell that a new substance has formed? This topic is about the evidence that a chemical reaction has happened.",
    learn: ["A chemical reaction happens when substances rearrange their atoms to form one or more new substances with different properties.",
      "Just mixing, stirring, or changing shape or size is not evidence of a reaction by itself.",
      "Five key signs: a color change, gas production (bubbles), a precipitate forming, a temperature change, and light or sound.",
      "Examples: baking soda and vinegar fizz (CO₂ gas), steel wool burns with light and heat, and an iron nail rusts from silver to orange-brown."],
    vocab: [["Chemical reaction", "A process where substances rearrange atoms into new substances"],
            ["Evidence", "Observable proof that a chemical change has occurred"],
            ["Precipitate", "A solid that forms from a reaction between two liquid solutions"],
            ["Reactant", "A substance present at the start of a reaction"],
            ["Product", "A new substance formed as a result of a reaction"]],
    verse: "Romans 1:20: God's invisible qualities have been clearly seen, being understood from what has been made."
  },
  2: {
    about: "Some changes only change how a substance looks, and others make something new. This topic is about telling physical and chemical changes apart.",
    learn: ["A physical change changes the form or appearance of a substance, but no new substance forms. Melting ice, cutting paper, and dissolving sugar in water are physical changes.",
      "Most physical changes can be reversed.",
      "A chemical change forms a new substance with different properties because the atoms rearrange. Burning wood, rusting iron, and cooking an egg are chemical changes.",
      "Chemical changes are usually hard or impossible to reverse."],
    vocab: [["Physical change", "A change in form or appearance with no new substance formed"],
            ["Chemical change", "A change where atoms rearrange to form a new substance"],
            ["Reversible", "Able to be undone or returned to the original state"],
            ["Irreversible", "Not able to be undone or returned to the original state"],
            ["Chemical property", "Describes how a substance can change into something new"]],
    verse: "2 Corinthians 5:17: If anyone is in Christ, he is a new creation."
  },
  3: {
    about: "Every chemical reaction has a before and an after. This topic is about reactants, products, and how to read a chemical equation.",
    learn: ["Reactants are the substances you start with. Products are the substances you end with.",
      "In a chemical equation, the reactants go on the left side of the arrow and the products go on the right.",
      "The arrow (→) means \"yields\" or \"produces,\" and the + sign means \"and\" (added together).",
      "A subscript is the small number that shows how many atoms are in a molecule (H₂O has 2 H atoms).",
      "A coefficient is the big number in front of a formula that shows how many molecules there are (2H₂O is two water molecules)."],
    vocab: [["Reactant", "A substance present before a reaction"],
            ["Product", "A substance present after a reaction"],
            ["Chemical equation", "A short-hand way to describe a reaction using symbols"],
            ["Subscript", "Shows how many atoms are in a molecule"],
            ["Coefficient", "Shows how many molecules are involved"]],
    verse: "Galatians 6:7: Whatever a man sows, that he will also reap."
  },
  4: {
    about: "Matter does not disappear during a reaction. This topic is about the law of conservation of mass.",
    learn: ["In a chemical reaction, the total mass of the reactants always equals the total mass of the products.",
      "Atoms are rearranged, never lost or created.",
      "If mass seems to go down, a gas probably escaped from an open container. In a sealed container the mass stays exactly the same.",
      "Example: 12 g of hydrogen + 96 g of oxygen makes 108 g of water."],
    vocab: [["Conservation of mass", "The law stating mass of reactants equals mass of products"],
            ["Sealed container", "A container that does not allow matter to enter or leave"],
            ["Open container", "A container that allows gases to escape"],
            ["Mass", "The total amount of matter in an object"]],
    verse: "Colossians 1:17: He is before all things, and in him all things hold together."
  },
  5: {
    about: "Since atoms can't be created or destroyed, a chemical equation has to show the same atoms on both sides. This topic is about balancing simple equations.",
    learn: ["The number of each type of atom must be the same on both sides of the equation.",
      "H₂ + O₂ → H₂O is unbalanced: 2 O atoms on the left but only 1 on the right.",
      "Balance by changing only the coefficients, never the subscripts. Changing a subscript makes a different molecule.",
      "Count atoms with coefficient × subscript: 3H₂O has 3 × 2 = 6 H atoms and 3 × 1 = 3 O atoms.",
      "2H₂ + O₂ → 2H₂O is balanced: 4 H and 2 O on each side."],
    vocab: [["Balanced equation", "An equation where atom counts match on both sides"],
            ["Coefficient", "The number in front of a formula"],
            ["Subscript", "The small number showing atoms within one molecule"],
            ["Unbalanced equation", "An equation that breaks the law of conservation of mass"]],
    verse: "1 Corinthians 14:33: God is not a God of disorder but of peace."
  },
  6: {
    about: "The particles in everything are always moving. This topic is about thermal energy and the difference between heat, temperature, and thermal energy.",
    learn: ["Thermal energy is the total kinetic energy of all the particles in a substance.",
      "More thermal energy means particles move faster; less thermal energy means they move slower.",
      "Temperature measures the average kinetic energy of the particles. Heat is the transfer of thermal energy.",
      "Heat always flows from a warmer object to a cooler one until both reach the same temperature (thermal equilibrium).",
      "Example: hot coffee warms a cold mug, and your hand warms a cold metal railing."],
    vocab: [["Thermal energy", "The total kinetic energy of all particles"],
            ["Temperature", "A measure of average kinetic energy"],
            ["Heat", "The transfer of thermal energy"],
            ["Thermal equilibrium", "When two objects reach the same temperature"]],
    verse: "Psalm 104:10,14: He makes springs pour water into the ravines; He makes grass grow for the cattle."
  },
  7: {
    about: "Solids, liquids, and gases are made of the same kinds of particles moving in different ways. This topic is about how energy changes the state of matter.",
    learn: ["Adding thermal energy makes particles move faster; removing it makes them move slower.",
      "Solid particles are packed tightly and vibrate in place. Liquid particles are close but slide past each other. Gas particles are far apart and move fast in all directions.",
      "Adding energy causes melting (solid → liquid), vaporization (liquid → gas), and sublimation (solid → gas).",
      "Removing energy causes freezing (liquid → solid), condensation (gas → liquid), and deposition (gas → solid).",
      "Sublimation and deposition skip the liquid state entirely."],
    vocab: [["Sublimation", "The direct change from a solid to a gas"],
            ["Deposition", "The direct change from a gas to a solid"],
            ["Thermal energy", "The total kinetic energy of all particles in a substance"],
            ["Condensation", "The change from a gas to a liquid"],
            ["Vaporization", "The change from a liquid to a gas"]],
    verse: "Ecclesiastes 3:11: He has made everything beautiful in its time."
  },
  8: {
    about: "A graph can show what happens as a substance warms up or cools down. This topic is about reading heating and cooling curves.",
    learn: ["A heating curve graphs temperature (y-axis) against time (x-axis) as energy is added.",
      "Sloped sections show the temperature rising because the added energy makes particles move faster.",
      "Flat sections (plateaus) show a phase change. The energy breaks the attractions between particles instead of speeding them up, so the temperature stays the same.",
      "A heating curve has five segments: solid warms, melting, liquid warms, boiling, gas warms.",
      "A cooling curve is the heating curve in reverse: condensing and freezing are the plateaus. A substance's melting point equals its freezing point."],
    vocab: [["Heating curve", "A graph of temperature vs. time as a substance gains energy"],
            ["Cooling curve", "A graph of temperature vs. time as a substance loses energy"],
            ["Plateau", "A flat section of a heating/cooling curve graph"],
            ["Melting point", "The temperature at which a solid becomes a liquid"],
            ["Sloped section", "A part of the graph where energy goes into particle speed instead of bond-breaking, so temperature rises"]],
    verse: "Galatians 6:9: Let us not grow weary while doing good, for in due season we shall reap."
  },
  9: {
    about: "Every chemical reaction either gives off energy or takes it in. This topic is about exothermic and endothermic reactions.",
    learn: ["\"Exo\" means exit: an exothermic reaction releases energy into the surroundings, so the surroundings get warmer. Examples: burning wood, a hand warmer.",
      "\"Endo\" means enter: an endothermic reaction absorbs energy from the surroundings, so the surroundings get colder. Examples: a cold pack, baking soda and vinegar, photosynthesis.",
      "In an exothermic reaction the products have less energy than the reactants; in an endothermic reaction they have more.",
      "On an energy diagram, the reactants line is higher for exothermic reactions and the products line is higher for endothermic reactions.",
      "Energy is never created or destroyed in a reaction, only transferred or transformed."],
    vocab: [["Exothermic", "A reaction that releases energy into the surroundings"],
            ["Endothermic", "A reaction that absorbs energy from the surroundings"],
            ["Reactants", "The substances you start with in a reaction"],
            ["Products", "The substances formed at the end of a reaction"],
            ["Energy diagram", "A visual showing the energy of reactants vs. products"]],
    verse: "Colossians 1:16–17: In him all things were created, and in him all things hold together."
  },
  10: { about: "A review of everything in Unit 3 to get ready for the unit assessment." },
  11: { about: "The Unit 3 assessment." }
};
