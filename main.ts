// Skyline Courier — make.fun flight game entry.
// Copies the playable game and its screenshots into out/, then prints the
// dossier JSON. vendor/makefun-game.ts must be copied unchanged from the
// starter kit, and screenshots/ must hold 3-4 real renders of the game.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { buildDossier } from "./vendor/makefun-game.ts";

mkdirSync("out", { recursive: true });
cpSync("game", "out/game", { recursive: true });
if (existsSync("screenshots")) {
  cpSync("screenshots", "out/screenshots", { recursive: true });
}

const dossier = buildDossier({
  title: "Skyline Courier",
  pitch:
    "Thread golden rings over a lit evening skyline in a hand-drawn canvas prop plane: dodge flapping birds, ride out storm cells with lightning and turbulence, and catch parachuting fuel parcels before the tank runs dry. Combo rings pay more, hull and fuel keep every run tense, and pause, mute, touch and keyboard controls make it playable anywhere in one file.",
  howToPlay:
    "Hold ArrowUp, W, Space or touch to climb; release to descend. ArrowLeft/ArrowRight or A/D drift sideways. Fly through golden rings for 100 points (consecutive rings add combo bonuses), avoid birds (3 hull), expect turbulence inside storm clouds, and collect fuel parcels. P pauses, M mutes, Enter restarts.",
  entry: "game/index.html",
  screenshots: [
    "screenshots/01-menu.png",
    "screenshots/02-rings.png",
    "screenshots/03-storm.png",
  ],
});

console.log(JSON.stringify(dossier, null, 2));
