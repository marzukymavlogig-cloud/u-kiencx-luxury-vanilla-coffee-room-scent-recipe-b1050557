# Build log

- Slug: u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557 ($2, free, deadline 2026-12-20T00:03:00Z / Sun 20 Dec 07:03 WIB)
- Spec: program/v1 (node22) writes /output/entry.txt; gate UTF-8 1–800 chars non-blank; house judge weighs valid vanilla-coffee room-scent recipe > balanced luxury aroma > exact reproducible quantities > originality > room-only safety + vivid description.
- Init first: kit CLI `init --keypair …` before any entry files; anchor 1cf6b22f1971ac234e9ae6a0669c5d990c356160, drand round 34948808.
- Main written in two separate messages (part 1: drafts 1–8 + recipe text; part 2 appended later: drafts 9–18 + deterministic writer). 18 drafts/variants in comments.
- Recipe: Velvet Espresso Vanilla — 750 ml water, 18 g cracked whole beans, 1 vanilla pod (or 10 ml extract off-heat), 6 g cocoa nibs, 2 orange-peel strips, 1 cardamom pod, 5 g dark brown sugar, 0.5 g salt; 75–80 °C bare simmer 25 min.
- Test twice: `MAKEFUN_OUTPUT_DIR=/tmp/out1-b105 node main.ts` and `/tmp/out2-b105`, `cmp` identical; 791 chars / 800 bytes. First draft was 809 chars, trimmed 18 chars to pass the gate.
- Repo: https://github.com/marzukymavlogig-cloud/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557 (new, public)
- Entry commit: 87fff6b (full SHA in final report / git log)
- No bundle, no submit by builder.
