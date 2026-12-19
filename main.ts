// Luxury Vanilla Coffee Room Scent Recipe — judged-artifact entry.
// Gate: /output/entry.txt, UTF-8, 1..800 chars. Judge order: valid recipe >
// balanced luxury aroma > exact reproducible quantities > originality >
// room-only safety + vivid description. Length alone does not count.
//
// Drafts/variants weighed (all ordinary kitchen ingredients, no solvents):
//  1. Ground coffee + vanilla extract simmer: obvious, bitter, coffee shouts.
//  2. Coffee grounds + vanilla sugar in a dry bowl: weak, dusty, short-lived.
//  3. Espresso + milk + vanilla: spoils, reads as a drink, not a room scent.
//  4. Whole beans + vanilla pod simmer: slower release, rounder, less bitter.
//  5. + cinnamon stick: cosy but generic café-candle, spice can dominate.
//  6. + clove: medicinal at any useful dose; rejected for balance.
//  7. + cocoa powder: muddy water, gritty; cocoa nibs give depth cleanly.
//  8. + orange peel: bright top note lifts vanilla; pith must be excluded.
//
const ENTRY = `Velvet Espresso Vanilla (room scent only—never skin or drinking; no flammable solvents)
750 ml water; 18 g whole coffee beans, lightly cracked; 1 split vanilla pod, scraped (or 10 ml extract); 6 g cocoa nibs; 2 orange-peel strips (6×2 cm, no pith); 1 cracked cardamom pod; 5 g dark brown sugar; 0.5 g salt.
1. Add all but extract to a 1-litre pan, pod seeds and pod included.
2. Barely simmer at 75–80°C, lid ajar, 25 minutes; never boil, top water back to 750 ml.
3. Off heat stir in extract if using; rest 5 minutes, then set pan in room or pour into heatproof bowl.
Scent: espresso crema folded into vanilla custard, cocoa deepening below, orange-cardamom brightening the edges—plush and balanced, neither note shouting. Refresh next day: +250 ml water, 10 minutes at 75°C; then discard.
`;
//
//  9. + green cardamom, one pod only: perfumed lift, original vs cinnamon.
// 10. + dark brown sugar 5 g: caramelises the vanilla edge without sweetness.
// 11. + salt 0.5 g: tiny mineral accent, keeps the aroma from tasting flat.
// 12. Vanilla extract boiled from the start: alcohol flash, aroma lost early;
//     extract therefore goes in off the heat, pod may simmer.
// 13. Rolling boil: harsh, acrid coffee; 75–80°C bare simmer chosen instead.
// 14. Coconut flakes / toasted rice carriers: greasy or cereal notes intrude.
// 15. Black-tea base: tannic, competes with coffee; rejected.
// 16. Reed diffuser in oil: slow, spill-prone, weaker throw than warm water.
// 17. Final balance check: 18 g cracked beans vs one whole pod keeps coffee
//     and vanilla level; nibs/cardamom/orange stay supporting notes only.
// 18. Reuse line (refresh once, then discard) adds reproducibility + safety
//     without spending characters on generic luxury adjectives.
//
// Deterministic: one fixed text, no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 800 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt gate: ${chars} chars, need 1..800 non-blank`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${chars} chars`);
