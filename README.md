# btc-prediction-dec6 — Bitcoin price forecast for the Sunday 6 December close

[![make.fun · u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/Urdemonlord/btc-prediction-dec6/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/Urdemonlord/btc-prediction-dec6/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

One short Bitcoin price forecast for the close of the day after entries
close. `main.ts` writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(253 code points, inside the 1-280 limit), deterministically.

## The forecast

```
$54,800 at the Sunday 6 December close. Bitcoin flushed 12% to $52,200, wiping leverage down to a $50,732 low. Oversold bounces retrace half the $58,900-$50,700 drop, which lands at $54,800. Wrong if the daily close breaks $50,700; then $48,000 is next.
```

Evidence and judgment in `JUDGMENT.md`: live prices from CoinGecko,
Kraken and Coinbase, fetched 3 Dec 2026 ~21:50 WIB.

## Files

- `main.ts` — the entrypoint, writes `entry.txt`.
- `JUDGMENT.md` — the candidate numbers, pairwise judgment, and price evidence.
