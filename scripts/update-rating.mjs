// Holt Gesamtnote und Anzahl der Google-Bewertungen über die Places API (New)
// und schreibt sie in reviews.json. Die Bewertungstexte bleiben unverändert.
import { readFile, writeFile } from "node:fs/promises";

const key = process.env.GOOGLE_PLACES_API_KEY;
const placeId = process.env.PLACE_ID;
const jsonPath = process.env.JSON_PATH || "reviews.json";

if (!key || !placeId) {
  console.error("Fehlt: GOOGLE_PLACES_API_KEY (Secret) oder PLACE_ID (Variable).");
  process.exit(1);
}

const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
  headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount" },
});
if (!res.ok) {
  console.error(`Google-API-Fehler ${res.status}: ${await res.text()}`);
  process.exit(1);
}
const place = await res.json();
if (typeof place.rating !== "number" || typeof place.userRatingCount !== "number") {
  console.error("Unerwartete Antwort von Google, reviews.json bleibt unverändert:", JSON.stringify(place));
  process.exit(1);
}

const data = JSON.parse(await readFile(jsonPath, "utf8"));
const before = `${data.rating}/${data.total}`;
data.rating = place.rating;
data.total = place.userRatingCount;
const after = `${data.rating}/${data.total}`;

if (before === after) {
  console.log(`Keine Änderung (${after}).`);
} else {
  await writeFile(jsonPath, JSON.stringify(data, null, 2) + "\n");
  console.log(`Aktualisiert: ${before} -> ${after}`);
}
