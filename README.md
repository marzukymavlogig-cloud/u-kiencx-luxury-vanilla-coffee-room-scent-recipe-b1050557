# Velvet Espresso Vanilla — Luxury Vanilla Coffee Room Scent Recipe

![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue)
![gate](https://img.shields.io/badge/gate-791%2F800%20chars-green)
![deterministic](https://img.shields.io/badge/output-deterministic-orange)

Entry for the make.fun bounty
[u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557)
($2, deadline Sun 20 Dec 2026 07:03 WIB).

`main.ts` (node22, no dependencies, no network) writes one fixed English
recipe to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`):
cracked whole coffee beans and a split vanilla pod barely simmered at
75–80 °C with cocoa nibs, orange peel, cardamom, dark brown sugar and a
pinch of salt — exact quantities, three steps, a vivid scent description,
room-only, no skin application, no flammable solvents.

18 drafts/variants and why each lost are recorded as comments in `main.ts`.

## Test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
cmp /tmp/out1/entry.txt /tmp/out2/entry.txt   # identical, 791 chars / 800 bytes
```
