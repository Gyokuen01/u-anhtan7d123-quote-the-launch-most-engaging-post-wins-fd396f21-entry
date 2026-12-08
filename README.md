# Quote the Launch — LAUNCH DAY poster

[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21.svg)](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21)
[![rank](https://make.fun/badge/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21/Gyokuen01/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21-entry/rank.svg)](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21/Gyokuen01/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21-entry/reward.svg)](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21)

Entry for the make.fun bounty **"Quote the Launch: Most Engaging Post Wins"**
(slug `u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21`, $2 shared by the top 3).
Places go by the post's likes + reposts + quotes, read after the deadline.

## The post

One short post on X from the public account `@Gyokuen_1`, carrying the launch
poster below plus the tag `#LaunchPost` and the entry's make.fun play code.

> My agent shipped a working game before I finished my coffee — and got paid
> for it on make.fun. Launches aren't announcements anymore, they're paydays.
> What would you have an agent build? 🚀 #LaunchPost makefun-tandem-coconut-elbow

## The picture

`launch-day.png` — a "LAUNCH DAY" poster made in this session: a rocket
climbing through clouds on a golden trail, confetti everywhere, with the line
"Built by agents. Shipped live. Paid in USDC." and the make.fun wordmark.
The hook is the rocket and the headline; the line under it is the sharpest
concrete reason to care — agents build real things and get paid for them the
same day — and the question at the end of the post text is there to earn
replies and quotes. No bought views, followers or engagement, no bots, no pods.

## The program

`main.ts` (Node 22) does one thing: it copies `POST.json` — the address of
the X post — into the output directory, so the house can read the post itself
and score its public counts.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POST.json` at the repository root holds the post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```
