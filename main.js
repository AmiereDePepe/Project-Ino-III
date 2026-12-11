// =========================================================
// iMATRIK VALLEY — TILED MAP EDITOR + SCROLLING CAMERA ENGINE
// =========================================================

const DEFAULT_TILED_MAP = {"compressionlevel": -1, "height": 26, "width": 40, "infinite": false, "orientation": "orthogonal", "renderorder": "right-down", "tiledversion": "1.11.0", "tileheight": 32, "tilewidth": 32, "type": "map", "version": "1.10", "layers": [{"id": 1, "name": "Ground", "type": "tilelayer", "visible": true, "opacity": 1, "width": 40, "height": 26, "x": 0, "y": 0, "data": [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 7, 7, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 7, 7, 1, 2, 1, 5, 5, 2, 1, 2, 1, 2, 1, 2, 1, 5, 5, 2, 1, 2, 1, 2, 1, 2, 1, 5, 5, 2, 1, 2, 1, 2, 1, 2, 5, 5, 1, 2, 1, 2, 7, 7, 2, 1, 2, 5, 5, 1, 2, 1, 2, 1, 2, 1, 2, 5, 5, 1, 2, 1, 2, 1, 2, 1, 2, 5, 5, 1, 2, 1, 2, 1, 2, 1, 5, 5, 2, 1, 2, 1, 7, 7, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 7, 7, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 7, 7, 1, 2, 9, 9, 9, 9, 1, 2, 3, 3, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 3, 3, 1, 2, 1, 2, 1, 2, 1, 2, 7, 7, 2, 1, 9, 9, 9, 9, 2, 1, 3, 3, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 3, 3, 2, 1, 2, 1, 2, 1, 2, 1, 7, 7, 1, 2, 9, 9, 9, 9, 1, 2, 3, 3, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 3, 3, 1, 2, 1, 2, 1, 2, 1, 2, 7, 7, 2, 1, 2, 1, 2, 1, 2, 1, 3, 3, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 3, 3, 2, 1, 2, 1, 2, 1, 2, 1, 7, 7, 1, 2, 1, 2, 1, 2, 1, 2, 3, 3, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 3, 3, 1, 2, 1, 2, 1, 2, 1, 2, 7, 7, 2, 1, 2, 1, 2, 1, 2, 1, 3, 3, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 3, 3, 2, 1, 2, 1, 2, 1, 2, 1, 7, 7, 4, 4, 4, 4, 4, 4, 4, 4, 8, 8, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 8, 8, 4, 4, 4, 4, 4, 4, 4, 4, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]}, {"id": 2, "name": "Collision", "type": "tilelayer", "visible": false, "opacity": 0.5, "width": 40, "height": 26, "x": 0, "y": 0, "data": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}], "tilesets": [{"firstgid": 1, "name": "imatrik_tiles", "tilewidth": 32, "tileheight": 32, "tilecount": 9, "columns": 9, "image": "", "imagewidth": 288, "imageheight": 32}]};

const GameState = {
  lang: "en",
  playerName: "Zarif",
  gender: "boy",
  hp: 100,
  maxHp: 100,
  coins: 50,
  missionsDone: 0,
  ownedItems: ["hat_none", "outfit_default", "weapon_wood", "pet_none"],
  equipped: {
    hat: "hat_none",
    outfit: "outfit_default",
    weapon: "weapon_wood",
    pet: "pet_none"
  },
  mapData: null,
  mapImg: null,
  tilesetImg: null,
  camera: { x: 0, y: 0 },
  player: {
    x: 9 * 32,
    y: 5 * 32,
    w: 24,
    h: 26,
    speed: 3.0,
    dir: "down",
    attackTimer: 0,
    invulnTimer: 0
  },
  monsters: [],
  floatingTexts: [],
  keys: {},
  activeMission: null
};

// =========================================================
// TILED MAP PARSER (.JSON + TILESET .PNG)
// =========================================================
function parseTiledMap(tiledJson, tilesetImage = null) {
  const tileW = tiledJson.tilewidth || 32;
  const tileH = tiledJson.tileheight || 32;
  const cols = tiledJson.width || 40;
  const rows = tiledJson.height || 26;

  const tileLayers = (tiledJson.layers || []).filter((l) => l.type === "tilelayer");
  const collisionLayer = tileLayers.find((l) => l.name.toLowerCase().includes("collis"));
  const visualLayers = tileLayers.filter((l) => l !== collisionLayer && l.visible !== false);

  const tilesetMeta = (tiledJson.tilesets && tiledJson.tilesets[0]) || { firstgid: 1, columns: 8, tilewidth: tileW, tileheight: tileH };

  GameState.mapData = {
    tileW,
    tileH,
    cols,
    rows,
    pixelWidth: cols * tileW,
    pixelHeight: rows * tileH,
    visualLayers,
    collisionData: collisionLayer ? collisionLayer.data : null,
    tilesetMeta
  };
  GameState.tilesetImg = tilesetImage;
  spawnMonsters();
}

async function loadTiledMapFromUrls(jsonUrl, tilesetUrl) {
  const res = await fetch(jsonUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const tiledJson = await res.json();

  let img = null;
  if (tilesetUrl) {
    img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = tilesetUrl;
    });
  }
  parseTiledMap(tiledJson, img);
}

function saveProgress() {
  localStorage.setItem("imatrik_valley_save", JSON.stringify({
    coins: GameState.coins,
    missionsDone: GameState.missionsDone,
    ownedItems: GameState.ownedItems,
    equipped: GameState.equipped
  }));
}

function loadProgress() {
  try {
    const raw = localStorage.getItem("imatrik_valley_save");
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.coins === "number") GameState.coins = data.coins;
    if (typeof data.missionsDone === "number") GameState.missionsDone = data.missionsDone;
    if (Array.isArray(data.ownedItems)) GameState.ownedItems = data.ownedItems;
    if (data.equipped) GameState.equipped = { ...GameState.equipped, ...data.equipped };
  } catch (e) {}
}

function spawnMonsters() {
  const m = GameState.mapData;
  const tw = m ? m.tileW : 32;
  const maxC = m ? m.cols - 3 : 36;
  const southRow = m ? Math.floor(m.rows * 0.62) : 16;

  GameState.monsters = [
    { id: 1, name: "Green Slime", x: Math.min(maxC, 6) * tw, y: southRow * tw, hp: 50, maxHp: 50, color: "#22c55e", coins: 12, vx: 1.2 },
    { id: 2, name: "Shadow Slime", x: Math.min(maxC, 16) * tw, y: (southRow + 2) * tw, hp: 50, maxHp: 50, color: "#a855f7", coins: 15, vx: -1.2 },
    { id: 3, name: "Forest Goblin", x: Math.min(maxC, 25) * tw, y: (southRow + 1) * tw, hp: 90, maxHp: 90, color: "#ef4444", coins: 25, vx: 1.4 },
    { id: 4, name: "Stone Golem", x: Math.min(maxC, 33) * tw, y: (southRow + 3) * tw, hp: 120, maxHp: 120, color: "#64748b", coins: 35, vx: -1.0 },
    { id: 5, name: "Jungle Troll", x: Math.min(maxC, 11) * tw, y: (southRow + 5) * tw, hp: 100, maxHp: 100, color: "#f97316", coins: 30, vx: 1.1 }
  ];
}

function addFloatingText(x, y, text, color = "#facc15") {
  GameState.floatingTexts.push({ x, y, text, color, life: 55 });
}

function getWeaponDamage() {
  if (GameState.equipped.weapon === "weapon_flame") return 80;
  if (GameState.equipped.weapon === "weapon_iron") return 45;
  return 25;
}

function updateHUD() {
  document.getElementById("hud-hp").textContent = GameState.hp;
  document.getElementById("hud-coins").textContent = GameState.coins;
  document.getElementById("hud-missions").textContent = GameState.missionsDone;
  document.getElementById("shop-coins").textContent = GameState.coins;
}

function renderNPCDirectory() {
  const list = document.getElementById("npc-directory");
  list.innerHTML = VILLAGE_NPCS.map((npc) => `
    <div class="npc-card-item">
      <div>
        <strong>${npc.icon} ${npc.name}</strong><br/>
        <span style="color:#94a3b8; font-size:0.78rem;">${npc.role[GameState.lang] || npc.role.en} (X:${npc.x}, Y:${npc.y})</span>
      </div>
      <span class="reward-pill">+${npc.rewardCoins} 🪙</span>
    </div>
  `).join("");
}

// =========================================================
// CHARACTER RENDERER (OVERWORLD + WARDROBE PREVIEW)
// =========================================================
function drawHeroCharacter(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const outfit = SHOP_ITEMS.find((i) => i.id === GameState.equipped.outfit) || SHOP_ITEMS[4];
  const hat = SHOP_ITEMS.find((i) => i.id === GameState.equipped.hat);
  const weapon = SHOP_ITEMS.find((i) => i.id === GameState.equipped.weapon);

  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.fillRect(4, 24, 16, 4);

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(6, 19, 5, 7);
  ctx.fillRect(13, 19, 5, 7);

  ctx.fillStyle = outfit.color || (GameState.gender === "girl" ? "#ec4899" : "#2563eb");
  ctx.fillRect(4, 10, 16, 10);

  ctx.fillStyle = "#fcd3a1";
  ctx.fillRect(6, 2, 12, 9);

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(8, 5, 2, 2);
  ctx.fillRect(14, 5, 2, 2);

  ctx.fillStyle = "#3f2e21";
  ctx.fillRect(5, 1, 14, 3);
  if (GameState.gender === "girl") ctx.fillRect(17, 3, 3, 7);

  if (hat && hat.id !== "hat_none") {
    ctx.fillStyle = hat.color;
    ctx.fillRect(4, -1, 16, 3);
    ctx.fillRect(7, -4, 10, 3);
  }

  ctx.fillStyle = weapon ? weapon.color : "#a16207";
  ctx.fillRect(21, 8, 3, 12);
  ctx.fillRect(19, 15, 7, 2);

  ctx.restore();
}

function renderWardrobeShop() {
  const grid = document.getElementById("shop-items-grid");
  document.getElementById("preview-hero-name").textContent = GameState.playerName;
  updateHUD();

  const pCanvas = document.getElementById("preview-canvas");
  const pCtx = pCanvas.getContext("2d");
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  drawHeroCharacter(pCtx, 34, 28, 3.2);

  grid.innerHTML = SHOP_ITEMS.map((item) => {
    const isOwned = GameState.ownedItems.includes(item.id);
    const isEquipped = GameState.equipped[item.slot] === item.id;
    let btnLabel = `Buy (${item.price} 🪙)`;
    let btnClass = "buy-btn";
    if (isEquipped) {
      btnLabel = "✔ Equipped";
      btnClass += " equipped";
    } else if (isOwned) {
      btnLabel = "Equip";
      btnClass += " owned";
    }

    return `
      <div class="shop-item-card">
        <div class="item-icon">${item.icon}</div>
        <div class="item-slot">${item.slot} • ${item.bonus}</div>
        <h4>${item.name}</h4>
        <button type="button" class="${btnClass}" data-item-id="${item.id}">${btnLabel}</button>
      </div>
    `;
  }).join("");

  grid.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = SHOP_ITEMS.find((i) => i.id === btn.dataset.itemId);
      if (!item) return;

      if (!GameState.ownedItems.includes(item.id)) {
        if (GameState.coins < item.price) {
          SoundFX.wrong();
          alert("Not enough coins! Complete NPC missions or defeat monsters.");
          return;
        }
        GameState.coins -= item.price;
        GameState.ownedItems.push(item.id);
        SoundFX.coin();
      }

      GameState.equipped[item.slot] = item.id;
      if (item.id === "hat_knight") GameState.maxHp = 110;
      else if (item.id === "hat_crown") GameState.maxHp = 120;
      else GameState.maxHp = 100;
      GameState.hp = GameState.maxHp;

      saveProgress();
      renderWardrobeShop();
    });
  });
}

// =========================================================
// NPC MISSION & QUESTION MODAL
// =========================================================
function openNPCMission(npc) {
  const bank = QUESTION_BANK[npc.topicId];
  const questions = (bank && (bank[GameState.lang] || bank.en)) || [];
  if (questions.length === 0) return;

  GameState.activeMission = {
    npc,
    questions,
    index: 0,
    correctCount: 0
  };

  document.getElementById("mission-npc-icon").textContent = npc.icon;
  document.getElementById("mission-npc-name").textContent = npc.name;
  document.getElementById("mission-npc-role").textContent = npc.role[GameState.lang] || npc.role.en;
  document.getElementById("mission-dialogue").textContent = `"${npc.dialogue[GameState.lang] || npc.dialogue.en}"`;
  document.getElementById("mission-reward").textContent = npc.rewardCoins;
  document.getElementById("modal-mission").classList.remove("hidden");

  renderMissionQuestion();
}

function renderMissionQuestion() {
  const m = GameState.activeMission;
  const qObj = m.questions[m.index];
  document.getElementById("mission-progress").textContent = `Question ${m.index + 1} / ${m.questions.length}`;
  document.getElementById("mission-question").textContent = qObj.q;
  document.getElementById("mission-feedback").classList.add("hidden");
  document.getElementById("btn-next-question").classList.add("hidden");

  const optsWrap = document.getElementById("mission-options");
  optsWrap.innerHTML = qObj.options.map((opt) => `
    <button type="button" class="opt-btn">${opt}</button>
  `).join("");

  optsWrap.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.textContent;
      const isRight = chosen === qObj.answer;
      optsWrap.querySelectorAll(".opt-btn").forEach((b) => {
        b.disabled = true;
        if (b.textContent === qObj.answer) b.classList.add("correct");
      });

      const fb = document.getElementById("mission-feedback");
      fb.classList.remove("hidden");

      if (isRight) {
        m.correctCount++;
        SoundFX.correct();
        fb.innerHTML = `✅ <strong>Correct!</strong> ${qObj.explanation}`;
      } else {
        btn.classList.add("wrong");
        SoundFX.wrong();
        fb.innerHTML = `❌ <strong>Answer: ${qObj.answer}</strong> — ${qObj.explanation}`;
      }

      const nextBtn = document.getElementById("btn-next-question");
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = m.index + 1 < m.questions.length ? "Next Question ➔" : "Complete Mission & Claim Coins 🪙";
    });
  });
}

// =========================================================
// TILED COLLISION & SCROLLING CAMERA WORLD LOOP
// =========================================================
function isBlocked(nx, ny, w, h) {
  const m = GameState.mapData;
  if (!m) return false;
  const pts = [
    [nx + 2, ny + 6],
    [nx + w - 2, ny + 6],
    [nx + 2, ny + h - 2],
    [nx + w - 2, ny + h - 2]
  ];
  return pts.some(([px, py]) => {
    const c = Math.floor(px / m.tileW);
    const r = Math.floor(py / m.tileH);
    if (c < 0 || c >= m.cols || r < 0 || r >= m.rows) return true;
    const idx = r * m.cols + c;
    if (m.collisionData) {
      return m.collisionData[idx] > 0;
    }
    // Fallback if no Collision layer exists in Tiled: check base layer tiles 4, 5, 7
    const baseGid = m.visualLayers[0] ? m.visualLayers[0].data[idx] : 0;
    return [4, 5, 7].includes(baseGid);
  });
}

function triggerInteract() {
  const m = GameState.mapData;
  const tw = m ? m.tileW : 32;
  const p = GameState.player;
  const px = p.x + p.w / 2;
  const py = p.y + p.h / 2;

  const nearbyNPC = VILLAGE_NPCS.find((npc) => {
    const nx = npc.x * tw + tw / 2;
    const ny = npc.y * tw + tw / 2;
    return Math.hypot(px - nx, py - ny) < 56;
  });

  if (nearbyNPC) openNPCMission(nearbyNPC);
}

function triggerSwordAttack() {
  const p = GameState.player;
  if (p.attackTimer > 0) return;
  p.attackTimer = 14;
  SoundFX.slash();

  const px = p.x + p.w / 2;
  const py = p.y + p.h / 2;
  const dmg = getWeaponDamage();

  for (let i = GameState.monsters.length - 1; i >= 0; i--) {
    const mon = GameState.monsters[i];
    const dist = Math.hypot(px - (mon.x + 14), py - (mon.y + 14));
    if (dist < 58) {
      mon.hp -= dmg;
      SoundFX.hit();
      addFloatingText(mon.x, mon.y - 6, `-${dmg} HP`, "#ef4444");
      if (mon.hp <= 0) {
        GameState.coins += mon.coins;
        GameState.hp = Math.min(GameState.maxHp, GameState.hp + 10);
        SoundFX.coin();
        addFloatingText(mon.x, mon.y - 18, `+${mon.coins} 🪙`, "#facc15");
        GameState.monsters.splice(i, 1);
        updateHUD();
        saveProgress();
      }
    }
  }
}

function drawFallbackBuiltInTile(ctx, gid, tx, ty, tw, th, r, c) {
  if (gid === 1 || gid === 2) {
    ctx.fillStyle = (r + c) % 2 === 0 ? "#22c55e" : "#16a34a";
    ctx.fillRect(tx, ty, tw, th);
  } else if (gid === 3) {
    ctx.fillStyle = "#d97706";
    ctx.fillRect(tx, ty, tw, th);
  } else if (gid === 4) {
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(tx, ty, tw, th);
  } else if (gid === 5) {
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(tx, ty, tw, th);
    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(tx + 6, ty + 10, tw - 12, th - 10);
  } else if (gid === 6) {
    ctx.fillStyle = (r + c) % 2 === 0 ? "#14532d" : "#166534";
    ctx.fillRect(tx, ty, tw, th);
  } else if (gid === 7) {
    ctx.fillStyle = "#15803d";
    ctx.fillRect(tx, ty, tw, th);
    ctx.font = "24px serif";
    ctx.fillText("🌲", tx + 4, ty + 25);
  } else if (gid === 8) {
    ctx.fillStyle = "#92400e";
    ctx.fillRect(tx, ty, tw, th);
    ctx.fillStyle = "#b45309";
    ctx.fillRect(tx + 2, ty + 4, tw - 4, th - 8);
  } else if (gid === 9) {
    ctx.fillStyle = "#78350f";
    ctx.fillRect(tx, ty, tw, th);
    ctx.font = "20px serif";
    ctx.fillText("🌾", tx + 5, ty + 24);
  }
}

function startWorldLoop() {
  const canvas = document.getElementById("world-canvas");
  const ctx = canvas.getContext("2d");

  const loop = () => {
    const m = GameState.mapData;
    const p = GameState.player;
    const modalOpen = !document.getElementById("modal-mission").classList.contains("hidden")
      || !document.getElementById("modal-wardrobe").classList.contains("hidden")
      || !document.getElementById("modal-sheets").classList.contains("hidden")
      || !document.getElementById("modal-map").classList.contains("hidden");

    if (!modalOpen) {
      let dx = 0, dy = 0;
      const spd = GameState.equipped.outfit === "outfit_ranger" ? 3.8 : p.speed;
      if (GameState.keys["ArrowLeft"] || GameState.keys["KeyA"]) { dx = -spd; p.dir = "left"; }
      if (GameState.keys["ArrowRight"] || GameState.keys["KeyD"]) { dx = spd; p.dir = "right"; }
      if (GameState.keys["ArrowUp"] || GameState.keys["KeyW"]) { dy = -spd; p.dir = "up"; }
      if (GameState.keys["ArrowDown"] || GameState.keys["KeyS"]) { dy = spd; p.dir = "down"; }

      if (dx !== 0 && !isBlocked(p.x + dx, p.y, p.w, p.h)) p.x += dx;
      if (dy !== 0 && !isBlocked(p.x, p.y + dy, p.w, p.h)) p.y += dy;
    }

    if (p.attackTimer > 0) p.attackTimer--;
    if (p.invulnTimer > 0) p.invulnTimer--;

    // Smooth Scrolling Camera clamped to map bounds
    const maxCamX = Math.max(0, m.pixelWidth - canvas.width);
    const maxCamY = Math.max(0, m.pixelHeight - canvas.height);
    GameState.camera.x = Math.max(0, Math.min(maxCamX, p.x + p.w / 2 - canvas.width / 2));
    GameState.camera.y = Math.max(0, Math.min(maxCamY, p.y + p.h / 2 - canvas.height / 2));

    const tileX = Math.floor(p.x / m.tileW);
    const tileY = Math.floor(p.y / m.tileH);
    const inForest = tileY >= Math.floor(m.rows * 0.52);
    document.getElementById("zone-indicator").textContent = inForest
      ? `🌲 Monster Woods (X:${tileX}, Y:${tileY}) — Press SPACE to Slash!`
      : `🏡 Kampung iMatrik (X:${tileX}, Y:${tileY}) — Walk to NPC & Press E`;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(-Math.floor(GameState.camera.x), -Math.floor(GameState.camera.y));

    // Only draw visible tiles in camera viewport (super fast even on huge 100x100 maps!)
    const startCol = Math.max(0, Math.floor(GameState.camera.x / m.tileW));
    const endCol = Math.min(m.cols - 1, Math.ceil((GameState.camera.x + canvas.width) / m.tileW));
    const startRow = Math.max(0, Math.floor(GameState.camera.y / m.tileH));
    const endRow = Math.min(m.rows - 1, Math.ceil((GameState.camera.y + canvas.height) / m.tileH));

    const ts = m.tilesetMeta;
    const tsCols = ts.columns || (GameState.tilesetImg ? Math.floor(GameState.tilesetImg.width / ts.tilewidth) : 9);

    m.visualLayers.forEach((layer) => {
      for (let r = startRow; r <= endRow; r++) {
        for (let c = startCol; c <= endCol; c++) {
          const rawGid = layer.data[r * m.cols + c];
          if (!rawGid) continue;
          // Strip Tiled flip flags if present
          const gid = rawGid & 0x1FFFFFFF;
          const tx = c * m.tileW;
          const ty = r * m.tileH;

          if (GameState.tilesetImg) {
            const localId = gid - (ts.firstgid || 1);
            if (localId >= 0) {
              const sx = (localId % tsCols) * ts.tilewidth;
              const sy = Math.floor(localId / tsCols) * ts.tileheight;
              ctx.drawImage(GameState.tilesetImg, sx, sy, ts.tilewidth, ts.tileheight, tx, ty, m.tileW, m.tileH);
            }
          } else {
            drawFallbackBuiltInTile(ctx, gid, tx, ty, m.tileW, m.tileH, r, c);
          }
        }
      }
    });

    // Draw NPCs
    VILLAGE_NPCS.forEach((npc) => {
      const nx = npc.x * m.tileW;
      const ny = npc.y * m.tileH;
      ctx.fillStyle = npc.shirtColor;
      ctx.fillRect(nx + 6, ny + 12, 20, 14);
      ctx.fillStyle = "#fcd3a1";
      ctx.fillRect(nx + 8, ny + 3, 16, 10);
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(nx + 6, ny, 20, 4);

      ctx.fillStyle = "rgba(15,23,42,0.82)";
      ctx.fillRect(nx - 10, ny - 18, 56, 15);
      ctx.fillStyle = "#facc15";
      ctx.font = "bold 10px sans-serif";
      ctx.fillText(npc.name, nx - 6, ny - 7);
    });

    // Update & Draw Monsters
    GameState.monsters.forEach((mon) => {
      mon.x += mon.vx;
      if (mon.x < 2 * m.tileW || mon.x > (m.cols - 3) * m.tileW) mon.vx *= -1;

      ctx.fillStyle = mon.color;
      ctx.fillRect(mon.x + 2, mon.y + 6, 26, 20);
      ctx.fillStyle = "#fff";
      ctx.fillRect(mon.x + 7, mon.y + 11, 4, 4);
      ctx.fillRect(mon.x + 19, mon.y + 11, 4, 4);

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(mon.x, mon.y - 4, 30, 4);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(mon.x, mon.y - 4, 30 * (mon.hp / mon.maxHp), 4);

      if (p.invulnTimer === 0 && Math.hypot(p.x - mon.x, p.y - mon.y) < 24) {
        GameState.hp = Math.max(10, GameState.hp - 10);
        p.invulnTimer = 45;
        SoundFX.wrong();
        addFloatingText(p.x, p.y - 10, "-10 HP", "#ef4444");
        updateHUD();
      }
    });

    // Companion Pet
    if (GameState.equipped.pet !== "pet_none") {
      const petIcon = GameState.equipped.pet === "pet_cat" ? "🐈" : "🤖";
      ctx.font = "18px serif";
      ctx.fillText(petIcon, p.x - 18, p.y + 22);
    }

    // Player Hero
    drawHeroCharacter(ctx, p.x, p.y, 1);

    // Sword Slash Arc
    if (p.attackTimer > 0) {
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(p.x + 12, p.y + 14, 28, 0, Math.PI * 1.4);
      ctx.stroke();
    }

    // Floating Popups
    for (let i = GameState.floatingTexts.length - 1; i >= 0; i--) {
      const ft = GameState.floatingTexts[i];
      ft.y -= 0.6;
      ft.life--;
      ctx.fillStyle = ft.color;
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(ft.text, ft.x, ft.y);
      if (ft.life <= 0) GameState.floatingTexts.splice(i, 1);
    }

    ctx.restore();
    requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
}

// =========================================================
// INITIALIZATION & EVENT WIRING
// =========================================================
document.addEventListener("DOMContentLoaded", async () => {
  loadProgress();
  parseTiledMap(DEFAULT_TILED_MAP, null);

  if (typeof CUSTOM_TILED_MAP !== "undefined" && CUSTOM_TILED_MAP.jsonUrl) {
    try {
      await loadTiledMapFromUrls(CUSTOM_TILED_MAP.jsonUrl, CUSTOM_TILED_MAP.tilesetUrl);
    } catch (e) {
      console.warn("Could not load CUSTOM_TILED_MAP URL, using built-in map:", e);
    }
  }

  updateHUD();
  renderNPCDirectory();

  document.getElementById("pick-en").addEventListener("click", () => {
    GameState.lang = "en";
    document.getElementById("pick-en").classList.add("active");
    document.getElementById("pick-bm").classList.remove("active");
    renderNPCDirectory();
  });

  document.getElementById("pick-bm").addEventListener("click", () => {
    GameState.lang = "bm";
    document.getElementById("pick-bm").classList.add("active");
    document.getElementById("pick-en").classList.remove("active");
    renderNPCDirectory();
  });

  document.getElementById("btn-lang").addEventListener("click", () => {
    GameState.lang = GameState.lang === "en" ? "bm" : "en";
    renderNPCDirectory();
  });

  document.getElementById("pick-boy").addEventListener("click", () => {
    GameState.gender = "boy";
    document.getElementById("pick-boy").classList.add("active");
    document.getElementById("pick-girl").classList.remove("active");
  });

  document.getElementById("pick-girl").addEventListener("click", () => {
    GameState.gender = "girl";
    document.getElementById("pick-girl").classList.add("active");
    document.getElementById("pick-boy").classList.remove("active");
  });

  document.getElementById("btn-random-name").addEventListener("click", () => {
    const names = ["Zarif", "Aisyah", "Harith", "Nadia", "Adam", "Sofia"];
    document.getElementById("player-name").value = names[Math.floor(Math.random() * names.length)];
  });

  document.getElementById("btn-enter-world").addEventListener("click", () => {
    const typed = document.getElementById("player-name").value.trim();
    if (typed) GameState.playerName = typed;
    document.getElementById("screen-start").classList.remove("active");
    document.getElementById("screen-game").classList.add("active");
    startWorldLoop();
  });

  window.addEventListener("keydown", (e) => {
    GameState.keys[e.code] = true;
    if (e.code === "KeyE") triggerInteract();
    if (e.code === "Space") {
      if (document.getElementById("screen-game").classList.contains("active")) {
        e.preventDefault();
        triggerSwordAttack();
      }
    }
  });
  window.addEventListener("keyup", (e) => {
    GameState.keys[e.code] = false;
  });

  document.querySelectorAll(".pad-btn[data-key]").forEach((btn) => {
    const k = btn.dataset.key;
    btn.addEventListener("mousedown", () => (GameState.keys[k] = true));
    btn.addEventListener("mouseup", () => (GameState.keys[k] = false));
    btn.addEventListener("touchstart", (e) => { e.preventDefault(); GameState.keys[k] = true; });
    btn.addEventListener("touchend", () => (GameState.keys[k] = false));
  });
  document.getElementById("pad-interact").addEventListener("click", triggerInteract);
  document.getElementById("pad-attack").addEventListener("click", triggerSwordAttack);

  document.getElementById("btn-next-question").addEventListener("click", () => {
    const m = GameState.activeMission;
    if (m.index + 1 < m.questions.length) {
      m.index++;
      renderMissionQuestion();
    } else {
      const earned = Math.round((m.correctCount / m.questions.length) * m.npc.rewardCoins);
      GameState.coins += earned;
      GameState.missionsDone++;
      SoundFX.coin();
      updateHUD();
      saveProgress();
      document.getElementById("quest-tracker").textContent = `✅ Completed ${m.npc.name}'s Mission (+${earned} 🪙)!`;
      document.getElementById("modal-mission").classList.add("hidden");
    }
  });

  document.getElementById("close-mission").addEventListener("click", () => {
    document.getElementById("modal-mission").classList.add("hidden");
  });

  document.getElementById("btn-wardrobe").addEventListener("click", () => {
    renderWardrobeShop();
    document.getElementById("modal-wardrobe").classList.remove("hidden");
  });
  document.getElementById("close-wardrobe").addEventListener("click", () => {
    document.getElementById("modal-wardrobe").classList.add("hidden");
  });

  document.getElementById("btn-sheets").addEventListener("click", () => {
    document.getElementById("modal-sheets").classList.remove("hidden");
  });
  document.getElementById("close-sheets").addEventListener("click", () => {
    document.getElementById("modal-sheets").classList.add("hidden");
  });

  // Tiled Map Modal Handlers
  document.getElementById("btn-map-loader").addEventListener("click", () => {
    document.getElementById("modal-map").classList.remove("hidden");
  });
  document.getElementById("close-map").addEventListener("click", () => {
    document.getElementById("modal-map").classList.add("hidden");
  });

  document.getElementById("btn-apply-tiled-map").addEventListener("click", () => {
    const jsonFile = document.getElementById("input-tiled-json").files[0];
    const pngFile = document.getElementById("input-tiled-png").files[0];
    const status = document.getElementById("map-status");

    if (!jsonFile) {
      status.textContent = "⚠️ Please select a Tiled .json file first!";
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsedJson = JSON.parse(ev.target.result);
        if (pngFile) {
          const imgReader = new FileReader();
          imgReader.onload = (imgEv) => {
            const img = new Image();
            img.onload = () => {
              parseTiledMap(parsedJson, img);
              GameState.player.x = 4 * GameState.mapData.tileW;
              GameState.player.y = 4 * GameState.mapData.tileH;
              status.textContent = `✅ Loaded ${parsedJson.width}×${parsedJson.height} Tiled Map + Tileset PNG!`;
            };
            img.src = imgEv.target.result;
          };
          imgReader.readAsDataURL(pngFile);
        } else {
          parseTiledMap(parsedJson, null);
          status.textContent = `✅ Loaded ${parsedJson.width}×${parsedJson.height} Tiled JSON Map!`;
        }
      } catch (err) {
        status.textContent = "⚠️ Invalid Tiled JSON file.";
      }
    };
    reader.readAsText(jsonFile);
  });

  document.getElementById("btn-sync-sheets").addEventListener("click", async () => {
    const status = document.getElementById("sheet-status");
    status.textContent = "Syncing Google Sheets...";
    try {
      const msg = await syncAllGoogleSheets({
        questionsUrl: document.getElementById("input-sheet-questions").value.trim(),
        npcsUrl: document.getElementById("input-sheet-npcs").value.trim(),
        itemsUrl: document.getElementById("input-sheet-items").value.trim()
      }, GameState.lang);
      status.textContent = msg;
      renderNPCDirectory();
    } catch (err) {
      status.textContent = "⚠️ Could not load CSV link. Ensure 'Publish to Web → CSV' is enabled.";
    }
  });

  document.getElementById("btn-respawn-monsters").addEventListener("click", spawnMonsters);

  document.getElementById("btn-sound").addEventListener("click", (e) => {
    SoundFX.enabled = !SoundFX.enabled;
    e.target.textContent = SoundFX.enabled ? "🔊 Sound ON" : "🔇 Sound OFF";
  });
});
