// =========================================================
// TILED MAP EDITOR SETTINGS (FOR GITHUB PAGES HOSTING)
// =========================================================
// 1. Export your map from Tiled Map Editor as JSON (e.g. "my-map.json")
// 2. Upload "my-map.json" and your tileset PNG (e.g. "tileset.png") to your GitHub folder
// 3. Set jsonUrl and tilesetUrl below (leave blank "" to use the built-in 40x26 map)
const CUSTOM_TILED_MAP = {
  imageUrl: "my-map.png",
  jsonUrl: "",       // Example: "my-map.json"
  tilesetUrl: ""     // Example: "tileset.png"
};

// =========================================================
// iMATRIK VALLEY CONFIG — EDIT NPCs, ITEMS & QUESTIONS HERE
// =========================================================

const DEFAULT_SHEETS = {
  questionsUrl: "",
  npcsUrl: "",
  itemsUrl: ""
};

// 1. VILLAGE NPCs (Add or remove NPC objects freely!)
// Grid coordinates: x (1..22), y (1..7 is Village, y 8..13 is Monster Woods)
let VILLAGE_NPCS = [
  {
    id: "npc_pakmat",
    name: "Pak Mat",
    role: { en: "Numbers Farmer", bm: "Peladang Nombor" },
    topicId: "math_numbers",
    icon: "👨‍🌾",
    x: 4,
    y: 3,
    shirtColor: "#16a34a",
    hatColor: "#eab308",
    rewardCoins: 45,
    dialogue: {
      en: "Selamat pagi! Help me count my harvest sacks by solving 3 Number puzzles, and I'll pay you 45 Coins!",
      bm: "Selamat pagi! Bantu saya kira guni hasil tanaman dengan 3 soalan Nombor, dan saya bayar 45 Syiling!"
    }
  },
  {
    id: "npc_cikgu_siti",
    name: "Cikgu Siti",
    role: { en: "Fraction Baker", bm: "Pembuat Kek Pecahan" },
    topicId: "math_fractions",
    icon: "👩‍🍳",
    x: 11,
    y: 3,
    shirtColor: "#ec4899",
    hatColor: "#f8fafc",
    rewardCoins: 50,
    dialogue: {
      en: "My bakery orders are mixed up! Solve these Fraction & Decimal missions to earn 50 Coins.",
      bm: "Tempahan kedai kek saya bercampur! Selesaikan misi Pecahan & Perpuluhan ini untuk 50 Syiling."
    }
  },
  {
    id: "npc_dr_amir",
    name: "Dr. Amir",
    role: { en: "Forest Botanist", bm: "Ahli Botani Hutan" },
    topicId: "sci_life",
    icon: "🧑‍🔬",
    x: 24,
    y: 5,
    shirtColor: "#0284c7",
    hatColor: "#38bdf8",
    rewardCoins: 55,
    dialogue: {
      en: "Before venturing into the Monster Woods, prove your Science knowledge for 55 Coins!",
      bm: "Sebelum masuk ke Hutan Raksasa, buktikan ilmu Sains kamu untuk 55 Syiling!"
    }
  },
  {
    id: "npc_kak_lina",
    name: "Kak Lina",
    role: { en: "Pasar Merchant", bm: "Peniaga Pasar" },
    topicId: "math_money",
    icon: "🧕",
    x: 33,
    y: 5,
    shirtColor: "#9333ea",
    hatColor: "#f472b6",
    rewardCoins: 60,
    dialogue: {
      en: "Want coins for new outfits and swords? Help balance my RM ledger for 60 Coins!",
      bm: "Nak syiling untuk baju dan pedang baru? Bantu kira buku tunai RM saya untuk 60 Syiling!"
    }
  }
];

// 2. SHOP & WARDROBE ITEMS (Add or remove custom outfits, hats & weapons!)
// Slots: "hat", "outfit", "weapon", "pet"
let SHOP_ITEMS = [
  { id: "hat_none", name: "No Hat", slot: "hat", price: 0, color: "transparent", icon: "🚫", bonus: "Default" },
  { id: "hat_straw", name: "Farmer Straw Hat", slot: "hat", price: 30, color: "#eab308", icon: "👒", bonus: "+Style" },
  { id: "hat_knight", name: "Knight Helm", slot: "hat", price: 75, color: "#94a3b8", icon: "🪖", bonus: "+10 Max HP" },
  { id: "hat_crown", name: "Royal Songkok Crown", slot: "hat", price: 150, color: "#f59e0b", icon: "👑", bonus: "+20 Max HP" },

  { id: "outfit_default", name: "Villager Tunic", slot: "outfit", price: 0, color: "#2563eb", icon: "👕", bonus: "Default" },
  { id: "outfit_ranger", name: "Taman Negara Ranger", slot: "outfit", price: 45, color: "#15803d", icon: "🧥", bonus: "+Speed" },
  { id: "outfit_crimson", name: "Crimson Samurai", slot: "outfit", price: 90, color: "#dc2626", icon: "👘", bonus: "+5 Sword DMG" },
  { id: "outfit_galaxy", name: "Cosmic Armor", slot: "outfit", price: 160, color: "#7c3aed", icon: "🦺", bonus: "+10 Sword DMG" },

  { id: "weapon_wood", name: "Wooden Sword", slot: "weapon", price: 0, color: "#a16207", icon: "🗡️", bonus: "25 DMG" },
  { id: "weapon_iron", name: "Keris Perak", slot: "weapon", price: 60, color: "#e2e8f0", icon: "⚔️", bonus: "45 DMG" },
  { id: "weapon_flame", name: "Solar Blade", slot: "weapon", price: 130, color: "#f97316", icon: "🔥", bonus: "80 DMG" },

  { id: "pet_none", name: "No Companion", slot: "pet", price: 0, color: "transparent", icon: "🚫", bonus: "None" },
  { id: "pet_cat", name: "Oyen Village Cat", slot: "pet", price: 80, color: "#fb923c", icon: "🐈", bonus: "Follows You!" },
  { id: "pet_bot", name: "Mini Bio-Bot", slot: "pet", price: 140, color: "#38bdf8", icon: "🤖", bonus: "Follows You!" }
];

// 3. QUESTION BANK BY TOPIC (Add or remove questions anytime!)
let QUESTION_BANK = {
  math_numbers: {
    en: [
      { q: "Round 43,782 to the nearest thousand.", options: ["43,000", "44,000", "43,800", "40,000"], answer: "44,000", explanation: "The hundreds digit is 7 (5 or more), so 43,782 rounds up to 44,000." },
      { q: "What is 64,250 + 18,900?", options: ["82,150", "83,150", "83,050", "73,150"], answer: "83,150", explanation: "64,250 + 18,900 = 83,150." },
      { q: "Find the value of 3,420 × 6.", options: ["20,520", "18,520", "20,420", "21,520"], answer: "20,520", explanation: "3,420 × 6 = 20,520." }
    ],
    bm: [
      { q: "Bundarkan 43,782 kepada ribu yang terdekat.", options: ["43,000", "44,000", "43,800", "40,000"], answer: "44,000", explanation: "Digit ratus ialah 7 (5 atau lebih), jadi dibundarkan kepada 44,000." },
      { q: "Apakah hasil tambah 64,250 + 18,900?", options: ["82,150", "83,150", "83,050", "73,150"], answer: "83,150", explanation: "64,250 + 18,900 = 83,150." },
      { q: "Hitung nilai 3,420 × 6.", options: ["20,520", "18,520", "20,420", "21,520"], answer: "20,520", explanation: "3,420 × 6 = 20,520." }
    ]
  },
  math_fractions: {
    en: [
      { q: "Convert 2 3/5 to an improper fraction.", options: ["13/5", "11/5", "10/5", "8/5"], answer: "13/5", explanation: "(2 × 5) + 3 = 13, so 13/5." },
      { q: "Calculate 4.65 + 2.8.", options: ["7.45", "6.45", "4.93", "7.35"], answer: "7.45", explanation: "Align decimal points: 4.65 + 2.80 = 7.45." },
      { q: "Write 75% as a fraction in simplest form.", options: ["3/4", "7/5", "1/4", "75/10"], answer: "3/4", explanation: "75/100 divided by 25 equals 3/4." }
    ],
    bm: [
      { q: "Tukarkan 2 3/5 kepada pecahan tak wajar.", options: ["13/5", "11/5", "10/5", "8/5"], answer: "13/5", explanation: "(2 × 5) + 3 = 13, maka 13/5." },
      { q: "Hitung 4.65 + 2.8.", options: ["7.45", "6.45", "4.93", "7.35"], answer: "7.45", explanation: "Samakan titik perpuluhan: 4.65 + 2.80 = 7.45." },
      { q: "Tulis 75% sebagai pecahan termudah.", options: ["3/4", "7/5", "1/4", "75/10"], answer: "3/4", explanation: "75/100 dibahagi dengan 25 ialah 3/4." }
    ]
  },
  sci_life: {
    en: [
      { q: "Which organ pumps blood throughout the human body?", options: ["Heart", "Lungs", "Kidney", "Stomach"], answer: "Heart", explanation: "The heart pumps oxygen-rich blood to all parts of the body." },
      { q: "What gas do plants absorb during photosynthesis?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], answer: "Carbon dioxide", explanation: "Plants take in carbon dioxide and release oxygen during photosynthesis." },
      { q: "Which animal breathes using gills?", options: ["Tilapia fish", "Frog", "Whale", "Crocodile"], answer: "Tilapia fish", explanation: "Fish use gills to absorb dissolved oxygen in water." }
    ],
    bm: [
      { q: "Organ manakah yang mengepam darah ke seluruh badan?", options: ["Jantung", "Peparu", "Ginjal", "Perut"], answer: "Jantung", explanation: "Jantung mengepam darah ke seluruh bahagian badan manusia." },
      { q: "Gas apakah yang diserap tumbuhan semasa fotosintesis?", options: ["Karbon dioksida", "Oksigen", "Nitrogen", "Helium"], answer: "Karbon dioksida", explanation: "Tumbuhan menyerap karbon dioksida dan membebaskan oksigen." },
      { q: "Haiwan manakah bernafas menggunakan insang?", options: ["Ikan tilapia", "Katak", "Ikan paus", "Buaya"], answer: "Ikan tilapia", explanation: "Ikan menggunakan insang untuk bernafas di dalam air." }
    ]
  },
  math_money: {
    en: [
      { q: "Aisyah buys a book for RM 18.50 and pays with RM 50. What is her balance?", options: ["RM 31.50", "RM 32.50", "RM 21.50", "RM 31.00"], answer: "RM 31.50", explanation: "RM 50.00 - RM 18.50 = RM 31.50." },
      { q: "Convert 3:45 p.m. to the 24-hour system.", options: ["1545 hours", "0345 hours", "1345 hours", "1745 hours"], answer: "1545 hours", explanation: "Add 12 hours to afternoon times: 3 + 12 = 15 → 1545 hours." },
      { q: "4 tickets cost RM 48. How much does 1 ticket cost?", options: ["RM 12", "RM 14", "RM 16", "RM 10"], answer: "RM 12", explanation: "RM 48 ÷ 4 = RM 12." }
    ],
    bm: [
      { q: "Aisyah membeli buku berharga RM 18.50 dan membayar RM 50. Berapakah bakinya?", options: ["RM 31.50", "RM 32.50", "RM 21.50", "RM 31.00"], answer: "RM 31.50", explanation: "RM 50.00 - RM 18.50 = RM 31.50." },
      { q: "Tukarkan jam 3:45 petang kepada sistem 24 jam.", options: ["Jam 1545", "Jam 0345", "Jam 1345", "Jam 1745"], answer: "Jam 1545", explanation: "Tambah 12 jam untuk waktu petang: 3 + 12 = 15 → Jam 1545." },
      { q: "4 tiket berharga RM 48. Berapakah harga 1 tiket?", options: ["RM 12", "RM 14", "RM 16", "RM 10"], answer: "RM 12", explanation: "RM 48 ÷ 4 = RM 12." }
    ]
  }
};
