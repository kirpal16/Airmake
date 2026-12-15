export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function absoluteUrl(path = "/") {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.airmake.in";
  if (!path) return base;
  return `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatPhoneDisplay(label) {
  return label;
}

export function truncate(str = "", max = 160) {
  if (str.length <= max) return str;
  return `${str.slice(0, max - 1).trim()}…`;
}

export function safeJsonParse(value, fallback) {
  try {
    if (typeof value === "object" && value !== null) return value;
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function toCsv(rows, headers) {
  const escape = (v) => {
    const s = v == null ? "" : String(v);
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => escape(row[h])).join(","));
  }
  return lines.join("\n");
}
