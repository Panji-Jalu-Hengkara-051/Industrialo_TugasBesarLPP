// =========================================================================
// SECTION 1: BASE & SUBCLASS CARD MODELS (OOP Inheritance & Polymorphism)
// Defines BaseCard, TechniqueCard, SopCard, and BossBlind classes.
// =========================================================================
class BaseCard {
  constructor({ code, name, description, price = 0 }) {
    this.code = code;
    this.name = name;
    this.description = description;
    this.price = price;
  }
  getSummary() {
    return `${this.code}: ${this.name} — ${this.description}`;
  }
}

class TechniqueCard extends BaseCard {
  constructor(row) {
    super(row);
    this.profitAdd = Number(row.profitAdd || 0);
    this.multAdd = Number(row.multAdd || 0);
    this.xMult = Number(row.xMult || 1);
  }
  applyEffect(state, ctx) {
    if (!ctx.scoringCards || !ctx.scoringCards.length) return;
    state.profit += this.profitAdd;
    state.mult += this.multAdd;
    if (this.xMult !== 1) state.mult = Number((state.mult * this.xMult).toFixed(2));
  }
}

class SopCard extends BaseCard {
  constructor(row) {
    super(row);
    this.profitAdd = Number(row.profitAdd || 0);
    this.multAdd = Number(row.multAdd || 0);
  }
}

class BossBlind {
  constructor(id, name, desc, mechanic) {
    this.id = id;
    this.name = name;
    this.desc = desc;
    this.mechanic = mechanic;
  }
}

// =========================================================================
// SECTION 2: BOSS BLIND DEFINITIONS
// Standard bosses appear every 3rd round; Final bosses appear from Round 9+.
// =========================================================================
const STANDARD_BOSSES = [
  new BossBlind("b1", "The Iron Lockout", "Alloy cards score 0 profit this round.", { debuffSuit: "METAL" }),
  new BossBlind("b2", "The Timber Cutoff", "Timber cards score 0 profit this round.", { debuffSuit: "WOOD" }),
  new BossBlind("b3", "Full-Batch Mandate", "Play batches of exactly 5 cards.", { forceFiveCards: true }),
  new BossBlind("b4", "Throughput Throttle", "Final multiplier is multiplied by 0.65x.", { handMultPenalty: 0.65 }),
  new BossBlind("b5", "The Ceramic Jam", "Ceramic cards score 0 profit this round.", { debuffSuit: "CERAMIC" })
];

const FINAL_BOSSES = [
  new BossBlind("f1", "Heavy Cycle Drag", "Final multiplier is multiplied by 0.50x.", { handMultPenalty: 0.50 }),
  new BossBlind("f2", "Zero-Scrap Directive", "Discarding is disabled for this round.", { noDiscardsAllowed: true })
];

// =========================================================================
// SECTION 3: QUOTA SCALING & STRAIGHT HELPERS
// Calculates target quota per round and normalizes D/C/B/A ranks.
// =========================================================================
function getQuota(round) {
  const anteBases = [300, 800, 2000, 5000, 11000, 20000, 35000];
  const anteIdx = Math.min(anteBases.length - 1, Math.floor((round - 1) / 3));
  const blindStep = (round - 1) % 3;
  const mult = blindStep === 0 ? 1 : blindStep === 1 ? 1.5 : 2;
  return Math.round(anteBases[anteIdx] * mult);
}

const GRADE_RANK_MAP = {
  "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10,
  D: 11, C: 12, B: 13, A: 14
};

function normalizeRankVal(card) {
  if (typeof card.rankVal === "number" && !Number.isNaN(card.rankVal)) return card.rankVal;
  return GRADE_RANK_MAP[String(card.rankLabel || "").toUpperCase()] || 0;
}

function hasStraight(cards, reqCount = 5) {
  if (!Array.isArray(cards) || cards.length < reqCount) return false;
  const vals = [...new Set(cards.map(normalizeRankVal).filter(Boolean))].sort((a, b) => a - b);
  if (vals.includes(14)) vals.unshift(1);
  let run = 1;
  for (let i = 1; i < vals.length; i++) {
    if (vals[i] === vals[i - 1] + 1) {
      run += 1;
      if (run >= reqCount) return true;
    } else {
      run = 1;
    }
  }
  return false;
}

module.exports = {
  BaseCard,
  TechniqueCard,
  SopCard,
  BossBlind,
  STANDARD_BOSSES,
  FINAL_BOSSES,
  getQuota,
  GRADE_RANK_MAP,
  normalizeRankVal,
  hasStraight
};
