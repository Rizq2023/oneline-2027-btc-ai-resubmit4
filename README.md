# IBIT Custody Call 2027

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/Rizq2023/oneline-2027-btc-ai-resubmit4/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/Rizq2023/oneline-2027-btc-ai-resubmit4/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

Entry for [One Line for 2027: Bitcoin and AI](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0) on make.fun.

## The call

AI agents cannot safely hold private keys, so in 2027 they will buy Bitcoin exposure the custody-free way: shares of the iShares Bitcoin Trust (IBIT) through broker APIs, instead of self-custody wallets. The program in this repo writes that one-line forecast to `/output/entry.txt`: IBIT holding 1M+ BTC by 31 Dec 2027, up from 712k today — wrong if it holds under 1M BTC that day.

## Why 712k

Live holdings, checked 11 Dec 2026: IBIT held 712,285 BTC on 10 Dec 2026 (Maketo, from the fund's own figures) and 711,065.31 BTC on 9 Dec 2026 (iShares holdings file, via BSC News). The 1M+ target needs +288k BTC (+40%) in about 13 months; IBIT already passed 800k BTC in April–May 2026, so the call is bold, not impossible.

## Run

```sh
node main.ts
```

It validates the line (one line, no extra whitespace, at most 200 characters — this one is 195), writes `/output/entry.txt`, and reads it back to confirm the contents match exactly.

Referral: https://make.fun/r/mpt45z64
