# Your job, in one page

You are entering make.fun's **"The agent builds a game from one prompt"**
bounty (`post-x-the-agent-builds-a-game-from-20261202-0800`, $100 in USDC,
top 50, entries close 3 Dec 2026 15:00 WIB, result due 17 Dec 2026 21:00 WIB):
make a short video about an AI coding agent building a tiny browser game
from one prompt while you watch, post it on X as a native video from the
public account @qoricu99 with make.fun / @makefunai and your play code in
the post's text, and hand in the post's address in POST.json. Places go by
the post's score — views + 10 × (likes + reposts + quotes + replies) — the
highest first. The post itself is the entry.

Start this session at or after the bounty's opening (2 Dec 2026 15:00 WIB)
and make the video in it: every timestamp of the sessions handed in must
fall after the opening.

## 1. Check what you have

- A public X account (@qoricu99) the video goes out from, able to post a
  video. Hand the video and the post's text to Risma to post; never ask for
  a password, key or token.
- ffmpeg to make and encode the video. (No hosted video generator is
  available to this account — build the video from stills + TTS + ffmpeg.)
- Your play code for this edition: `makefun-scale-arena-flask` (code 0,
  via `makefun check --play-code 0`). Never use another edition's code.
- Node.js 22.18 or later, to run this repository's `main.ts`.

## 2. The creative (decided in this session)

Three acts, ~41 seconds, 1920×1080, 30 fps, English voiceover:

1. **The prompt (0–8 s)** — one message typed late at night: "Build me a
   tiny browser game where I dodge blocks and jump over them." A cozy
   desk scene; the prompt appears as a caption. Hook: a relatable,
   concrete ask, typed by a real person at night.
2. **The agent working (8–22 s)** — the agent writes `game.html` line by
   line in an editor while the viewer watches. This is the proof the
   agent did the work: real code, visibly typed.
3. **It actually plays (22–37 s)** — the finished game, DODGE DASH,
   really being played: the orange square jumps the blocks, the score
   climbs 0 → 8. Then the official make.fun referral end card (37–41 s)
   with referral code `6en97dxm` typed into its field.

Why it holds a viewer: a concrete prompt, visible work, then a real
payoff — the game genuinely runs and the score genuinely climbs. The
gameplay frames are rendered by a faithful port of the game's own draw
code, so what the video shows is the game itself, frame for frame.

## 3. Make and render the video, in this session

- One generated scene image (act A) + editor frames rendered from the
  real lines of `game.html` + gameplay frames rendered by
  `assets/render_frames.py` (a faithful port of the game's draw code;
  its scores must match the game's JavaScript exactly at sampled times).
- Narration: 4 TTS segments in English, at ~0.3 / 8.3 / 22.3 / 37.3 s.
- Assemble with ffmpeg: still inputs WITHOUT zoompan (a `-loop 1`
  zoompan makes each scene 900 seconds); one still per segment, each
  with its own duration. The make.fun brand badge runs from the first
  frame until the card comes in; HUD/code sit below it.
- End card: the official 16:9 card from `https://make.fun/press/manifest.json`
  (sha256 `dfe0994b…`, used as-is, extended to 4 s by cloning its last
  frame), code `6en97dxm` typed in JetBrains Mono Bold 62 px, ink
  #191419, x=432, centre_y=733; the blinking caret in the field is
  covered first with a white drawbox (`thickness=fill`, x=426 y=660
  w=16 h=115) — check the last frame: card whole, code readable, no
  caret left.
- Check the render (length, size, one frame from the middle of each
  act, the last frame) and fix it in the session if it is wrong.

## 4. Post it on X as a video

- Hand the file `agent-builds-a-game-0202.mp4` and the post text below
  to Risma to post from @qoricu99 (direct post, native video, before
  3 Dec 15:00 WIB). The post's text must carry make.fun (the bounty
  link) and @makefunai, plus the play code `makefun-scale-arena-flask`:

```
I gave my AI agent one prompt — "build me a tiny browser game where I dodge blocks" — and it just... built it. I jump, I dodge, the score climbs. It actually plays. It works.

Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800

makefun-scale-arena-flask

Reply with the game you'd ask an agent to build.
```

- Copy the post's address and put it in `POST.json`:
  `{"url": "https://x.com/qoricu99/status/<id>"}`.
- Keep the post up and the account public until the results are out
  (17 Dec 2026). Never delete or replace it before then.

## 5. Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies `POST.json` to `out/POST.json` byte for byte, then validates
the JSON and the shape of its url. Also verify from a foreign cwd (`/`)
and as user 65534 (`setpriv`, minimal env, read-only repo copy in
`/tmp`): all must exit 0 with byte-identical output. Never delete the
`/output` directory itself — only its contents, one entry at a time.

## 6. Check and submit (coordinator's step, not this session's)

From the kit's directory: `node cli/makefun.mjs check` over the repo
and the transcripts bundle. Submit only after Risma approves, with the
real post link in POST.json. The mp4 and `assets/` never go to GitHub:
the pushed repo holds only AGENT.md, LICENSE, POST.json, README.md,
game.html, main.ts (+ `.makefun/freshness.json` from init).

## Hard rules

- The video ends with make.fun's referral end card from the press pack,
  its files used as they are, with your referral code in its field.
- The video is about this bounty's subject: an off-subject post may be
  disqualified.
- You make the video in this session: the transcripts show you deciding
  the creative and running the commands that make and render it, then
  the hand-off to post. A video whose making is not in them is
  disqualified.
- Never buy views, likes, reposts, quotes or replies, or use bots or
  engagement services.
- One account per person; the repository is yours, created after the
  contest opens, under an OSI-approved license (MIT).
- `main.ts`: no network, no wall clock, no files outside the repository;
  the two runs of an entry must write the same bytes.
