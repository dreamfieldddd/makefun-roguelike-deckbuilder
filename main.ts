// Emberfall — Ashes of the Ninth Bell
// Entry point for the make.fun roguelike deckbuilder bounty.
// The game is a single self-contained static page (game/index.html, no
// external assets). Running this file stages it into out/ together with
// the screenshots, and prints a small JSON manifest. Deterministic:
// the same repository always produces the same out/.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gameHtml = join(root, "game", "index.html");
const shotsDir = join(root, "screenshots");
const outDir = join(root, "out");

if (!existsSync(gameHtml)) {
  console.error("game/index.html is missing");
  process.exit(1);
}

mkdirSync(join(outDir, "screenshots"), { recursive: true });
cpSync(gameHtml, join(outDir, "index.html"));

const screenshots: string[] = [];
if (existsSync(shotsDir)) {
  for (const name of readdirSync(shotsDir).sort()) {
    if (/\.(png|jpe?g|webp)$/i.test(name)) {
      cpSync(join(shotsDir, name), join(outDir, "screenshots", name));
      screenshots.push(`screenshots/${name}`);
    }
  }
}

const html = readFileSync(gameHtml, "utf8");
const manifest = {
  title: "Emberfall — Ashes of the Ninth Bell",
  genre: "roguelike deckbuilder",
  play: "out/index.html",
  source: "game/index.html",
  bytes: statSync(gameHtml).size,
  screenshots,
  features: [
    "seeded branching map (12 floors + boss)",
    "turn-based card combat: energy, hand/draw/discard/exhaust, enemy intents",
    "30-card pool with upgrades, rewards, shop, rest, events, relics, potions",
    "elite fights and a final boss, win/lose screens, score",
    "keyboard + mouse, WebAudio sound with mute, zero external assets",
  ],
  selfContained: !/https?:\/\//.test(html.replace(/<!--[\s\S]*?-->/g, "")),
};
writeFileSync(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(JSON.stringify(manifest, null, 2));
