/** Generate a short unique ID */
export const uid = () => Math.random().toString(36).slice(2, 9);

/** Format a YYYY-MM-DD date string to "Sep 14, 2025" */
export const fmtDate = (d) =>
  new Date(d + "T00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

/** Format a price: 0 → "Free", otherwise "$299" */
export const fmtPrice = (p) => (p === 0 ? "Free" : `$${p}`);
