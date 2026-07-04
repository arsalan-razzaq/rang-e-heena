export function formatPKR(value) {
  const amount = Number(value || 0);
  if (Number.isNaN(amount)) {
    return "PKR 0";
  }

  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
