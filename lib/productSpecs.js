function num(v) {
  if (v === "" || v == null) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/** Build "10–150 HP" / "7–10 Bar" / "24–110 CFM" style labels. */
export function formatUnitRange(min, max, unit) {
  const a = num(min);
  const b = num(max);
  if (a != null && b != null) {
    if (a === b) return `${a} ${unit}`;
    return `${a}–${b} ${unit}`;
  }
  if (a != null) return `${a}+ ${unit}`;
  if (b != null) return `Up to ${b} ${unit}`;
  return null;
}

function parseNumsFromSpec(raw) {
  return String(raw || "").match(/[\d.]+/g)?.map(Number) || [];
}

function rangeFromFieldsOrSpecs(product, minKey, maxKey, specKeys = []) {
  let min = num(product?.[minKey]);
  let max = num(product?.[maxKey]);
  if (min != null || max != null) return { min, max };

  const specs = product?.specs && typeof product.specs === "object" ? product.specs : {};
  for (const key of specKeys) {
    if (!specs[key]) continue;
    const nums = parseNumsFromSpec(specs[key]);
    if (nums.length >= 2) return { min: nums[0], max: nums[1] };
    if (nums.length === 1) return { min: nums[0], max: nums[0] };
  }
  return { min: null, max: null };
}

export function formatHpRange(product) {
  const { min, max } = rangeFromFieldsOrSpecs(product, "hp_min", "hp_max", [
    "Power Range (HP)",
    "Power (HP/kW)",
  ]);
  return formatUnitRange(min, max, "HP");
}

export function formatPressureRange(product) {
  const { min, max } = rangeFromFieldsOrSpecs(product, "pressure_bar_min", "pressure_bar_max", [
    "Working Pressure (Bar/PSI)",
    "Working Pressure (Bar)",
  ]);
  const label = formatUnitRange(min, max, "Bar");
  if (label) return label;
  const specs = product?.specs;
  if (specs?.["Working Pressure (Bar/PSI)"]) return String(specs["Working Pressure (Bar/PSI)"]);
  return null;
}

export function formatCfmRange(product) {
  const { min, max } = rangeFromFieldsOrSpecs(product, "cfm_min", "cfm_max", [
    "Air Delivery (CFM)",
  ]);
  const label = formatUnitRange(min, max, "CFM");
  if (label) return label;
  const specs = product?.specs;
  if (specs?.["Air Delivery (CFM)"]) return String(specs["Air Delivery (CFM)"]);
  return null;
}

export function buildPowerSpecFromRange(hpMin, hpMax) {
  return formatUnitRange(hpMin, hpMax, "HP");
}

export function extractKeySpecs(product) {
  const specs = product?.specs && typeof product.specs === "object" ? product.specs : {};
  const items = [];

  const power = formatHpRange(product);
  if (power) items.push({ label: "Power", value: power });

  const delivery = formatCfmRange(product);
  if (delivery) items.push({ label: "Delivery", value: delivery });

  const pressure = formatPressureRange(product);
  if (pressure) items.push({ label: "Pressure", value: pressure });

  if (items.length) return items.slice(0, 3);

  return Object.entries(specs)
    .filter(([k]) => !/^(Power|Air Delivery|Working Pressure)/i.test(k))
    .slice(0, 3)
    .map(([label, value]) => ({ label, value: String(value) }));
}

function overlaps(pMin, pMax, fMin, fMax) {
  if (!Number.isFinite(fMin) && !Number.isFinite(fMax)) return true;
  let min = pMin;
  let max = pMax;
  if (!Number.isFinite(min)) min = max;
  if (!Number.isFinite(max)) max = min;
  if (!Number.isFinite(min) || !Number.isFinite(max)) return true;
  if (Number.isFinite(fMin) && max < fMin) return false;
  if (Number.isFinite(fMax) && min > fMax) return false;
  return true;
}

export function matchesHpFilter(product, filterMin, filterMax) {
  const { min, max } = rangeFromFieldsOrSpecs(product, "hp_min", "hp_max", [
    "Power Range (HP)",
    "Power (HP/kW)",
  ]);
  return overlaps(min, max, num(filterMin), num(filterMax));
}

export function matchesCfmFilter(product, filterMin, filterMax) {
  const { min, max } = rangeFromFieldsOrSpecs(product, "cfm_min", "cfm_max", [
    "Air Delivery (CFM)",
  ]);
  return overlaps(min, max, num(filterMin), num(filterMax));
}

export function matchesPressureFilter(product, filterMin, filterMax) {
  const { min, max } = rangeFromFieldsOrSpecs(product, "pressure_bar_min", "pressure_bar_max", [
    "Working Pressure (Bar/PSI)",
    "Working Pressure (Bar)",
  ]);
  return overlaps(min, max, num(filterMin), num(filterMax));
}

/** Sync a labeled range into specs object (mutates). */
export function applyRangeToSpecs(specs, specKey, min, max, unit) {
  const label = formatUnitRange(min, max, unit);
  if (label) specs[specKey] = label;
  return label;
}
