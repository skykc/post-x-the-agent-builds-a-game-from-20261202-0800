# The agent builds a game from one prompt

[![post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/skykc/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/skykc/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

Entry for make.fun's **"The agent builds a game from one prompt"** bounty ($100 in USDC, top 50):
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800

## The video

`agent-builds-a-game-0202.mp4` — 41 seconds, 1920×1080, 30 fps (the mp4 is not
committed to this repo; see `~/workspace/your_files/agent-builds-a-game-0202.mp4`
for the posting copy). Three acts, English voiceover:

1. **The prompt** (0–8 s) — one message typed late at night: *"Build me a
   tiny browser game where I dodge blocks and jump over them."*
2. **The agent working** (8–22 s) — the agent writes `game.html` line by
   line while I watch. I didn't touch a thing.
3. **It actually plays** (22–37 s) — the finished game, DODGE DASH, really
   being played: the little orange square jumps the blocks, the score climbs
   0 → 1 → 2 → 3 → 4 → 6 → 7 → 8. It works.

The video ends (37–41 s) with make.fun's official referral end card from
the press pack (`https://make.fun/press/manifest.json`, used as-is) carrying
my referral code **6en97dxm** (https://make.fun/r/6en97dxm). The make.fun
brand badge runs from the first frame until the card comes in.

The game itself is `game.html` in this repo: one file, one mechanic — jump
the incoming blocks (Space / click / tap). It is deterministic (the whole
game state is a pure function of time `?t=`), so the gameplay in the video
is the game itself, frame for frame: the renderer in `assets/render_frames.py`
is a faithful port of the game's own draw code, and its scores match the
game's JavaScript exactly (0, 0, 0, 1, 2, 3, 4, 6, 7, 8 at the sampled
times). Open it in any browser and play — press a key to take control from
the auto-player.

## The post (X, @qoricu99, direct post, native video)

Play code for this edition: **makefun-scale-arena-flask**
(verified via `makefun check --play-code 0`; codes 1–3:
`makefun-fennel-panther-donut`, `makefun-hobby-toboggan-wave`,
`makefun-marmot-brownie-veranda`).

Post this text verbatim with the video attached:

```
I gave my AI agent one prompt — "build me a tiny browser game where I dodge blocks" — and it just... built it. I jump, I dodge, the score climbs. It actually plays. It works.

Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800

makefun-scale-arena-flask

Reply with the game you'd ask an agent to build.
```

How to post:

1. Open X as @qoricu99 (public account, posts not protected).
2. New post, attach `agent-builds-a-game-0202.mp4` as a native video (not a link,
   not a GIF).
3. Paste the text above exactly — including the play code line on its own.
4. Post. Copy the post's address (Share → Copy link) and put it in
   `POST.json` as `{"url": "https://x.com/qoricu99/status/<id>"}`.
5. Keep the post up and public until the results are out (due 17 Dec 2026).

## Files

- `main.ts` — Node 22, stdlib only, no network. Copies `POST.json` to
  `/output` (paths relative to the script / `MAKEFUN_*` env, never the cwd;
  the output directory itself is never deleted, only its contents), then
  validates the copied JSON and the shape of its url.
- `POST.json` — placeholder until Risma posts; replace with the real post URL.
- `game.html` — the tiny game the video is about (DODGE DASH).
- `assets/` — video stills, TTS segments, the official referral card +
  brand badge, the JetBrains Mono Bold font used for the referral code,
  and `render_frames.py` (the faithful port of the game's draw code).
