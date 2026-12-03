import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Bitcoin forecast for the close of Sunday 6 December 2026, the day
// after entries close (Sat 5 Dec 21:20 WIB). See JUDGMENT.md for the
// evidence: BTC flushed ~12% to ~$52,200 on 3 Dec, 24h low $50,732, prior
// daily close $58,890. The call is the 50% retracement of that drop
// ((58,890 + 50,732) / 2 = 54,811), rounded to $54,800, with invalidation
// on a daily close below $50,700 and $48,000 as the next stop.
const forecast =
  "$54,800 at the Sunday 6 December close. Bitcoin flushed 12% to $52,200, wiping leverage down to a $50,732 low. Oversold bounces retrace half the $58,900-$50,700 drop, which lands at $54,800. Wrong if the daily close breaks $50,700; then $48,000 is next.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard: the entry must be 1-280 code points, or the run fails loudly.
const n = [...forecast].length;
if (n < 1 || n > 280) {
  console.error(`forecast must be 1-280 code points, got ${n}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast, "utf8");
