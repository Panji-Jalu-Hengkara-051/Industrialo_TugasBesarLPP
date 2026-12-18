// =========================================================================
// SECTION 1: CATEGORY DEFINITIONS
// Master list of card categories seeded when the database is empty.
// =========================================================================
const { CardCategory, CardItem } = require("./index");

const CATEGORIES = [
  { code: "TECHNIQUE", name: "Technique Module", description: "Process engineering cards that apply unique abilities, additive Profit, multiplier bonuses, or multiplicative scaling." },
  { code: "SOP", name: "SOP Work Order", description: "Standard operating procedures that enhance, convert, upgrade, duplicate, or scrap selected material cards, or boost budget." },
  { code: "HAND_UPGRADE", name: "Hand Upgrade", description: "Hand-level cards that permanently upgrade Profit and Mult for specific batch combinations." },
  { code: "VOUCHER", name: "Facility Voucher", description: "Permanent plant upgrades that expand capacity, discounts, or interest ceilings." }
];

// =========================================================================
// SECTION 2: TECHNIQUE MODULE CATALOG (TECH-01 through TECH-60)
// Each entry: [code, name, description, price, profitAdd, multAdd, xMult]
// =========================================================================
const TECHNIQUES = [
  ["TECH-01", "Chip Foundry", "+45 Profit on every played batch.", 4, 45, 0, 1],
  ["TECH-02", "Odd-Grade Tuner", "+31 Profit for each odd-ranked card (3, 5, 7, 9, A) scored.", 4, 0, 0, 1],
  ["TECH-03", "5S / 5R Audit", "+40 Profit if all played cards share the same Material suit.", 4, 0, 0, 1],
  ["TECH-04", "RULA Score 1", "+60 Profit if hand contains a Pair (One Pair or Two Pair).", 4, 0, 0, 1],
  ["TECH-05", "MRP BOM Explosion", "+40 Profit for each consecutive rank pair in the batch.", 6, 0, 0, 1],
  ["TECH-06", "ABC Pareto Classifier", "Class A cards (C, B, A) give +40 Profit; others give +15 Profit.", 6, 0, 0, 1],
  ["TECH-07", "Optimized EOQ", "+75 Profit when playing exactly 4 cards in a batch.", 6, 0, 0, 1],
  ["TECH-08", "PPIC", "+15 Profit, increasing permanently by +5 Profit after each cleared round.", 6, 15, 0, 1],
  ["TECH-09", "Kaizen", "Permanently gain +10 Profit whenever High Card is played.", 6, 0, 0, 1],
  ["TECH-10", "Biomechanical Leverage", "Each high-grade card (D, C, B, A) scored grants +15 bonus Profit.", 6, 0, 0, 1],
  ["TECH-11", "Scrap Reclaimer", "Each discarded card permanently adds +15 Profit.", 6, 0, 0, 1],
  ["TECH-12", "5th - 95th Percentile", "Ranks 2-5 give +5 Mult; Grades D, C, B, A give +95 Profit when scored.", 8, 0, 0, 1],
  ["TECH-13", "Even-Grade Stabilizer", "+4 Mult for each even-ranked card (2, 4, 6, 8, 10, C) scored.", 4, 0, 0, 1],
  ["TECH-14", "Micro-Break", "+10 Mult on the first hand played each round.", 4, 0, 0, 1],
  ["TECH-15", "Anthropometric Fit", "If batch contains 5, 6, or 7, +4 Mult for each card rank 4-8.", 4, 0, 0, 1],
  ["TECH-16", "Light Batch Bonus", "+20 Mult if exactly 3 cards are scored.", 6, 0, 0, 1],
  ["TECH-17", "Full Hand Surge", "Playing 5 cards containing at least 4 consecutive ranks gives +15 Mult.", 6, 0, 0, 1],
  ["TECH-18", "Total Quality Management", "All even number cards (2, 4, 6, 8, 10) give +4 Mult when scored.", 6, 0, 0, 1],
  ["TECH-19", "Lead Time", "+14 Mult if the first played card has rank >= the last played card.", 6, 0, 0, 1],
  ["TECH-20", "Golden Zone", "+16 Mult if the batch contains 2 to 4 cards.", 6, 0, 0, 1],
  ["TECH-21", "Participatory Ergonomics", "+5 Mult for each active Workstation Technique in your rack.", 6, 0, 0, 1],
  ["TECH-22", "Kaizen Accumulator", "Permanently gain +4 Mult for each batch played without discarding first.", 6, 0, 0, 1],
  ["TECH-23", "Learning Curve Press", "Repeat the same hand type in a round: +15C & +2M per repeat.", 6, 0, 0, 1],
  ["TECH-24", "Preventive Maintenance Rig", "If no Grade D/C/B/A card is played, gain +20 Mult for this round.", 6, 0, 0, 1],
  ["TECH-25", "Poka-Yoke Sensor", "Each Grade D, C, B, A card scored gives +35 Profit and +3 Mult.", 6, 0, 0, 1],
  ["TECH-26", "CNC Multi-Axis Spindle", "Playing exactly 4 cards with distinct ranks grants +80 Profit.", 6, 0, 0, 1],
  ["TECH-27", "Takt Rhythm Balancer", "+25 Mult if the played batch has no duplicate ranks.", 6, 0, 0, 1],
  ["TECH-28", "Working Capital Reserve", "+2 Mult for every $5 of current budget held.", 6, 0, 0, 1],
  ["TECH-29", "Bullwhip Dampener", "If Mult < 10 raise to 10; if Mult > 20 multiply by x1.25.", 6, 0, 0, 1],
  ["TECH-30", "Safety Stock Buffer", "x2.6 Mult when played on your final remaining Hand (Hands = 1).", 8, 0, 0, 1],
  ["TECH-31", "Lead Time Express", "x1.75 Mult if all cards in the played batch have rank >= 7.", 8, 0, 0, 1],
  ["TECH-32", "NIOSH Lifting Method", "x2.0 Mult on every batch, but reduces starting Discards by 1.", 8, 0, 0, 2.0],
  ["TECH-33", "Pareto's Principle (80/20)", "If >=80% scored cards are D/C/B/A, x1.8 Mult; else +12 Mult.", 8, 0, 0, 1],
  ["TECH-34", "Lean Manufacturing", "x1.5 Mult when fewer than 26 cards remain in draw pile.", 8, 0, 0, 1],
  ["TECH-35", "Single-Piece Flow", "+90 Profit and x1.75 Mult when playing 3 or fewer cards.", 8, 0, 0, 1],
  ["TECH-36", "Six Sigma Mono-Batch", "x2.5 Mult if all played cards share the same material suit.", 8, 0, 0, 1],
  ["TECH-37", "Zero-Defect Mandate", "x1.5 Mult permanently, +x0.25 after each round cleared with 0 discards.", 12, 0, 0, 1.5],
  ["TECH-38", "3PL Multi-Carrier", "+12 Mult when the batch contains >= 2 different material suits.", 4, 0, 0, 1],
  ["TECH-39", "EOQ Lot Optimizer", "Playing 3 or 4 cards lowers shop reroll cost by $1 (min $1).", 6, 0, 0, 1],
  ["TECH-40", "Kanban Pull Signal", "After discarding, draw +1 extra card into your hand.", 6, 0, 0, 1],
  ["TECH-41", "FIFO/FEFO Line", "Each scored card ranked 2-6 permanently adds +1 Mult.", 6, 0, 0, 1],
  ["TECH-42", "S&OP Synchronizer", "x1.65 Mult if raw card Profit in the batch total >= 35.", 6, 0, 0, 1],
  ["TECH-43", "ROP Trigger", "When Discards remaining equals 0, gain +40 Profit and +24 Mult.", 6, 0, 0, 1],
  ["TECH-44", "Noise Dampener", "Reduces round score quota by 10% (15% on Boss Blinds).", 6, 0, 0, 1],
  ["TECH-45", "Andon Line Stopper", "If any played card is debuffed by a Boss Blind, gain +30 Profit.", 6, 0, 0, 1],
  ["TECH-46", "SMED Quick Changeover", "Reduces shop reroll cost by $2 and grants +1 Discard each round.", 6, 0, 0, 1],
  ["TECH-47", "Echo Repeater", "Retriggers the first scored card 1 additional time.", 8, 0, 0, 1],
  ["TECH-48", "Right-Slot Mirror", "Copies the ability of the Technique immediately to its right.", 8, 0, 0, 1],
  ["TECH-49", "Last-Mile Consolidator", "Straights and Flushes can be made with 4 cards instead of 5.", 8, 0, 0, 1],
  ["TECH-50", "Strategic Outsourcing", "Retriggers first scored card +1 time when >= 3 suits are played.", 8, 0, 0, 1],
  ["TECH-51", "Alloy Temper Furnace", "Retriggers every scored Alloy card 1 additional time.", 8, 0, 0, 1],
  ["TECH-52", "Drum-Buffer Blueprint", "Grants +1 Hand if round score reaches >= 60% of quota.", 8, 0, 0, 1],
  ["TECH-53", "Cross-Docking Hub", "First discard scores cards. Trade-off: max 4 cards selectable.", 12, 0, 0, 1],
  ["TECH-54", "Poka Yoke Guard", "Disables all Boss Blind abilities while equipped.", 12, 0, 0, 1],
  ["TECH-55", "Just-In-Time Buffer", "Saves from Game Over at >= 80% quota. Destroyed after use.", 12, 0, 0, 1],
  ["TECH-56", "Compound Vault", "Earn +$2 at round end if your budget is at least $10.", 4, 0, 0, 1],
  ["TECH-57", "Discard Catalyst", "Earn +$1 when discarding >= 2 cards of same suit (max +$3/round).", 4, 0, 0, 1],
  ["TECH-58", "VMI Replenishment", "Earn +$2 at round end if your Technique rack has an open slot (< 5).", 4, 0, 0, 1],
  ["TECH-59", "Supplier Scorecard", "Each Alloy or Ceramic card scored on final hand grants +$1.", 6, 0, 0, 1],
  ["TECH-60", "Kanban Board", "Earn +$2 bonus when clearing a round with >= 2 Hands remaining.", 6, 0, 0, 1]
];

// =========================================================================
// SECTION 3: SOP WORK ORDER CATALOG (SOP-01 through SOP-10)
// Consumable cards that enhance, convert, upgrade (max A), scrap, or duplicate.
// =========================================================================
const SOPS = [
  ["SOP-01", "SOP: Thermal Treatment", "Convert up to 2 selected cards to Reinforced (+4 Mult when scored).", 3, 0, 4, 1],
  ["SOP-02", "SOP: Precision CNC", "Convert up to 2 selected cards to Machined (+30 Profit when scored).", 3, 30, 0, 1],
  ["SOP-03", "SOP: Alloy Plating", "Convert 1 selected card to Steel-Plated (x1.5 Mult while held in hand).", 3, 0, 0, 1.5],
  ["SOP-04", "SOP: Composite Molding", "Convert 1 selected card to Wild Material (matches all suits).", 3, 0, 0, 1],
  ["SOP-05", "SOP: Gold Plating", "Convert 1 selected card to Premium Export (+$3 if held at round end).", 3, 0, 0, 1],
  ["SOP-06", "SOP: Material Reclass", "Convert up to 3 selected cards into 1 random material suit.", 3, 0, 0, 1],
  ["SOP-07", "SOP: Grade Upgrade", "Increase the rank/grade of up to 2 selected cards by +1 (max A).", 3, 0, 0, 1],
  ["SOP-08", "SOP: Scrap Disposal", "Permanently destroy up to 2 selected cards from your deck.", 3, 0, 0, 1],
  ["SOP-09", "SOP: Replicate Batch", "Select 2 cards: the left card becomes an exact copy of the right card.", 3, 0, 0, 1],
  ["SOP-10", "SOP: CapEx Audit", "Double your current budget ($) (max +$20 bonus).", 3, 0, 0, 1]
];

// =========================================================================
// SECTION 4: HAND UPGRADE & VOUCHER CATALOGS
// Permanent hand-level upgrades and facility-wide shop/round vouchers.
// =========================================================================
const HAND_UPGRADES = [
  ["HND-01", "Upgrade: Single Unit", "High Card gains +10 Profit and +1 Mult.", 4, 10, 1, 1],
  ["HND-02", "Upgrade: Matched Pair", "One Pair gains +15 Profit and +1 Mult.", 4, 15, 1, 1],
  ["HND-03", "Upgrade: Dual Pair", "Two Pair gains +20 Profit and +2 Mult.", 4, 20, 2, 1],
  ["HND-04", "Upgrade: Batch Trio", "Three of a Kind gains +25 Profit and +2 Mult.", 4, 25, 2, 1],
  ["HND-05", "Upgrade: Pure Material", "Flush gains +30 Profit and +2 Mult.", 4, 30, 2, 1],
  ["HND-06", "Upgrade: Quad Spec", "Four of a Kind gains +35 Profit and +3 Mult.", 4, 35, 3, 1]
];

const VOUCHERS = [
  ["VOU-1", "Expanded Hand Jig", "Permanently increases hand size by +1 card.", 6, 0, 0, 1],
  ["VOU-2", "Bulk Pack Contract", "Reduces store reroll overhead across all shifts.", 6, 0, 0, 1],
  ["VOU-3", "Scrap Chute Upgrade", "Grants +1 additional discard every round.", 5, 0, 0, 1],
  ["VOU-4", "Lean Reroll Pass", "Lowers Procurement Shop reroll fee to $2.", 5, 0, 0, 1],
  ["VOU-5", "Capital Reserve", "Raises end-of-round interest cap from $5 to $10.", 6, 0, 0, 1],
  ["VOU-6", "Shift Extension", "Grants +1 additional hand submission every round.", 6, 0, 0, 1],
  ["VOU-7", "Supply Chain Plus", "Adds +1 Technique slot to the Procurement Shop.", 6, 0, 0, 1],
  ["VOU-8", "Precision Tooling", "Adds +15 permanent base Profit to every batch.", 6, 15, 0, 1],
  ["VOU-9", "Overtime Mandate", "+1 discard per round and +$1 clear bonus.", 6, 0, 0, 1]
];

// =========================================================================
// SECTION 5: SEED RUNNER
// Populates the SQLite tables only on first startup when empty.
// =========================================================================
async function seedCatalogIfEmpty() {
  const existing = await CardCategory.count();
  if (existing > 0) return;

  const catMap = {};
  for (const c of CATEGORIES) {
    const row = await CardCategory.create(c);
    catMap[c.code] = row.id;
  }

  const insertGroup = async (catCode, rows) => {
    const categoryId = catMap[catCode];
    for (const [code, name, description, price, profitAdd, multAdd, xMult] of rows) {
      await CardItem.create({ categoryId, code, name, description, price, profitAdd, multAdd, xMult });
    }
  };

  await insertGroup("TECHNIQUE", TECHNIQUES);
  await insertGroup("SOP", SOPS);
  await insertGroup("HAND_UPGRADE", HAND_UPGRADES);
  await insertGroup("VOUCHER", VOUCHERS);
}

module.exports = { seedCatalogIfEmpty };
