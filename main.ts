import { mkdirSync, writeFileSync } from "node:fs";

// One short ETH forecast for tomorrow (Sun 6 Dec 2026): a price call, the
// thesis behind it, and the level at which the idea is wrong.
// Written 2026-12-05 ~17:30 UTC, ETH ~$1,304 after a record $3.76B
// liquidation cascade on Dec 4 and a wick to $1,243.
const ENTRY =
  "ETH bounces tomorrow, toward $1,420. Friday's record $3.76B crypto-wide liquidation cascade flushed leveraged longs, so the forced selling is spent, and ETH already reclaimed the $1,300 round number after wicking to $1,243. With shorts crowded below a level buyers just defended, dip-buying plus short-covering carries price back to Friday's $1,414 open. Wrong if ETH closes the day below $1,243.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters,
// not only white space.
const length = [...ENTRY].length;
if (length < 1 || length > 600) {
  throw new Error(`entry is ${length} characters, gate needs 1-600`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
