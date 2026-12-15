/**
 * Airmake compressor sizing tables.
 * - SCREW: plant air @ 7 / 8 / 10 bar (m³/min)
 * - RECIP_STANDARD: workshop reciprocating (175 / 250 PSIG)
 * - RECIP_HIGH_PRESSURE: high-pressure reciprocating (375–1000 PSIG)
 */

export const CFM_PER_M3MIN = 35.315;
export const PSI_PER_BAR = 14.5038;

export const SCREW_MODELS = [
  { model: "AM-10", hp: 10, kw: 7.5, delivery: { 7: 1.2, 8: 1.1, 10: 0.95 } },
  { model: "AM-15", hp: 15, kw: 11, delivery: { 7: 1.65, 8: 1.5, 10: 1.3 } },
  { model: "AM-20", hp: 20, kw: 15, delivery: { 7: 2.5, 8: 2.3, 10: 2.1 } },
  { model: "AM-25", hp: 25, kw: 18.5, delivery: { 7: 3.2, 8: 3.0, 10: 2.7 } },
  { model: "AM-30", hp: 30, kw: 22, delivery: { 7: 3.8, 8: 3.6, 10: 3.2 } },
  { model: "AM-40", hp: 40, kw: 30, delivery: { 7: 5.3, 8: 5.0, 10: 4.5 } },
  { model: "AM-50", hp: 50, kw: 37, delivery: { 7: 6.8, 8: 6.2, 10: 5.6 } },
  { model: "AM-60", hp: 60, kw: 45, delivery: { 7: 7.4, 8: 7.0, 10: 6.2 } },
  { model: "AM-75", hp: 75, kw: 55, delivery: { 7: 10.0, 8: 9.6, 10: 8.5 } },
  { model: "AM-100", hp: 100, kw: 75, delivery: { 7: 13.4, 8: 12.6, 10: 11.2 } },
  { model: "AM-125", hp: 125, kw: 90, delivery: { 7: 16.2, 8: 15.0, 10: 13.8 } },
  { model: "AM-150", hp: 150, kw: 110, delivery: { 7: 21.0, 8: 19.8, 10: 17.4 } },
];

/** Standard reciprocating — piston displacement CFM @ max pressure. */
export const RECIP_STANDARD = [
  { model: "AM-5512", hp: 2, kw: 1.5, cylinders: 2, receiverL: 100, maxPsig: 175, maxKgCm2: 12.3, cfm: 7.6, m3min: 0.21 },
  { model: "AM-3412", hp: 3, kw: 2.2, cylinders: 2, receiverL: 160, maxPsig: 175, maxKgCm2: 12.3, cfm: 10.8, m3min: 0.305 },
  { model: "AM-4212", hp: 5, kw: 3.7, cylinders: 2, receiverL: 225, maxPsig: 175, maxKgCm2: 12.3, cfm: 17.32, m3min: 0.49 },
  { model: "AM-5312", hp: 7.5, kw: 5.5, cylinders: 2, receiverL: 250, maxPsig: 175, maxKgCm2: 12.3, cfm: 26.23, m3min: 0.74 },
  { model: "AM-5317", hp: 10, kw: 7.5, cylinders: 2, receiverL: 250, maxPsig: 250, maxKgCm2: 17.5, cfm: 26.23, m3min: 0.74 },
  { model: "AM-2612", hp: 10, kw: 7.5, cylinders: 2, receiverL: 300, maxPsig: 175, maxKgCm2: 12.3, cfm: 37.8, m3min: 1.07 },
  { model: "AM-7112", hp: 10, kw: 7.5, cylinders: 2, receiverL: 300, maxPsig: 175, maxKgCm2: 12.3, cfm: 40.0, m3min: 1.13 },
  { model: "AM-7112", hp: 12.5, kw: 9.3, cylinders: 2, receiverL: 300, maxPsig: 175, maxKgCm2: 12.3, cfm: 49.5, m3min: 1.4 },
  { model: "AM-7112", hp: 15, kw: 11, cylinders: 2, receiverL: 300, maxPsig: 175, maxKgCm2: 12.3, cfm: 55.0, m3min: 1.56 },
  { model: "AM-7117", hp: 12.5, kw: 9.3, cylinders: 2, receiverL: 300, maxPsig: 250, maxKgCm2: 17.5, cfm: 44.0, m3min: 1.245 },
  { model: "AM-1512", hp: 15, kw: 11, cylinders: 3, receiverL: 500, maxPsig: 175, maxKgCm2: 12.3, cfm: 63.5, m3min: 1.8 },
  { model: "AM-2012", hp: 20, kw: 15, cylinders: 3, receiverL: 500, maxPsig: 175, maxKgCm2: 12.3, cfm: 81.8, m3min: 2.31 },
  { model: "AM-2512", hp: 25, kw: 18.5, cylinders: 3, receiverL: 500, maxPsig: 175, maxKgCm2: 12.3, cfm: 99.0, m3min: 2.8 },
  { model: "AM-2517", hp: 25, kw: 18.5, cylinders: 3, receiverL: 500, maxPsig: 250, maxKgCm2: 17.5, cfm: 87.94, m3min: 2.49 },
  { model: "AM-3012", hp: 30, kw: 22, cylinders: 3, receiverL: 500, maxPsig: 175, maxKgCm2: 12.3, cfm: 110.0, m3min: 3.1 },
];

/** High-pressure reciprocating. */
export const RECIP_HIGH_PRESSURE = [
  { model: "AM-0335", hp: 3, kw: 2.2, cylinders: 2, receiverL: 150, maxPsig: 500, maxKgCm2: 35.15, cfm: 7.6, m3min: 0.21 },
  { model: "AM-7535", hp: 7.5, kw: 5.5, cylinders: 2, receiverL: 300, maxPsig: 500, maxKgCm2: 35.15, cfm: 24.0, m3min: 0.68 },
  { model: "AM-1035", hp: 10, kw: 7.5, cylinders: 2, receiverL: 300, maxPsig: 500, maxKgCm2: 35.15, cfm: 32.25, m3min: 0.92 },
  { model: "AM-1235", hp: 12.5, kw: 9.3, cylinders: 2, receiverL: 300, maxPsig: 500, maxKgCm2: 35.15, cfm: 36.36, m3min: 1.03 },
  { model: "AM-1535", hp: 15, kw: 11, cylinders: 3, receiverL: 500, maxPsig: 500, maxKgCm2: 35.15, cfm: 41.8, m3min: 1.18 },
  { model: "AM-1570", hp: 15, kw: 11, cylinders: 3, receiverL: 500, maxPsig: 1000, maxKgCm2: 70.3, cfm: 35.75, m3min: 1.01 },
  { model: "AM-2035", hp: 20, kw: 15, cylinders: 3, receiverL: 500, maxPsig: 500, maxKgCm2: 35.15, cfm: 49.5, m3min: 1.4 },
  { model: "AM-2042", hp: 20, kw: 15, cylinders: 3, receiverL: 500, maxPsig: 600, maxKgCm2: 42.15, cfm: 49.5, m3min: 1.4 },
  { model: "AM-2056", hp: 20, kw: 15, cylinders: 3, receiverL: 500, maxPsig: 800, maxKgCm2: 56.2, cfm: 49.5, m3min: 1.4 },
  { model: "AM-2070", hp: 20, kw: 15, cylinders: 3, receiverL: 500, maxPsig: 1000, maxKgCm2: 70.3, cfm: 48.0, m3min: 1.36 },
  { model: "AM-2035 DUPLEX", hp: 40, hpLabel: "20+20 HP", kw: 30, kwLabel: "15+15", cylinders: "3+3", receiverL: 500, maxPsig: 500, maxKgCm2: 35.15, cfm: 99.0, m3min: 2.8 },
  { model: "AM-2040WC", hp: 20, kw: 15, cylinders: 3, receiverL: 500, maxPsig: 575, maxKgCm2: 40.42, cfm: 57.5, m3min: 1.63 },
  { model: "AM-1525", hp: 15, kw: 11, cylinders: 3, receiverL: 500, maxPsig: 375, maxKgCm2: 25.0, cfm: 55.0, m3min: 1.56 },
  { model: "AM-2025", hp: 20, kw: 15, cylinders: 3, receiverL: 500, maxPsig: 375, maxKgCm2: 25.0, cfm: 68.0, m3min: 1.93 },
  { model: "AM-2025 DUPLEX", hp: 40, hpLabel: "20+20 HP", kw: 30, kwLabel: "15+15", cylinders: "3+3", receiverL: 500, maxPsig: 375, maxKgCm2: 25.0, cfm: 136.0, m3min: 3.86 },
  { model: "AM-2030", hp: 20, kw: 15, cylinders: 3, receiverL: 500, maxPsig: 425, maxKgCm2: 30.0, cfm: 68.0, m3min: 1.926 },
  { model: "AM-2530", hp: 25, kw: 18, cylinders: 3, receiverL: 500, maxPsig: 425, maxKgCm2: 30.0, cfm: 85.0, m3min: 2.407 },
];

export function pressureColumnBar(bar) {
  if (bar <= 7.5) return 7;
  if (bar <= 9) return 8;
  return 10;
}

export function cfmToM3Min(cfm) {
  return cfm / CFM_PER_M3MIN;
}

export function m3MinToCfm(m3) {
  return m3 * CFM_PER_M3MIN;
}

export function barToPsig(bar) {
  return bar * PSI_PER_BAR;
}

function emptyResult(partial = {}) {
  return {
    ok: false,
    type: "Enter air delivery",
    hpLabel: "—",
    model: null,
    kw: null,
    matchedCfm: 0,
    ...partial,
  };
}

function recommendScrew({ cfm, bar, duty }) {
  if (bar > 16) {
    return emptyResult({
      type: "High-Pressure Reciprocating / Booster",
      hpLabel: "See HP recip table",
      matchedCfm: Math.round(cfm),
      note: "Plant screw packages top out near 10–16 bar. Switch to Reciprocating (High Pressure) for higher PSIG.",
      family: "screw",
    });
  }

  const col = pressureColumnBar(bar);
  const needM3 = cfmToM3Min(cfm);
  let matchIndex = SCREW_MODELS.findIndex((m) => m.delivery[col] >= needM3);

  if (matchIndex === -1) {
    const largest = SCREW_MODELS[SCREW_MODELS.length - 1];
    return emptyResult({
      type: "Multi-compressor / custom package",
      hpLabel: `${largest.hp}+ HP`,
      model: largest.model,
      kw: largest.kw,
      matchedCfm: Math.round(cfm),
      pressureCol: col,
      note: `Above ${largest.model} screw table — multi-unit package needed.`,
      family: "screw",
    });
  }

  const match = SCREW_MODELS[matchIndex];
  const capacity = match.delivery[col];
  const utilization = needM3 / capacity;
  let recommend = match;

  if (duty === "continuous" && utilization > 0.92 && matchIndex < SCREW_MODELS.length - 1) {
    recommend = SCREW_MODELS[matchIndex + 1];
  }

  const useVsd = duty === "variable" || (duty === "continuous" && recommend.hp >= 30);

  return {
    ok: true,
    type: useVsd ? "Rotary Screw (VSD)" : "Rotary Screw (Fixed Speed)",
    hpLabel: `${recommend.hp} HP`,
    hp: recommend.hp,
    model: recommend.model,
    kw: recommend.kw,
    matchedCfm: Math.round(m3MinToCfm(recommend.delivery[col])),
    capacityM3: recommend.delivery[col],
    pressureCol: col,
    utilization: Math.round(utilization * 100),
    family: "screw",
    note:
      recommend.model !== match.model
        ? `Sized up to ${recommend.model} for continuous headroom at ${col} bar.`
        : `Matches ${recommend.model} at ${col} bar (${recommend.delivery[col]} m³/min).`,
  };
}

function recommendRecip({ cfm, bar, table, typeLabel }) {
  const needPsig = barToPsig(bar);
  // kg/cm² ≈ bar for industrial tables (1 bar ≈ 1.0197 kg/cm²)
  const needKg = bar * 1.0197;

  const candidates = table
    .filter(
      (m) =>
        (m.maxPsig + 1 >= needPsig || m.maxKgCm2 + 0.15 >= needKg) &&
        m.cfm + 0.01 >= cfm
    )
    .sort((a, b) => a.cfm - b.cfm || a.hp - b.hp);

  if (!candidates.length) {
    const maxCfm = Math.max(...table.map((m) => m.cfm));
    const maxPsig = Math.max(...table.map((m) => m.maxPsig));
    if (needPsig > maxPsig) {
      return emptyResult({
        type: typeLabel,
        hpLabel: "Custom",
        matchedCfm: Math.round(cfm),
        note: `Required ~${Math.round(needPsig)} PSIG exceeds this reciprocating range (max ${maxPsig} PSIG).`,
        family: "reciprocating",
      });
    }
    return emptyResult({
      type: typeLabel,
      hpLabel: "Custom / duplex",
      matchedCfm: Math.round(cfm),
      note: `Flow ~${Math.round(cfm)} CFM is above this table (max ~${maxCfm} CFM). Consider duplex or screw.`,
      family: "reciprocating",
    });
  }

  const recommend = candidates[0];
  const hpLabel = recommend.hpLabel || `${recommend.hp} HP`;

  return {
    ok: true,
    type: typeLabel,
    hpLabel,
    hp: recommend.hp,
    model: recommend.model,
    kw: recommend.kw,
    kwLabel: recommend.kwLabel || null,
    matchedCfm: recommend.cfm,
    maxPsig: recommend.maxPsig,
    maxKgCm2: recommend.maxKgCm2,
    receiverL: recommend.receiverL,
    cylinders: recommend.cylinders,
    family: "reciprocating",
    note: `${recommend.model} · ${recommend.cfm} CFM piston displacement · max ${recommend.maxPsig} PSIG (${recommend.maxKgCm2} kg/cm²) · ${recommend.receiverL} L receiver.`,
  };
}

/**
 * @param {{ cfm: number, bar: number, duty?: string, family?: 'auto'|'screw'|'reciprocating'|'recip-hp' }} opts
 */
export function recommendFromTable({
  cfm,
  bar,
  duty = "continuous",
  family = "auto",
}) {
  if (!cfm || cfm <= 0) return emptyResult();

  let resolved = family;
  if (family === "auto") {
    // High pressure → HP reciprocating; intermittent / modest flow → standard recip; else screw
    if (bar > 18) resolved = "recip-hp";
    else if (duty === "intermittent" || (cfm <= 110 && bar <= 17.5 && duty !== "variable"))
      resolved = "reciprocating";
    else resolved = "screw";
  }

  if (resolved === "recip-hp") {
    return recommendRecip({
      cfm,
      bar,
      table: RECIP_HIGH_PRESSURE,
      typeLabel: "Reciprocating (High Pressure)",
    });
  }

  if (resolved === "reciprocating") {
    return recommendRecip({
      cfm,
      bar,
      table: RECIP_STANDARD,
      typeLabel: "Reciprocating Air Compressor",
    });
  }

  return recommendScrew({ cfm, bar, duty });
}
