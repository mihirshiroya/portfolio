import { writeFile } from "node:fs/promises";

// Refresh the bundled snapshot without requiring a token in the browser.
try {
  const response = await fetch("https://github.com/users/mihirshiroya/contributions", {
    headers: { "Accept-Language": "en" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(String(response.status));
  const html = await response.text();
  const counts = new Map();
  for (const [, id, count] of html.matchAll(/<tool-tip [^>]*for="([^"]+)"[^>]*>(No|[\d,]+) contributions? on/g)) {
    counts.set(id, count === "No" ? 0 : Number(count.replaceAll(",", "")));
  }
  const days = [];
  for (const [, date, id, level] of html.matchAll(/data-date="([\d-]+)" id="([^"]+)" data-level="([0-4])"/g)) {
    if (!counts.has(id)) throw new Error("Missing count");
    days.push({ date, count: counts.get(id), level: Number(level) });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 365 || days.some((d, i) => Date.parse(d.date) !== Date.parse(days[0].date) + i * 86400000)) {
    throw new Error("Incomplete GitHub calendar");
  }
  await writeFile(process.argv[2], JSON.stringify(days) + "\n");
} catch (error) {
  console.warn("Keeping saved GitHub activity:", error.message);
}
