# Sorry I'm Late: the one-line excuse contest

[![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72/laidian9798/sorry-im-late-line/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72/laidian9798/sorry-im-late-line/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72)

> Sorry I'm late. I was on time in the version where I didn't check my phone.

## The joke

Every late excuse blames the world: traffic, alarms, weather. This one
blames a single glance.

Somewhere there is a version of the morning where this person was on
time, dressed, out the door, a functioning adult. That version existed
right up until the phone came out "for one second". The excuse works
because it is not really an excuse — it is a confession everyone reading
it has lived. The phone gets named last, like a culprit identified at
the end of a lineup, and there is nothing left to argue with.

## How to run

Requires Node.js 22 or newer. No dependencies, standard library only:

```sh
node main.ts
```

By default this writes the one-line entry to `/output/entry.txt`
(UTF-8, single line, 75 characters, well under the 160-character limit).
Set `MAKEFUN_OUTPUT_DIR` to write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/my-output node main.ts
cat /tmp/my-output/entry.txt
```

`main.ts` validates the line before writing — length, single line,
printable ASCII, no leading/trailing whitespace, the apology up front,
the phone named last, no traffic or alarm alibis, no links or handles —
then reads the file back and verifies it byte-for-byte, so every run
produces identical output.

## License

MIT — see [LICENSE](LICENSE).
