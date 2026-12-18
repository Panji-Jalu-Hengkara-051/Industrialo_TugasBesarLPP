// =========================================================================
// SECTION 1: UNIQUE TECHNIQUE ABILITY REGISTRY (SERVER-SIDE HOOKS)
// Maps Technique codes (TECH-01..TECH-60) to scoring hooks.
// =========================================================================
const HOOK_MAP = {
  "TECH-01": {
    onHandScored(state, ctx) { if (ctx.scoringCards?.length) state.profit += 45; }
  },
  "TECH-02": {
    onCardScored(c, state, ctx) {
      if (!ctx.isDebuffed(c) && ((c.rankVal % 2 === 1 && c.rankVal !== 11 && c.rankVal !== 13) || c.rankVal === 14)) {
        state.profit += 31;
      }
    }
  },
  "TECH-03": {
    onHandScored(state, ctx) {
      if (ctx.scoringCards?.length && ctx.hasFlush(ctx.scoringCards, ctx.scoringCards.length)) state.profit += 40;
    }
  },
  "TECH-04": {
    onHandScored(state, ctx, i, h) {
      if (h && (h.key === "ONE_PAIR" || h.key === "TWO_PAIR")) state.profit += 60;
    }
  },
  "TECH-05": {
    onHandScored(state, ctx) {
      const vals = (ctx.scoringCards || []).map((c) => c.rankVal);
      let p = 0;
      for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) if (Math.abs(vals[i] - vals[j]) === 1) p++;
      state.profit += p * 40;
    }
  },
  "TECH-06": {
    onCardScored(c, state, ctx) { if (!ctx.isDebuffed(c)) state.profit += c.rankVal >= 12 ? 40 : 15; }
  },
  "TECH-07": {
    onHandScored(state, ctx) { if (ctx.scoringCards?.length === 4) state.profit += 75; }
  },
  "TECH-10": {
    onCardScored(c, state, ctx) { if (!ctx.isDebuffed(c) && c.rankVal >= 11) state.profit += 15; }
  },
  "TECH-12": {
    onCardScored(c, state, ctx) {
      if (ctx.isDebuffed(c)) return;
      if (c.rankVal <= 5) state.mult += 5;
      else if (c.rankVal > 10) state.profit += 95;
    }
  },
  "TECH-13": {
    onCardScored(c, state, ctx) {
      if (!ctx.isDebuffed(c) && (c.rankVal <= 10 ? c.rankVal % 2 === 0 : c.rankVal === 12)) state.mult += 4;
    }
  },
  "TECH-14": {
    onHandScored(state, ctx) { if (ctx.handsPlayedThisRound === 0 && ctx.scoringCards?.length) state.mult += 10; }
  },
  "TECH-16": {
    onHandScored(state, ctx, i, h) { if (h?.scoringCards?.length === 3) state.mult += 20; }
  },
  "TECH-20": {
    onHandScored(state, ctx) { if (ctx.scoringCards?.length >= 2 && ctx.scoringCards?.length <= 4) state.mult += 16; }
  },
  "TECH-21": {
    onHandScored(state, ctx) { if (ctx.scoringCards?.length) state.mult += (ctx.techs?.length || 0) * 5; }
  },
  "TECH-25": {
    onCardScored(c, state, ctx) { if (!ctx.isDebuffed(c) && c.rankVal >= 11) { state.profit += 35; state.mult += 3; } }
  },
  "TECH-27": {
    onHandScored(state, ctx) {
      const cs = ctx.scoringCards || [];
      if (cs.length && new Set(cs.map((c) => c.rankVal)).size === cs.length) state.mult += 25;
    }
  },
  "TECH-30": {
    onHandScored(state, ctx) { if (ctx.handsLeft === 1) state.mult = Number((state.mult * 2.6).toFixed(2)); }
  },
  "TECH-31": {
    onHandScored(state, ctx) {
      const cs = ctx.scoringCards || [];
      if (cs.length && cs.every((c) => c.rankVal >= 7)) state.mult = Number((state.mult * 1.75).toFixed(2));
    }
  },
  "TECH-32": {
    onHandScored(state, ctx) { if (ctx.scoringCards?.length) state.mult = Number((state.mult * 2.0).toFixed(2)); }
  },
  "TECH-35": {
    onHandScored(state, ctx) {
      const cs = ctx.scoringCards || [];
      if (cs.length > 0 && cs.length <= 3) { state.profit += 90; state.mult = Number((state.mult * 1.75).toFixed(2)); }
    }
  },
  "TECH-36": {
    onHandScored(state, ctx) {
      const cs = ctx.scoringCards || [];
      if (cs.length && ctx.hasFlush(cs, cs.length)) state.mult = Number((state.mult * 2.5).toFixed(2));
    }
  },
  "TECH-38": {
    onHandScored(state, ctx) {
      const cs = ctx.scoringCards || [];
      if (new Set(cs.map((c) => c.suit?.id)).size >= 2) state.mult += 12;
    }
  }
};

// =========================================================================
// SECTION 2: HYDRATION HELPER
// Converts a Sequelize CardItem row into a plain object with hook metadata.
// =========================================================================
function hydrateTechnique(cardRow) {
  const plain = typeof cardRow.get === "function" ? cardRow.get({ plain: true }) : cardRow;
  return {
    id: plain.id,
    code: plain.code,
    name: plain.name,
    description: plain.description,
    price: plain.price,
    profitAdd: plain.profitAdd ?? 0,
    multAdd: plain.multAdd ?? 0,
    xMult: plain.xMult ?? 1,
    hasCustomHook: Boolean(HOOK_MAP[plain.code])
  };
}

module.exports = { HOOK_MAP, hydrateTechnique };
