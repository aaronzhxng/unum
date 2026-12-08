# Talking-head explainers

How on-camera explainers like Tony Vanderhoef's or Mo Bitar's are built, and
how `talk.mjs` makes ours. These run from 60 seconds to about two and a half
minutes (TikTok, Reels and Shorts all allow up to 3), with you in front of
the bookshelf. Photos, bill text, votes and callouts cut in and pop up as
you talk.

## The structure

Nearly every good one follows the same shape. Times are for a 75-second
video, about 200 to 230 words at a natural talking pace.

| Part | Time | What it does | Ours |
|---|---|---|---|
| Hook | 0–3s | One line that says why to keep watching. Lead with the surprising number or twist, and put it on screen as a callout. | "Let's talk about Congress's Epstein bill. Congress just voted 419 to 4 on a second Epstein files bill." |
| Promise | 3–5s | Tell them what they'll get. | Folded into the hook: "Let's talk about…" tells them what's coming |
| Context | 5–20s | Just enough background to follow along, usually over a cutaway. | The 2025 law and its 30-day deadline |
| The substance | 20–55s | Three or four plain points, one idea per beat, each with its own visual. | Who can sue, no privileges, unredacted access, penalties |
| Both sides | 55–62s | What supporters and critics say, attributed, side by side. Leave it out when nobody really opposes the bill. | None for H.R. 185 (it passed 419–4); for BAAJA, supporters vs. environmental groups and the Democratic split |
| The vote and what's next | 62–72s | The numbers and the next step. Viewers like knowing where it stands. | 419–4, unanimous consent, 10 days to sign |
| Sign-off | last 3–5s | One line and the end card. | "We explain bills like this every week." |

## The system: what keeps people watching

- **Something changes every 2 to 4 seconds.** This can be a jump cut with a
  punch-in, a callout, a cutaway, or a caption word lighting up. Don't stay
  on one picture for more than about 6 seconds.
- **No dead air.** Editors cut every breath and restart. `talk.mjs` cuts any
  pause longer than 0.4 seconds (`CUT=`), so you can pause, restart a
  sentence, and keep going in the same clip.
- **Punch in on every cut.** Alternating a wide and a tight frame hides the
  jump. This is done for you, at every cut and every new beat.
- **Show it while you say it.** When you name a number, a document or a
  place, it appears on the word you say it on (`at: "419"`). Photos and
  documents sit in the top half of the screen while you stay in the bottom
  half (`split`), or take over the whole screen while you keep talking
  (`full`).
- **Quote the source.** A line of actual bill text with the key words
  highlighted (the `doc` card) is what makes an explainer trustworthy rather
  than an opinion.
- **Captions always on.** Most people watch muted. They're word by word,
  with the current word highlighted, as in our narrated videos.
- **Talk to one person.** Look into the lens and speak like you're
  explaining it to a friend across a table, not reading.

Our rules on top of that: take every fact from Congress.gov, the bill text
or the roll call. Put any claim either side makes in their mouth
("Supporters say…"), and never present it as fact. Keep the wording as plain
and nonpartisan as the newsletter's.

## Recording

- **Phone vertical, at eye level, on a stand.** Shoot 1080 × 1920 or larger
  at 30 fps, on the back camera if you can see yourself another way.
- **Framing:** chest up, with your eyes about 40% down from the top. Leave
  room above your head, since callouts pop up there.
- **Light:** a window or lamp in front of you and a little to one side, and
  none behind you.
- **Sound matters most.** A clip-on mic makes the biggest difference. Without
  one, record close to the phone in a room with soft furnishings (the
  bookshelf helps).
- **One take, or one clip per beat.** Either record the whole script as
  `take.mp4`, pausing about 2 seconds between beats, or record each beat as
  `1.mp4`, `2.mp4`, …, all in `social/video/footage/<script>/`. A take is
  cut at the pauses between beats, and `splits.txt` in the output folder
  says where each cut fell. Keep restarts within a beat quick, so they
  aren't mistaken for the break between beats. If the take doesn't have
  enough long pauses, try `TAKE_GAP=0.7` (the shortest pause it counts,
  1 second by default). To redo one beat, drop in just that numbered clip
  next to the take. Each run writes `shotlist.txt`, just the numbered lines
  to read and any delivery notes (what's on screen is in the script). Read the
  line a few times, then say it. It doesn't have to be word for word, but
  keep any word that something appears on, because the timings are tied to
  those words.
- **Mistakes:** pause, then start the sentence again. The pause gets cut out.
  You'll still need to trim off the bad first try by hand, or record the
  clip again.

## Making one

```bash
node social/video/talk.mjs hr185-epstein-files
```

Until a beat has its clip, it renders with a stand-in, a drawn bookshelf and
a silhouette timed at 175 words a minute. That lets you check a script
before recording anything. `STILLS=2,15,40` saves just those moments as
pictures, which is much faster than a full render when you're adjusting the
look.

Scripts live in `talks/`. Each beat is one clip:

| Field | What |
|---|---|
| `say` | What you say. It's also the captions. |
| `shot` | `face` (default), `split` (a visual on top, you on the bottom half) or `full` (a visual over everything, with your voice still playing) |
| `photo`, `focus` | A photo from `media/photos` for a split or full shot |
| `head`, `sub` | Bold headline and the small line under it. `*Stars*` highlight words. |
| `card` | `member`, `vote`, `stages`, `stat`, `list`, `doc` (a quote from the bill) or `sides` (what each side says) |
| `look` | `paper` (cream) or `plain` (dark), for a split or full shot without a photo |
| `then` | `[{ at: "word", shot, … }]`: change the shot at a word, partway through the beat |
| `pops` | `[{ at: "word", text \| tag \| photo \| card, until, for }]`: callouts over you |
| `frame` | `tight` or `wide`, for the beat's first frame |
| `note` | A delivery note for the shot list |
| `outro: true` | The Congress Weekly end card (also works inside `then`) |

Output goes to `unum-social-output/video/<script>/`:
- the .mp4
- cover.jpg
- caption.txt, with photo credits
- shotlist.txt
