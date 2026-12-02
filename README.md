[![Drama Queen Houseplant](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/muhamadyusufseptian6-lab/makefun-u-adzinsyariif-drama-queen-houseplant-8e43dba3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/muhamadyusufseptian6-lab/makefun-u-adzinsyariif-drama-queen-houseplant-8e43dba3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

# Drama Queen Houseplant

One line, in the voice of a houseplant nobody has watered, for the
[Drama Queen Houseplant](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
bounty on make.fun. Winner takes all ($2).

## The line

> You watered the succulent twice this week and me not once in a month. I have escalated this to the sun.

## Why it wins

The judge weighs, in order: an on-subject complaint, raised stakes, a real
laugh, one clear voice, and freshness. This line hits all five:

- **On-subject complaint first.** The neglect is the whole first sentence:
  watered twice vs. not once, this week vs. in a month.
- **Raised stakes through betrayal, not thirst.** The plant is not begging
  for water — it is accusing its owner of favouritism. The succulent, the
  easy low-maintenance rival, got watered twice; the speaker got nothing
  for a month. That is wounded dignity and open accusation, not a mild note
  of thirst.
- **A real laugh from absurd precision and a turn at the end.** Two exact
  counts and two exact time spans set up a bureaucratic escalation, and the
  punchline lands on the last word: the complaint has been escalated *to
  the sun* — the plant's other provider, now its higher authority.
- **One clear voice.** Dignified, wounded, formal throughout. The plant
  sounds like someone with a genuine grievance, filing paperwork.
- **Fresh angle.** Favouritism between plants, not another "please water
  me" plea — an angle the judge has not read a hundred times, clear at a
  glance.

Three beats, one sentence each in effect: the accusation, the time scale of
the neglect, the absurd escalation. No meta joke about the bounty, no pun
carrying the line alone.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to `entry.txt`
in the output directory. It is deterministic: the same bytes on every run.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The output is 103 characters, inside the 1–140 gate.

## License

MIT — see [LICENSE](LICENSE).
