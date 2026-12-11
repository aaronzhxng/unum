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
- **Punch in a little between beats.** Alternating a wide and a slightly
  tighter frame (7%) at each new clip keeps it moving. More than that, or
  at every cut inside a clip, gets distracting. `PUNCH=1` turns it off,
  `PUNCH=1.1` makes it bigger, and `PUNCH_CUTS=1` adds it at the cuts
  inside clips too.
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
  at 30 fps, on the back camera if you can see yourself another way. If
  your front camera saves a mirror image (text behind you reads backward),
  add `flip: true` to the script, or run with `FLIP=1`, and the footage is
  flipped back. Only the footage flips, not the captions or callouts.
  If too much shows above your head, add `cropTop: 0.15` to the script (or
  run with `CROP_TOP=0.15`) to cut that share off the top. The picture zooms
  in a little to fill the frame, trimming the sides evenly. Check it with a
  quick `STILLS=1` run before a full render.
  `speed: 1.1` (or `SPEED=1.1`) plays the whole video 10% faster, voice
  and picture together, without raising your pitch, as the narrated
  videos do.
  `contrast: -32` (or `CONTRAST=-32`) lowers the footage's contrast by
  that percentage, which softens skin reddened by harsh light; a bigger
  cut looks washed out.
- **Music:** the standard track, `unum-social-output/music/standard.mp3`
  ("Flash News"), plays under the whole video, faded as in the narrated
  videos but quieter (-32 LUFS), so the voice stays crisp. Copy it there
  on a new computer; it stays out of git.
  `MUSIC=none` leaves it out; `MUSIC_LEVEL=-28` is louder, `-36` quieter.
- **Framing:** chest up, with your eyes about 40% down from the top. Leave
  room above your head, since callouts pop up there.
- **Light:** a window or lamp in front of you and a little to one side, and
  none behind you.
- **Sound matters most.** A clip-on mic makes the biggest difference. Without
  one, record close to the phone in a room with soft furnishings (the
  bookshelf helps).
- **One take, or one clip per beat.** Either record the whole script as
  `take.mp4`, pausing about 2 seconds between beats, or record each beat as
  `1.mp4`, `2.mp4`, …, all in `social/video/footage/<script>/`. Clips can
  keep the phone's names (like Samsung's `20261207_143012.mp4`): if none
  are numbered, they're numbered in name order, which is the order you
  recorded them, and `renames.txt` lists the old names. Delete extra takes
  A line shared with another video, like the sign-off, can borrow its
  clip: `clip: "hr2347-permitting/15"` on the beat uses that video's clip
  15, and the count leaves that beat out.
  first, since the count has to match the script's beats. A take is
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
- **Breaths:** an inhale before a line, or between sentences, is cut out
  along with the pause around it. If it ever trims a soft word by mistake,
  run with `BREATHS=keep`.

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
| `card` | `member`, `people`, `vote`, `stages`, `stat`, `list`, `doc` (a quote from the bill) or `sides` (what each side says) |
| `look` | `paper` (cream) or `plain` (dark), for a split or full shot without a photo |
| `then` | `[{ at: "word", shot, … }]`: change the shot at a word, partway through the beat |
| `pops` | `[{ at: "word", text \| tag \| photo \| card, until, for }]`: callouts over you |
| `frame` | `tight` or `wide`, for the beat's first frame |
| `note` | A delivery note for the shot list |
| `outro: true` | The Congress Weekly end card (also works inside `then`) |

The first beat is the thumbnail. Give it `title: true`, so its whole line
shows at once as a title from the first frame, and, when there's a fitting
picture, a small photo in the top right with `pops: [{ photo, corner: true,
label }]` (no `at`, so it's there from the first frame). Title, you and the
photo together make the cover.

Whenever the script names a person, show their face with their name:
a `member` card (`id` for a member of Congress, whose portrait is in
`photos/members/`, or `photo` for anyone else, from `photos/people/`), a
`people` card for several at once (`people: [{ id | photo, name, detail,
party }]`, in a row of up to four or a grid of three across), or a photo
callout (`pops: [{ at, photo, label }]`). Put each outside photo's credit in
`photos/credits.json`; credits for photos used in cards go into the caption
too. A long `list` can take `compact: true` to set it in two columns.

Output goes to `unum-social-output/video/<script>/`:
- the .mp4
- cover.jpg
- caption.txt, with photo credits
- shotlist.txt
