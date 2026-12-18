const express = require("express");
const path = require("path");
const fs = require("fs/promises");
const { sequelize, CardCategory, CardItem } = require("./models");
const { seedCatalogIfEmpty } = require("./models/seed");
const { STANDARD_BOSSES, FINAL_BOSSES } = require("./game/oop");
const { HOOK_MAP, hydrateTechnique } = require("./game/techniqueAbilities");

const app = express();
const PORT = process.env.PORT || 3000;
const RUN_HISTORY_FILE = path.join(__dirname, "run-history.json");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

async function readRunHistory() {
  try {
    const raw = await fs.readFile(RUN_HISTORY_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

async function writeRunHistory(runs) {
  await fs.writeFile(RUN_HISTORY_FILE, JSON.stringify(runs.slice(0, 150), null, 2), "utf-8");
}

app.get("/", async (req, res) => {
  const categories = await CardCategory.findAll({ include: [CardItem] });
  const totalCards = await CardItem.count();
  const counts = {};
  categories.forEach((c) => { counts[c.code] = (c.CardItems || []).length; });
  res.render("home", {
    title: "INDUSTRIALO",
    activePage: "home",
    categories,
    totalCards,
    counts,
    bossCount: STANDARD_BOSSES.length,
    finalBossCount: FINAL_BOSSES.length
  });
});

app.get("/play", async (req, res) => {
  const items = await CardItem.findAll({ include: [CardCategory], order: [["id", "ASC"]] });
  const techniques = items.filter((i) => i.CardCategory.code === "TECHNIQUE");
  const catalog = {
    techniques: techniques.map(hydrateTechnique),
    sops: items.filter((i) => i.CardCategory.code === "SOP").map((r) => r.get({ plain: true })),
    handUpgrades: items.filter((i) => i.CardCategory.code === "HAND_UPGRADE").map((r) => r.get({ plain: true })),
    vouchers: items.filter((i) => i.CardCategory.code === "VOUCHER").map((r) => r.get({ plain: true }))
  };
  res.render("play", {
    title: "INDUSTRIALO — Shift Floor",
    activePage: "play",
    catalog,
    abilityCodes: Object.keys(HOOK_MAP),
    standardBosses: STANDARD_BOSSES,
    finalBosses: FINAL_BOSSES
  });
});

// Static read-only Compendium
app.get("/api/cards", async (req, res) => {
  const items = await CardItem.findAll({ include: [CardCategory], order: [["id", "ASC"]] });
  res.json({ ok: true, items });
});

app.get("/cards", async (req, res) => {
  const cards = await CardItem.findAll({ include: [CardCategory], order: [["id", "ASC"]] });
  res.render("cards", { title: "INDUSTRIALO — Compendium", activePage: "cards", cards });
});

// Run History API (Auto-log + Manual CRUD)
app.get("/api/runs", async (req, res) => {
  const runs = await readRunHistory();
  res.json({ ok: true, runs });
});

app.post("/api/runs", async (req, res) => {
  const runs = await readRunHistory();
  const entry = {
    id: `RUN-${Date.now()}`,
    source: req.body.source === "MANUAL" ? "MANUAL" : "AUTO",
    outcome: req.body.outcome || "LOST",
    ante: Number(req.body.ante) || 1,
    blind: (req.body.blind || "Round 1").trim(),
    score: Number(req.body.score) || 0,
    profit: Number(req.body.profit) || 0,
    handsPlayed: Number(req.body.handsPlayed) || 0,
    notes: (req.body.notes || "").trim(),
    finishedAt: new Date().toISOString()
  };
  runs.unshift(entry);
  await writeRunHistory(runs);
  res.status(201).json({ ok: true, run: entry });
});

// Run History EJS Routes
app.get("/results", async (req, res) => {
  const runs = await readRunHistory();
  const totalCards = await CardItem.count();
  res.render("results", { title: "INDUSTRIALO — Run History", activePage: "results", runs, totalCards });
});

app.post("/results", async (req, res) => {
  const runs = await readRunHistory();
  runs.unshift({
    id: `RUN-${Date.now()}`,
    source: "MANUAL",
    outcome: req.body.outcome || "NOTE",
    ante: Number(req.body.ante) || 1,
    blind: (req.body.blind || "Manual Entry").trim(),
    score: Number(req.body.score) || 0,
    profit: Number(req.body.profit) || 0,
    handsPlayed: Number(req.body.handsPlayed) || 0,
    notes: (req.body.notes || "").trim(),
    finishedAt: new Date().toISOString()
  });
  await writeRunHistory(runs);
  res.redirect("/results");
});

app.post("/results/:id/notes", async (req, res) => {
  const runs = await readRunHistory();
  const idx = runs.findIndex((r) => r.id === req.params.id);
  if (idx !== -1) {
    runs[idx].notes = (req.body.notes || "").trim();
    await writeRunHistory(runs);
  }
  res.redirect("/results");
});

app.post("/results/:id/delete", async (req, res) => {
  const runs = await readRunHistory();
  await writeRunHistory(runs.filter((r) => r.id !== req.params.id));
  res.redirect("/results");
});

async function startServer() {
  await sequelize.sync();
  await seedCatalogIfEmpty();
  app.listen(PORT, () => {
    console.log(`INDUSTRIALO (Option 1 Hybrid JSON + Profit) listening at http://localhost:${PORT}`);
  });
}

startServer();
