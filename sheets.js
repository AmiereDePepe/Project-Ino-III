// =========================================================
// GOOGLE SHEETS LIVE CSV SYNC (QUESTIONS, NPCs & ITEMS)
// =========================================================

function parseCSVRow(row) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (ch === '"') {
      if (inQuotes && row[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

async function fetchCSVRows(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  return text.split(/\r?\n/).slice(1).filter((l) => l.trim()).map(parseCSVRow);
}

async function syncAllGoogleSheets({ questionsUrl, npcsUrl, itemsUrl }, lang = "en") {
  const logs = [];

  if (questionsUrl) {
    const rows = await fetchCSVRows(questionsUrl);
    const grouped = {};
    let qCount = 0;
    rows.forEach(([topicId, q, a, b, c, d, rawAns, exp]) => {
      if (!topicId || !q || !a || !b) return;
      const options = [a, b, c, d].filter(Boolean);
      const map = { A: a, B: b, C: c, D: d };
      const answer = map[(rawAns || "").toUpperCase()] || rawAns;
      if (!grouped[topicId]) grouped[topicId] = [];
      grouped[topicId].push({
        q,
        options,
        answer,
        explanation: exp || "Well done!"
      });
      qCount++;
    });

    Object.keys(grouped).forEach((tid) => {
      if (!QUESTION_BANK[tid]) QUESTION_BANK[tid] = { en: [], bm: [] };
      QUESTION_BANK[tid][lang] = grouped[tid];
    });
    logs.push(`Loaded ${qCount} questions`);
  }

  if (npcsUrl) {
    const rows = await fetchCSVRows(npcsUrl);
    const customNpcs = [];
    rows.forEach(([id, name, role, topicId, icon, x, y, shirtColor, hatColor, reward, dialogue], idx) => {
      if (!name || !topicId) return;
      customNpcs.push({
        id: id || `custom_npc_${idx}`,
        name,
        role: { en: role || "Villager", bm: role || "Penduduk" },
        topicId,
        icon: icon || "🧑",
        x: Math.max(1, Math.min(22, parseInt(x, 10) || (4 + idx * 3))),
        y: Math.max(1, Math.min(13, parseInt(y, 10) || 4)),
        shirtColor: shirtColor || "#0284c7",
        hatColor: hatColor || "#facc15",
        rewardCoins: parseInt(reward, 10) || 50,
        dialogue: {
          en: dialogue || `Hello! Complete my ${topicId} mission for coins!`,
          bm: dialogue || `Hai! Selesaikan misi ${topicId} saya untuk syiling!`
        }
      });
    });
    if (customNpcs.length > 0) {
      VILLAGE_NPCS = customNpcs;
      logs.push(`Loaded ${customNpcs.length} NPCs`);
    }
  }

  if (itemsUrl) {
    const rows = await fetchCSVRows(itemsUrl);
    const customItems = [];
    rows.forEach(([id, name, slot, price, color, icon, bonus], idx) => {
      if (!name || !slot) return;
      customItems.push({
        id: id || `custom_item_${idx}`,
        name,
        slot: slot.toLowerCase(),
        price: parseInt(price, 10) || 40,
        color: color || "#facc15",
        icon: icon || "✨",
        bonus: bonus || "+Style"
      });
    });
    if (customItems.length > 0) {
      SHOP_ITEMS = [...SHOP_ITEMS.filter((i) => i.price === 0), ...customItems];
      logs.push(`Loaded ${customItems.length} Shop Items`);
    }
  }

  return logs.length > 0
    ? `✅ Synced: ${logs.join(" • ")}`
    : "No sheet URLs entered — using built-in config.js data.";
}
