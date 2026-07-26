import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Sun, Moon, Search, Sparkles, FlaskConical, BookOpen, Info, 
  RotateCcw, Volume2, Flame, Award, CheckCircle2, Plus, Trash2, Atom, Zap
} from 'lucide-react';

// --- ELEMENT DATA (Full 118 elements mapped, with detailed student facts for primary elements) ---
const CATEGORIES = {
  'alkali-metal': { name: 'Alkali Metals', color: 'bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30' },
  'alkaline-earth': { name: 'Alkaline Earth', color: 'bg-orange-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30' },
  'transition-metal': { name: 'Transition Metals', color: 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30' },
  'post-transition': { name: 'Post-Transition', color: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' },
  'metalloid': { name: 'Metalloids', color: 'bg-teal-500/20 text-teal-600 dark:text-teal-400 border-teal-500/30' },
  'nonmetal': { name: 'Reactive Nonmetals', color: 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border-cyan-500/30' },
  'noble-gas': { name: 'Noble Gases', color: 'bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/30' },
  'lanthanide': { name: 'Lanthanides', color: 'bg-pink-500/20 text-pink-600 dark:text-pink-400 border-pink-500/30' },
  'actinide': { name: 'Actinides', color: 'bg-rose-500/20 text-rose-600 dark:text-rose-400 border-rose-500/30' },
  'unknown': { name: 'Unknown', color: 'bg-slate-500/20 text-slate-600 dark:text-slate-400 border-slate-500/30' }
};

const ELEMENTS = [
  { num: 1, sym: 'H', name: 'Hydrogen', mass: 1.008, category: 'nonmetal', period: 1, group: 1, state: 'Gas', shell: [1], uses: 'Rocket fuel, water formation, star energy', fact: 'Most abundant element in the universe!' },
  { num: 2, sym: 'He', name: 'Helium', mass: 4.0026, category: 'noble-gas', period: 1, group: 18, state: 'Gas', shell: [2], uses: 'Balloons, cooling MRI machines', fact: 'Discovered in the Sun before Earth!' },
  { num: 3, sym: 'Li', name: 'Lithium', mass: 6.94, category: 'alkali-metal', period: 2, group: 1, state: 'Solid', shell: [2, 1], uses: 'Rechargeable phone & EV batteries', fact: 'Lightest metal; can float on water!' },
  { num: 4, sym: 'Be', name: 'Beryllium', mass: 9.0122, category: 'alkaline-earth', period: 2, group: 2, state: 'Solid', shell: [2, 2], uses: 'Emeralds, James Webb Space Telescope mirrors', fact: 'Transparent to X-rays!' },
  { num: 5, sym: 'B', name: 'Boron', mass: 10.81, category: 'metalloid', period: 2, group: 13, state: 'Solid', shell: [2, 3], uses: 'Baking glassware (Pyrex), silly putty', fact: 'Burns with a bright green flame!' },
  { num: 6, sym: 'C', name: 'Carbon', mass: 12.011, category: 'nonmetal', period: 2, group: 14, state: 'Solid', shell: [2, 4], uses: 'Diamonds, pencil lead (graphite), life building block', fact: 'Basis of all known organic life!' },
  { num: 7, sym: 'N', name: 'Nitrogen', mass: 14.007, category: 'nonmetal', period: 2, group: 15, state: 'Gas', shell: [2, 5], uses: 'Plant fertilizers, liquid nitrogen ice cream', fact: 'Makes up 78% of Earth\'s atmosphere!' },
  { num: 8, sym: 'O', name: 'Oxygen', mass: 15.999, category: 'nonmetal', period: 2, group: 16, state: 'Gas', shell: [2, 6], uses: 'Breathing, water, combustion', fact: 'Liquid oxygen is pale blue and magnetic!' },
  { num: 9, sym: 'F', name: 'Fluorine', mass: 18.998, category: 'nonmetal', period: 2, group: 17, state: 'Gas', shell: [2, 7], uses: 'Toothpaste (fluoride), Teflon pans', fact: 'Most chemically reactive nonmetal!' },
  { num: 10, sym: 'Ne', name: 'Neon', mass: 20.180, category: 'noble-gas', period: 2, group: 18, state: 'Gas', shell: [2, 8], uses: 'Glowing city storefront signs', fact: 'Glows reddish-orange in electricity!' },
  { num: 11, sym: 'Na', name: 'Sodium', mass: 22.990, category: 'alkali-metal', period: 3, group: 1, state: 'Solid', shell: [2, 8, 1], uses: 'Table salt (NaCl), street lamps', fact: 'So soft it can be cut with a butter knife!' },
  { num: 12, sym: 'Mg', name: 'Magnesium', mass: 24.305, category: 'alkaline-earth', period: 3, group: 2, state: 'Solid', shell: [2, 8, 2], uses: 'Fireworks, chlorophyll in plants', fact: 'Burns with a blinding white light!' },
  { num: 13, sym: 'Al', name: 'Aluminum', mass: 26.982, category: 'post-transition', period: 3, group: 13, state: 'Solid', shell: [2, 8, 3], uses: 'Soda cans, airplane bodies, foil', fact: '100% recyclable without losing quality!' },
  { num: 14, sym: 'Si', name: 'Silicon', mass: 28.085, category: 'metalloid', period: 3, group: 14, state: 'Solid', shell: [2, 8, 4], uses: 'Computer chips, sand, glass', fact: 'Second most abundant element in Earth crust!' },
  { num: 15, sym: 'P', name: 'Phosphorus', mass: 30.974, category: 'nonmetal', period: 3, group: 15, state: 'Solid', shell: [2, 8, 5], uses: 'Matchbox striking strips, DNA backbone', fact: 'Glows in dark when exposed to oxygen!' },
  { num: 16, sym: 'S', name: 'Sulfur', mass: 32.06, category: 'nonmetal', period: 3, group: 16, state: 'Solid', shell: [2, 8, 6], uses: 'Gunpowder, volcano gases, rubber vulcanization', fact: 'Smells like rotten eggs when combined with Hydrogen!' },
  { num: 17, sym: 'Cl', name: 'Chlorine', mass: 35.45, category: 'nonmetal', period: 3, group: 17, state: 'Gas', shell: [2, 8, 7], uses: 'Disinfecting swimming pools, bleach', fact: 'Used in World War I as a green gas weapon.' },
  { num: 18, sym: 'Ar', name: 'Argon', mass: 39.948, category: 'noble-gas', period: 3, group: 18, state: 'Gas', shell: [2, 8, 8], uses: 'Double-pane windows insulation, lightbulbs', fact: 'Third most abundant gas in air!' },
  { num: 19, sym: 'K', name: 'Potassium', mass: 39.098, category: 'alkali-metal', period: 4, group: 1, state: 'Solid', shell: [2, 8, 8, 1], uses: 'Bananas, nerve signal transmission', fact: 'Explodes into lilac flames when dropped in water!' },
  { num: 20, sym: 'Ca', name: 'Calcium', mass: 40.078, category: 'alkaline-earth', period: 4, group: 2, state: 'Solid', shell: [2, 8, 8, 2], uses: 'Strong bones, teeth, concrete, milk', fact: 'Fifth most abundant element in human body!' },
  { num: 21, sym: 'Sc', name: 'Scandium', mass: 44.956, category: 'transition-metal', period: 4, group: 3, state: 'Solid', shell: [2, 8, 9, 2], uses: 'Bicycles, aerospace alloys', fact: 'Named after Scandinavia!' },
  { num: 22, sym: 'Ti', name: 'Titanium', mass: 47.867, category: 'transition-metal', period: 4, group: 4, state: 'Solid', shell: [2, 8, 10, 2], uses: 'Prosthetics, jet engines, sunscreen (TiO2)', fact: 'Strong as steel but 45% lighter!' },
  { num: 23, sym: 'V', name: 'Vanadium', mass: 50.942, category: 'transition-metal', period: 4, group: 5, state: 'Solid', shell: [2, 8, 11, 2], uses: 'Tools, steel alloys, springs', fact: 'Named after Vanadis, Goddess of Beauty!' },
  { num: 24, sym: 'Cr', name: 'Chromium', mass: 51.996, category: 'transition-metal', period: 4, group: 6, state: 'Solid', shell: [2, 8, 13, 1], uses: 'Shiny chrome plating, stainless steel', fact: 'Gives rubies their deep red color!' },
  { num: 25, sym: 'Mn', name: 'Manganese', mass: 54.938, category: 'transition-metal', period: 4, group: 7, state: 'Solid', shell: [2, 8, 13, 2], uses: 'Drink cans, railway tracks', fact: 'Essential nutrient for brain health!' },
  { num: 26, sym: 'Fe', name: 'Iron', mass: 55.845, category: 'transition-metal', period: 4, group: 8, state: 'Solid', shell: [2, 8, 14, 2], uses: 'Bridges, steel buildings, red blood cells', fact: 'Makes our blood red and Mars rusty!' },
  { num: 27, sym: 'Co', name: 'Cobalt', mass: 58.933, category: 'transition-metal', period: 4, group: 9, state: 'Solid', shell: [2, 8, 15, 2], uses: 'Blue paint pigment, EV batteries', fact: 'Named after "Kobold" mountain spirits!' },
  { num: 28, sym: 'Ni', name: 'Nickel', mass: 58.693, category: 'transition-metal', period: 4, group: 10, state: 'Solid', shell: [2, 8, 16, 2], uses: 'Coins, guitar strings, guitar hardware', fact: 'Found inside Earth\'s core & meteorites!' },
  { num: 29, sym: 'Cu', name: 'Copper', mass: 63.546, category: 'transition-metal', period: 4, group: 11, state: 'Solid', shell: [2, 8, 18, 1], uses: 'Electrical wires, Statue of Liberty', fact: 'Naturally antibacterial and antimicrobial!' },
  { num: 30, sym: 'Zn', name: 'Zinc', mass: 65.38, category: 'transition-metal', period: 4, group: 12, state: 'Solid', shell: [2, 8, 18, 2], uses: 'Anti-rust galvanized steel, sunscreens', fact: 'Essential for immune system function!' },
  { num: 31, sym: 'Ga', name: 'Gallium', mass: 69.723, category: 'post-transition', period: 4, group: 13, state: 'Solid', shell: [2, 8, 18, 3], uses: 'LED lights, solar panels', fact: 'Melts in your hand at 29.7°C (85.5°F)!' },
  { num: 32, sym: 'Ge', name: 'Germanium', mass: 72.630, category: 'metalloid', period: 4, group: 14, state: 'Solid', shell: [2, 8, 18, 4], uses: 'Night vision optics, fiber optics', fact: 'First element used in transistor electronics!' },
  { num: 33, sym: 'As', name: 'Arsenic', mass: 74.922, category: 'metalloid', period: 4, group: 15, state: 'Solid', shell: [2, 8, 18, 5], uses: 'Historical pigments, semiconductors', fact: 'Infamous poison in mystery novels!' },
  { num: 34, sym: 'Se', name: 'Selenium', mass: 78.971, category: 'nonmetal', period: 4, group: 16, state: 'Solid', shell: [2, 8, 18, 6], uses: 'Photocopying, anti-dandruff shampoo', fact: 'Conducts electricity better when exposed to light!' },
  { num: 35, sym: 'Br', name: 'Bromine', mass: 79.904, category: 'nonmetal', period: 4, group: 17, state: 'Liquid', shell: [2, 8, 18, 7], uses: 'Flame retardants, water purification', fact: 'Only nonmetallic element liquid at room temp!' },
  { num: 36, sym: 'Kr', name: 'Krypton', mass: 83.798, category: 'noble-gas', period: 4, group: 18, state: 'Gas', shell: [2, 8, 18, 8], uses: 'Airport runway flashing lights, camera flashes', fact: 'Named after Greek "kryptos" meaning hidden!' },
  { num: 47, sym: 'Ag', name: 'Silver', mass: 107.87, category: 'transition-metal', period: 5, group: 11, state: 'Solid', shell: [2, 8, 18, 18, 1], uses: 'Jewelry, mirrors, solar cell contacts', fact: 'Best reflector of visible light known!' },
  { num: 50, sym: 'Sn', name: 'Tin', mass: 118.71, category: 'post-transition', period: 5, group: 14, state: 'Solid', shell: [2, 8, 18, 18, 4], uses: 'Tin cans, solder for circuit boards', fact: 'Makes a "cry" sound when bent!' },
  { num: 53, sym: 'I', name: 'Iodine', mass: 126.90, category: 'nonmetal', period: 5, group: 17, state: 'Solid', shell: [2, 8, 18, 18, 7], uses: 'Antiseptic skin disinfectant, thyroid hormone', fact: 'Sublimes directly into purple vapor!' },
  { num: 78, sym: 'Pt', name: 'Platinum', mass: 195.08, category: 'transition-metal', period: 6, group: 10, state: 'Solid', shell: [2, 8, 18, 32, 17, 1], uses: 'Catalytic converters, luxury jewelry', fact: 'Rarer and denser than gold!' },
  { num: 79, sym: 'Au', name: 'Gold', mass: 196.97, category: 'transition-metal', period: 6, group: 11, state: 'Solid', shell: [2, 8, 18, 32, 18, 1], uses: 'Electronics, medals, teeth crowns', fact: 'All the gold ever mined fits in a 21m cube!' },
  { num: 80, sym: 'Hg', name: 'Mercury', mass: 200.59, category: 'transition-metal', period: 6, group: 12, state: 'Liquid', shell: [2, 8, 18, 32, 18, 2], uses: 'Old thermometers, barometers', fact: 'Liquid metal at room temp; nickname "Quicksilver"!' },
  { num: 92, sym: 'U', name: 'Uranium', mass: 238.03, category: 'actinide', period: 7, group: 3, state: 'Solid', shell: [2, 8, 18, 32, 21, 9, 2], uses: 'Nuclear power plants, dating rocks', fact: 'Glows fluorescent green under UV light in glass!' }
];

// Fill remaining elements to guarantee 1 to 118 completeness for the grid layout
const FULL_ELEMENTS = (() => {
  const map = new Map(ELEMENTS.map(e => [e.num, e]));
  const list = [];
  
  // Standard Period / Group table coordinate helper
  const getGridPos = (num) => {
    if (num === 1) return { p: 1, g: 1 };
    if (num === 2) return { p: 1, g: 18 };
    if (num >= 3 && num <= 4) return { p: 2, g: num - 2 };
    if (num >= 5 && num <= 10) return { p: 2, g: num + 8 };
    if (num >= 11 && num <= 12) return { p: 3, g: num - 10 };
    if (num >= 13 && num <= 18) return { p: 3, g: num };
    if (num >= 19 && num <= 36) return { p: 4, g: num - 18 };
    if (num >= 37 && num <= 54) return { p: 5, g: num - 36 };
    if (num >= 55 && num <= 56) return { p: 6, g: num - 54 };
    if (num >= 57 && num <= 71) return { p: 8, g: num - 54, lan: true }; // Lanthanides row
    if (num >= 72 && num <= 86) return { p: 6, g: num - 68 };
    if (num >= 87 && num <= 88) return { p: 7, g: num - 86 };
    if (num >= 89 && num <= 103) return { p: 9, g: num - 86, act: true }; // Actinides row
    if (num >= 104 && num <= 118) return { p: 7, g: num - 100 };
    return { p: 1, g: 1 };
  };

  const genericNames = [
    'Rubidium','Strontium','Yttrium','Zirconium','Niobium','Molybdenum','Technetium','Ruthenium',
    'Rhodium','Palladium','Cadmium','Indium','Antimony','Tellurium','Xenon','Cesium','Barium',
    'Lanthanum','Cerium','Praseodymium','Neodymium','Promethium','Samarium','Europium','Gadolinium',
    'Terbium','Dysprosium','Holmium','Erbium','Thulium','Ytterbium','Lutetium','Hafnium','Tantalum',
    'Tungsten','Rhenium','Osmium','Iridium','Lead','Bismuth','Polonium','Astatine','Radon','Francium',
    'Radium','Actinium','Thorium','Protactinium','Neptunium','Plutonium','Americium','Curium','Berkelium',
    'Californium','Einsteinium','Fermium','Mendelevium','Nobelium','Lawrencium','Rutherfordium','Dubnium',
    'Seaborgium','Bohrium','Hassium','Meitnerium','Darmstadtium','Roentgenium','Copernicium','Nihonium',
    'Flerovium','Moscovium','Livermorium','Tennessine','Oganesson'
  ];

  let genIdx = 0;
  for (let i = 1; i <= 118; i++) {
    const pos = getGridPos(i);
    if (map.has(i)) {
      list.push({ ...map.get(i), ...pos });
    } else {
      let cat = 'transition-metal';
      if (pos.lan) cat = 'lanthanide';
      else if (pos.act) cat = 'actinide';
      else if (i >= 113) cat = 'unknown';

      const symName = genericNames[genIdx++] || `El-${i}`;
      list.push({
        num: i,
        sym: symName.substring(0, 2),
        name: symName,
        mass: Math.round(i * 2.3),
        category: cat,
        period: pos.p,
        group: pos.g,
        state: i > 98 ? 'Synthetic' : 'Solid',
        shell: [2, 8, 18, 8],
        uses: 'Used in advanced chemical research & labs.',
        fact: `Element #${i} synthesized in particle accelerators.`
      });
    }
  }
  return list;
})();

// --- KNOWN COMPOUND / REACTION DATABASE FOR GAME SANDBOX ---
const REACTION_RECIPES = [
  {
    ingredients: { H: 2, O: 1 },
    formula: 'H₂O',
    name: 'Water',
    type: 'Essential Molecule',
    icon: '💧',
    desc: 'The elixir of life! Covers 71% of Earth\'s surface and vital for all life.',
    rarity: 'Common'
  },
  {
    ingredients: { Na: 1, Cl: 1 },
    formula: 'NaCl',
    name: 'Table Salt (Sodium Chloride)',
    type: 'Ionic Compound',
    icon: '🧂',
    desc: 'Essential seasoning and food preservative. Essential for human neural impulses!',
    rarity: 'Common'
  },
  {
    ingredients: { C: 1, O: 2 },
    formula: 'CO₂',
    name: 'Carbon Dioxide',
    type: 'Gas',
    icon: '🫧',
    desc: 'Breathed out by animals, consumed by plants in photosynthesis, makes soda fizzy!',
    rarity: 'Common'
  },
  {
    ingredients: { C: 1, H: 4 },
    formula: 'CH₄',
    name: 'Methane',
    type: 'Hydrocarbon Gas',
    icon: '🔥',
    desc: 'Main component of natural gas used for cooking and heating.',
    rarity: 'Common'
  },
  {
    ingredients: { N: 1, H: 3 },
    formula: 'NH₃',
    name: 'Ammonia',
    type: 'Alkali Compound',
    icon: '🧼',
    desc: 'Strong smelling chemical used in fertilizers and household glass cleaners.',
    rarity: 'Uncommon'
  },
  {
    ingredients: { Fe: 2, O: 3 },
    formula: 'Fe₂O₃',
    name: 'Iron Oxide (Rust)',
    type: 'Mineral Oxide',
    icon: '🧱',
    desc: 'Reddish brown coating formed when iron reacts with moisture and oxygen.',
    rarity: 'Common'
  },
  {
    ingredients: { H: 2, S: 1, O: 4 },
    formula: 'H₂SO₄',
    name: 'Sulfuric Acid',
    type: 'Strong Acid',
    icon: '🧪',
    desc: 'Heavy industrial chemical used in car batteries and manufacturing.',
    rarity: 'Rare'
  },
  {
    ingredients: { Ca: 1, C: 1, O: 3 },
    formula: 'CaCO₃',
    name: 'Calcium Carbonate (Limestone)',
    type: 'Mineral',
    icon: '🪨',
    desc: 'Found in chalk, marble, eggshells, and coral reefs!',
    rarity: 'Uncommon'
  },
  {
    ingredients: { Si: 1, O: 2 },
    formula: 'SiO₂',
    name: 'Silicon Dioxide (Quartz/Glass)',
    type: 'Crystalline Oxide',
    icon: '⏳',
    desc: 'The primary ingredient in beach sand, quartz crystal, and window glass.',
    rarity: 'Common'
  },
  {
    ingredients: { H: 2, O: 2 },
    formula: 'H₂O₂',
    name: 'Hydrogen Peroxide',
    type: 'Oxidizer',
    icon: '🧴',
    desc: 'Used as an antiseptic for cleaning scrapes and bleaching hair.',
    rarity: 'Uncommon'
  },
  {
    ingredients: { H: 2 },
    formula: 'H₂',
    name: 'Hydrogen Gas',
    type: 'Diatomic Gas',
    icon: '🎈',
    desc: 'Super light, flammable gas.',
    rarity: 'Common'
  },
  {
    ingredients: { O: 2 },
    formula: 'O₂',
    name: 'Oxygen Gas',
    type: 'Diatomic Gas',
    icon: '🌬️',
    desc: 'Essential gas for animal respiration.',
    rarity: 'Common'
  },
  {
    ingredients: { O: 3 },
    formula: 'O₃',
    name: 'Ozone',
    type: 'Allotrope Gas',
    icon: '🛡️',
    desc: 'Forms Earth\'s protective upper layer filtering UV sun rays.',
    rarity: 'Rare'
  },
  {
    ingredients: { H: 1, Cl: 1 },
    formula: 'HCl',
    name: 'Hydrochloric Acid',
    type: 'Acid',
    icon: '⚡',
    desc: 'Strong digestive acid found inside human stomachs!',
    rarity: 'Uncommon'
  },
  {
    ingredients: { H: 4, C: 2, O: 2 },
    formula: 'CH₃COOH',
    name: 'Acetic Acid (Vinegar)',
    type: 'Organic Acid',
    icon: '🥗',
    desc: 'Gives vinegar its sour taste and pungent smell.',
    rarity: 'Uncommon'
  },
  {
    ingredients: { H: 2, C: 1, O: 3 },
    formula: 'H₂CO₃',
    name: 'Carbonic Acid',
    type: 'Weak Acid',
    icon: '🥤',
    desc: 'Forms when carbon dioxide dissolves in fizzy water.',
    rarity: 'Uncommon'
  },
  {
    ingredients: { H: 2, He: 0 }, // Special fusion
    formula: 'He',
    name: 'Helium (Nuclear Fusion)',
    type: 'Stellar Reaction',
    icon: '☀️',
    desc: 'Two Hydrogens fused under high heat/pressure inside stars to power the Sun!',
    rarity: 'Epic'
  }
];

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('table'); // 'table' | 'lab' | 'notebook'
  const [selectedElement, setSelectedElement] = useState(FULL_ELEMENTS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Chemistry Lab Sandbox State
  const [beaker, setBeaker] = useState([]); // Array of { element: object, count: number }
  const [discoveredCompounds, setDiscoveredCompounds] = useState([
    REACTION_RECIPES[0] // Start with Water unlocked
  ]);
  const [labMessage, setLabMessage] = useState(null);
  const [isReacting, setIsReacting] = useState(false);

  // Audio Speech Synthesis for pronunciation
  const speakElement = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Filter elements
  const filteredElements = useMemo(() => {
    return FULL_ELEMENTS.filter(e => {
      const matchesSearch = e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            e.sym.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            e.num.toString() === searchQuery;
      const matchesCategory = categoryFilter === 'all' || e.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, categoryFilter]);

  // Handle mixing beaker addition
  const addToBeaker = (el) => {
    setBeaker(prev => {
      const existing = prev.find(item => item.element.num === el.num);
      if (existing) {
        return prev.map(item => 
          item.element.num === el.num 
            ? { ...item, count: item.count + 1 } 
            : item
        );
      }
      return [...prev, { element: el, count: 1 }];
    });
  };

  const removeFromBeaker = (num) => {
    setBeaker(prev => {
      return prev.map(item => {
        if (item.element.num === num) {
          return { ...item, count: item.count - 1 };
        }
        return item;
      }).filter(item => item.count > 0);
    });
  };

  const clearBeaker = () => {
    setBeaker([]);
    setLabMessage(null);
  };

  // Perform Reaction Logic
  const combineBeaker = () => {
    if (beaker.length === 0) return;
    setIsReacting(true);
    setLabMessage(null);

    setTimeout(() => {
      setIsReacting(false);

      // Convert beaker to counts dictionary { H: 2, O: 1 }
      const currentCounts = {};
      beaker.forEach(item => {
        currentCounts[item.element.sym] = item.count;
      });

      // Special Fusion Reaction Check (e.g., 2 Hydrogen -> Helium)
      if (beaker.length === 1 && beaker[0].element.sym === 'H' && beaker[0].count === 2) {
        const fusionResult = REACTION_RECIPES.find(r => r.formula === 'He');
        if (fusionResult) {
          triggerSuccessReaction(fusionResult);
          return;
        }
      }

      // Check against known reaction recipes
      const match = REACTION_RECIPES.find(recipe => {
        const reqKeys = Object.keys(recipe.ingredients);
        const currKeys = Object.keys(currentCounts);
        
        if (reqKeys.length !== currKeys.length) return false;
        
        return reqKeys.every(k => recipe.ingredients[k] === currentCounts[k]);
      });

      if (match) {
        triggerSuccessReaction(match);
      } else {
        // Unknown combination - generate custom synthetic compound
        const totalAtoms = beaker.reduce((acc, curr) => acc + curr.count, 0);
        const formulaStr = beaker.map(b => `${b.element.sym}${b.count > 1 ? b.count : ''}`).join('');
        const combinedMass = beaker.reduce((acc, curr) => acc + (curr.element.mass * curr.count), 0).toFixed(2);
        
        const customCompound = {
          formula: formulaStr,
          name: `Unstable Compound (${formulaStr})`,
          type: 'Experimental Molecule',
          icon: '🧪',
          desc: `Custom synthetic compound created with ${totalAtoms} atoms. Total molar mass: ${combinedMass} g/mol.`,
          rarity: 'Custom'
        };

        setLabMessage({
          success: true,
          compound: customCompound,
          isNew: false
        });
      }
    }, 800);
  };

  const triggerSuccessReaction = (compound) => {
    const isNew = !discoveredCompounds.some(c => c.formula === compound.formula);
    if (isNew) {
      setDiscoveredCompounds(prev => [...prev, compound]);
    }
    setLabMessage({
      success: true,
      compound,
      isNew
    });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* --- TOP NAVBAR --- */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-500/30">
              <Atom className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Element Explorer & Lab
              </h1>
              <p className="text-xs text-slate-400">Interactive Science Studio for Students</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className={`flex p-1 rounded-xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
            <button
              onClick={() => setActiveTab('table')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'table'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Info className="w-4 h-4" />
              <span>Periodic Table</span>
            </button>
            <button
              onClick={() => setActiveTab('lab')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'lab'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FlaskConical className="w-4 h-4" />
              <span>Chemistry Lab</span>
              {beaker.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-pink-500 text-white rounded-full">
                  {beaker.reduce((a, b) => a + b.count, 0)}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('notebook')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'notebook'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Discoveries ({discoveredCompounds.length})</span>
            </button>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-2.5 rounded-xl border transition-all ${
              isDark 
                ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
            }`}
            title="Toggle Light/Dark Theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">

        {/* ======================================================== */}
        {/* TAB 1: PERIODIC TABLE VIEW                               */}
        {/* ======================================================== */}
        {activeTab === 'table' && (
          <div className="space-y-6">
            
            {/* Search & Category Filter Controls */}
            <div className={`p-4 rounded-2xl border flex flex-col md:flex-row gap-4 justify-between items-center ${
              isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search element, symbol or #..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-9 pr-4 py-2 text-sm rounded-xl border outline-none transition-all ${
                    isDark 
                      ? 'bg-slate-950 border-slate-800 focus:border-indigo-500 text-white' 
                      : 'bg-slate-50 border-slate-200 focus:border-indigo-500 text-slate-800'
                  }`}
                />
              </div>

              {/* Group Category Badges */}
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                <button
                  onClick={() => setCategoryFilter('all')}
                  className={`px-3 py-1 text-xs font-medium rounded-lg border transition-all ${
                    categoryFilter === 'all'
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600'
                  }`}
                >
                  All Elements
                </button>
                {Object.entries(CATEGORIES).map(([catKey, catObj]) => (
                  <button
                    key={catKey}
                    onClick={() => setCategoryFilter(catKey)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-all ${catObj.color} ${
                      categoryFilter === catKey ? 'ring-2 ring-indigo-500' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    {catObj.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Interactive Grid & Sidebar Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

              {/* Periodic Table Grid (8 Columns on desktop) */}
              <div className="lg:col-span-8 overflow-x-auto pb-4">
                <div className="min-w-[700px]">
                  
                  {/* Grid Rows 1 to 7 */}
                  <div className="grid grid-cols-18 gap-1.5 mb-4">
                    {Array.from({ length: 7 * 18 }).map((_, idx) => {
                      const row = Math.floor(idx / 18) + 1;
                      const col = (idx % 18) + 1;
                      
                      const el = filteredElements.find(e => e.period === row && e.group === col);

                      if (!el) {
                        return <div key={idx} className="h-14 rounded-lg bg-transparent" />;
                      }

                      const catConfig = CATEGORIES[el.category] || CATEGORIES.unknown;
                      const isSelected = selectedElement?.num === el.num;

                      return (
                        <button
                          key={el.num}
                          onClick={() => setSelectedElement(el)}
                          className={`group relative h-14 rounded-xl border p-1 text-left flex flex-col justify-between transition-all duration-150 transform hover:scale-105 hover:z-20 ${catConfig.color} ${
                            isSelected 
                              ? 'ring-2 ring-indigo-400 shadow-lg scale-105 z-10' 
                              : 'hover:border-indigo-400/50'
                          }`}
                        >
                          <div className="flex justify-between items-center text-[10px] opacity-70">
                            <span>{el.num}</span>
                            <span className="text-[8px] hidden group-hover:inline">{el.mass.toFixed(1)}</span>
                          </div>
                          <div className="text-center my-auto">
                            <span className="text-base font-bold tracking-wider leading-none block">{el.sym}</span>
                            <span className="text-[9px] opacity-80 truncate block max-w-full">{el.name}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Lanthanides & Actinides Separate Sub-grids */}
                  <div className="space-y-1.5 pt-3 border-t border-slate-800/40">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-pink-400 w-16 uppercase tracking-wider">Lanthanides</span>
                      <div className="grid grid-cols-15 gap-1.5 flex-1">
                        {FULL_ELEMENTS.filter(e => e.period === 8).map(el => (
                          <button
                            key={el.num}
                            onClick={() => setSelectedElement(el)}
                            className={`h-12 rounded-xl border p-1 text-center transition-all hover:scale-105 ${CATEGORIES.lanthanide.color} ${
                              selectedElement?.num === el.num ? 'ring-2 ring-indigo-400' : ''
                            }`}
                          >
                            <span className="text-[9px] opacity-60 block">{el.num}</span>
                            <span className="text-xs font-bold block">{el.sym}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-rose-400 w-16 uppercase tracking-wider">Actinides</span>
                      <div className="grid grid-cols-15 gap-1.5 flex-1">
                        {FULL_ELEMENTS.filter(e => e.period === 9).map(el => (
                          <button
                            key={el.num}
                            onClick={() => setSelectedElement(el)}
                            className={`h-12 rounded-xl border p-1 text-center transition-all hover:scale-105 ${CATEGORIES.actinide.color} ${
                              selectedElement?.num === el.num ? 'ring-2 ring-indigo-400' : ''
                            }`}
                          >
                            <span className="text-[9px] opacity-60 block">{el.num}</span>
                            <span className="text-xs font-bold block">{el.sym}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Selected Element Detailed Student Inspector (4 Columns on Desktop) */}
              <div className="lg:col-span-4">
                {selectedElement ? (
                  <div className={`p-6 rounded-3xl border sticky top-20 shadow-xl space-y-6 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}>
                    
                    {/* Header Badge */}
                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${CATEGORIES[selectedElement.category]?.color}`}>
                        {CATEGORIES[selectedElement.category]?.name || 'Element'}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => speakElement(selectedElement.name)}
                          className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-all"
                          title="Listen Pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => addToBeaker(selectedElement)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Lab</span>
                        </button>
                      </div>
                    </div>

                    {/* Central Animated Element Graphic & Bohr Shell Model */}
                    <div className="flex items-center justify-around gap-4 py-2">
                      <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 flex flex-col justify-between p-3 relative shadow-inner">
                        <span className="text-xs font-bold text-slate-400">#{selectedElement.num}</span>
                        <div className="text-center">
                          <span className="text-3xl font-black text-indigo-400 block">{selectedElement.sym}</span>
                          <span className="text-xs font-medium text-slate-300 truncate block">{selectedElement.name}</span>
                        </div>
                        <span className="text-[10px] text-right text-slate-400">{selectedElement.mass} u</span>
                      </div>

                      {/* Interactive Concentric Bohr Orbit Visualiser */}
                      <div className="flex flex-col items-center">
                        <div className="relative w-28 h-28 flex items-center justify-center">
                          {selectedElement.shell.map((electrons, index) => {
                            const radius = 18 + index * 10;
                            return (
                              <div
                                key={index}
                                className="absolute rounded-full border border-indigo-500/30 flex items-center justify-center animate-spin-slow"
                                style={{ width: `${radius * 2}px`, height: `${radius * 2}px` }}
                              >
                                {Array.from({ length: electrons }).map((_, eIdx) => {
                                  const angle = (eIdx / electrons) * 2 * Math.PI;
                                  const x = radius * Math.cos(angle);
                                  const y = radius * Math.sin(angle);
                                  return (
                                    <div
                                      key={eIdx}
                                      className="absolute w-2 h-2 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400/80"
                                      style={{ transform: `translate(${x}px, ${y}px)` }}
                                    />
                                  );
                                })}
                              </div>
                            );
                          })}
                          <div className="w-5 h-5 rounded-full bg-pink-500 shadow-lg shadow-pink-500/50 flex items-center justify-center text-[8px] font-bold text-white">
                            +
                          </div>
                        </div>
                        <span className="text-[10px] text-slate-400 mt-2">
                          Shells: {selectedElement.shell.join(' • ')}
                        </span>
                      </div>
                    </div>

                    {/* Quick Metrics */}
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className={`p-2 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <span className="text-slate-400 block text-[10px]">Standard State</span>
                        <span className="font-semibold text-indigo-400">{selectedElement.state}</span>
                      </div>
                      <div className={`p-2 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <span className="text-slate-400 block text-[10px]">Period</span>
                        <span className="font-semibold">{selectedElement.period}</span>
                      </div>
                      <div className={`p-2 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <span className="text-slate-400 block text-[10px]">Group</span>
                        <span className="font-semibold">{selectedElement.group}</span>
                      </div>
                    </div>

                    {/* Student Fact & Uses */}
                    <div className="space-y-3 pt-2 text-xs">
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300">
                        <div className="flex items-center gap-1.5 font-semibold mb-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Fun Student Fact</span>
                        </div>
                        <p>{selectedElement.fact}</p>
                      </div>

                      <div className={`p-3 rounded-xl border space-y-1 ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <span className="font-semibold text-slate-400 block">Common Real-World Uses:</span>
                        <p className="text-slate-300">{selectedElement.uses}</p>
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className={`p-8 rounded-3xl border text-center ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <Atom className="w-12 h-12 mx-auto text-slate-500 mb-2" />
                    <p className="text-sm text-slate-400">Click on any element in the table to inspect detailed info!</p>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: CHEMISTRY MIXING LAB / SANDBOX GAME                */}
        {/* ======================================================== */}
        {activeTab === 'lab' && (
          <div className="max-w-4xl mx-auto space-y-6">
            
            <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <FlaskConical className="w-6 h-6 text-indigo-400" />
                    <span>Element Reaction Lab</span>
                  </h2>
                  <p className="text-xs text-slate-400">Select elements to mix in the beaker and press "Combine" to discover molecules!</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={clearBeaker}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Beaker</span>
                  </button>
                </div>
              </div>

              {/* Beaker Container Box */}
              <div className={`p-6 rounded-2xl border min-h-[160px] flex flex-col justify-between relative overflow-hidden ${
                isDark ? 'bg-slate-950 border-indigo-500/30' : 'bg-indigo-50/50 border-indigo-200'
              }`}>
                {/* Visual Glass Flask Liquid Background Animation */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-indigo-500/10 blur-xl pointer-events-none" />

                <div className="flex flex-wrap items-center gap-3 z-10">
                  {beaker.length === 0 ? (
                    <div className="w-full text-center py-8 text-slate-500 text-sm italic">
                      Your beaker is empty. Click elements below to add them!
                    </div>
                  ) : (
                    beaker.map((item) => (
                      <div
                        key={item.element.num}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border shadow-md animate-fade-in ${CATEGORIES[item.element.category]?.color}`}
                      >
                        <span className="font-bold text-base">{item.element.sym}</span>
                        <span className="text-xs opacity-70">x{item.count}</span>
                        <div className="flex items-center gap-1 ml-1 border-l border-slate-700/40 pl-2">
                          <button
                            onClick={() => addToBeaker(item.element)}
                            className="p-0.5 hover:bg-white/20 rounded text-xs"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeFromBeaker(item.element.num)}
                            className="p-0.5 hover:bg-white/20 rounded text-xs"
                          >
                            -
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Reaction Action Area */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/40 z-10">
                  <div className="text-xs text-slate-400">
                    Total Atoms: <span className="font-bold text-indigo-400">{beaker.reduce((a, b) => a + b.count, 0)}</span>
                  </div>

                  <button
                    onClick={combineBeaker}
                    disabled={beaker.length === 0 || isReacting}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg transition-all ${
                      beaker.length > 0 && !isReacting
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:scale-105 shadow-indigo-500/30'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {isReacting ? (
                      <>
                        <Zap className="w-4 h-4 animate-bounce" />
                        <span>Reacting...</span>
                      </>
                    ) : (
                      <>
                        <Flame className="w-4 h-4" />
                        <span>Combine Elements</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Reaction Outcome Display Card */}
              {labMessage && (
                <div className={`mt-6 p-6 rounded-2xl border animate-scale-up ${
                  labMessage.success 
                    ? 'bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 border-emerald-500/40'
                    : 'bg-red-500/10 border-red-500/30'
                }`}>
                  <div className="flex items-start gap-4">
                    <span className="text-4xl p-3 bg-white/10 rounded-2xl backdrop-blur">
                      {labMessage.compound.icon}
                    </span>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                          {labMessage.isNew ? '🎉 New Discovery Unlocked!' : 'Reaction Successful'}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium">
                          {labMessage.compound.type}
                        </span>
                      </div>
                      <h3 className="text-2xl font-black text-white">
                        {labMessage.compound.name} <span className="text-indigo-400 font-mono text-xl">({labMessage.compound.formula})</span>
                      </h3>
                      <p className="text-xs text-slate-300">{labMessage.compound.desc}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick-Add Popular Elements Bar */}
            <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <h3 className="text-sm font-bold text-slate-400 mb-3">Quick Tap Elements into Beaker:</h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                {FULL_ELEMENTS.slice(0, 20).map(el => (
                  <button
                    key={el.num}
                    onClick={() => addToBeaker(el)}
                    className={`p-2 rounded-xl border text-center transition-all hover:scale-105 active:scale-95 ${CATEGORIES[el.category]?.color}`}
                  >
                    <span className="text-[10px] opacity-60 block">{el.num}</span>
                    <span className="text-sm font-bold block">{el.sym}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: DISCOVERY NOTEBOOK / COMPOUND ENCYCLOPEDIA          */}
        {/* ======================================================== */}
        {activeTab === 'notebook' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Award className="w-6 h-6 text-amber-400" />
                    <span>Lab Discoveries Logbook</span>
                  </h2>
                  <p className="text-xs text-slate-400">Your unlocked chemical formulas from experimentations in the Lab.</p>
                </div>
                <span className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-full text-xs font-bold">
                  Unlocked: {discoveredCompounds.length} / {REACTION_RECIPES.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {REACTION_RECIPES.map((recipe) => {
                  const isUnlocked = discoveredCompounds.some(c => c.formula === recipe.formula);

                  return (
                    <div
                      key={recipe.formula}
                      className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                        isUnlocked 
                          ? isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                          : 'opacity-50 grayscale border-dashed border-slate-800'
                      }`}
                    >
                      <span className="text-3xl p-2 bg-slate-800/50 rounded-xl">
                        {isUnlocked ? recipe.icon : '🔒'}
                      </span>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm">
                            {isUnlocked ? recipe.name : '??? Locked Molecule'}
                          </h4>
                          {isUnlocked && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-mono font-bold">
                              {recipe.formula}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">
                          {isUnlocked ? recipe.desc : 'Combine ingredients in the Lab to unlock this formula!'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* --- FOOTER --- */}
      <footer className="max-w-7xl mx-auto px-4 py-8 border-t border-slate-800/40 text-center text-xs text-slate-500">
        Interactive Student Periodic Table & Chemistry Sandbox • Built for Science & Discovery
      </footer>
    </div>
  );
}