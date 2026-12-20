// Talking-head explainers: you on camera in front of the bookshelf, with
// photos, bill text, votes and callouts cutting in and popping up as you
// talk. 1080 x 1920, up to about 2½ minutes, for TikTok, Reels and Shorts.
//
//   node social/video/talk.mjs hr185-epstein-files
//
// Each video is a script in talks/: a list of beats, where each beat is one
// to three sentences. Record each beat as its own clip:
//
//   social/video/footage/<script>/1.mp4, 2.mp4, ...   (mp4, mov or m4v)
//
// or the whole script in one take, pausing about 2 seconds between beats:
//
//   social/video/footage/<script>/take.mp4
//
// The take is cut into a clip per beat at those pauses (see splitTake), and
// splits.txt in the output folder says where. A numbered clip next to the
// take replaces that beat's piece of it, so one beat can be redone alone.
//
// Phone video works: vertical, 1080 x 1920 or larger, 30 fps. The clip's own
// sound is the voice. Silence at the ends of each clip is cut, and so is any
// pause longer than CUT seconds inside it (default 0.4), so the video moves
// without dead air. Each new beat punches in or out a little, the way editors
// hide a jump cut.
//
// A beat with no clip yet gets a stand-in: a drawn bookshelf and a
// silhouette, timed as if you said the line at WPM words a minute (default
// 175). So a script can be checked, shot by shot, before anything is
// recorded. The video it makes is silent apart from the sound effects.
//
// What's on screen (see talks/hr185-epstein-files.mjs for every field):
//   shot "face"   you, full screen (the default)
//   shot "split"  a photo, card or headline on top, you on the bottom half
//   shot "full"   a photo, card or headline over the whole screen, you heard
//                 but not seen (a cutaway)
//   then: [...]   a change of shot partway through a beat, at a word
//   pops: [...]   callouts over you, at a word: big text, a tag, a photo or
//                 any card
//   outro: true   the Congress Weekly end card, from the beat's start or
//                 from a word
//
// MUSIC, MUSIC_LEVEL and the standard track work as in video.mjs, but
// quieter (-32 LUFS, 18 below the voice) so a good mic stays crisp. SFX=none
// leaves out the pop and whoosh sounds.
//
// Output goes to unum-social-output/video/<script>/: the .mp4, cover.jpg (the
// first frame), caption.txt (post text with photo credits) and shotlist.txt
// (the lines to read, numbered by beat).

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import puppeteer from "puppeteer";
import { esc, OUTPUT_ROOT, CHROME, LOGO, WORDMARK_CSS, wordmark } from "../prototypes/lib.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LIBRARY = path.join(HERE, "..", "..", "media", "photos");
const PHOTOS = path.join(HERE, "photos");
const library = JSON.parse(fs.readFileSync(path.join(LIBRARY, "photos.json"), "utf8"));

const name = (process.argv[2] || "").replace(/\.mjs$/, "");
const scriptFile = path.join(HERE, "talks", `${name}.mjs`);
if (!name || !fs.existsSync(scriptFile)) {
  const list = fs.readdirSync(path.join(HERE, "talks")).map((f) => "  " + f.replace(/\.mjs$/, ""));
  throw new Error(`Usage: node social/video/talk.mjs <script>\nScripts:\n${list.join("\n")}`);
}
const script = (await import(pathToFileURL(scriptFile).href)).default;
const OUT = path.join(OUTPUT_ROOT, "video", name);
const FOOTAGE = path.join(HERE, "footage", name);
fs.mkdirSync(path.join(OUT, "audio"), { recursive: true });

// ffmpeg: FFMPEG_PATH, the npm copy next to the output folder, a winget
// install, or the PATH
function findFfmpeg() {
  const npm = path.join(OUTPUT_ROOT, "tools", "node_modules", "ffmpeg-static", "ffmpeg");
  const found = [process.env.FFMPEG_PATH, npm, npm + ".exe"].find((p) => p && fs.existsSync(p));
  if (found) return found;
  const winget = process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Microsoft", "WinGet", "Packages");
  if (winget && fs.existsSync(winget)) {
    for (const pkg of fs.readdirSync(winget).filter((d) => /ffmpeg/i.test(d))) {
      for (const build of fs.readdirSync(path.join(winget, pkg))) {
        const exe = path.join(winget, pkg, build, "bin", "ffmpeg.exe");
        if (fs.existsSync(exe)) return exe;
      }
    }
  }
  return "ffmpeg";
}
const FFMPEG = findFfmpeg();
if (!CHROME) throw new Error("No Chrome found; set CHROME_PATH");

const FPS = 30;
const W = 1080, H = 1920;
const LEAD = 0.1, GAP = 0.06, TAIL = 1.6;
const CUT = Number(process.env.CUT || 0.4);
// FLIP=1 (or flip: true in the script) mirrors the footage left to right,
// for a front camera that saves a mirror image
const FLIP = process.env.FLIP ? process.env.FLIP !== "0" : Boolean(script.flip);
// CROP_TOP=0.15 (or cropTop: 0.15 in the script) cuts that share of the
// footage off the top, then zooms in to fill the frame again, trimming the
// sides evenly
// SPEED=1.1 (or speed: 1.1 in the script) plays the footage that much faster,
// voice and picture together, without raising the pitch
const SPEED = Number(process.env.SPEED || script.speed || 1);
if (!(SPEED >= 0.5 && SPEED <= 2)) throw new Error("SPEED is a number from 0.5 to 2");
const CROP_TOP = Math.min(0.5, Math.max(0, Number(process.env.CROP_TOP ?? script.cropTop ?? 0) || 0));
// CONTRAST=-32 (or contrast: -32 in the script) lowers the footage's contrast
// by that percentage, as a phone's editor does; it softens skin reddened by
// harsh light. Positive numbers raise it.
// cropLeft: 0.06 and cropRight: 0.06 (or CROP_LEFT, CROP_RIGHT) trim that
// share off a side, as the finished video shows it (after any flip), to
// center you when you sat off to one side
const CROP_LEFT = Math.min(0.4, Math.max(0, Number(process.env.CROP_LEFT ?? script.cropLeft ?? 0) || 0));
const CROP_RIGHT = Math.min(0.4, Math.max(0, Number(process.env.CROP_RIGHT ?? script.cropRight ?? 0) || 0));
// cropBottom: 0.08 (or CROP_BOTTOM) cuts that share off the bottom, which
// sits your head lower in the frame
const CROP_BOTTOM = Math.min(0.4, Math.max(0, Number(process.env.CROP_BOTTOM ?? script.cropBottom ?? 0) || 0));
const CONTRAST = Math.min(100, Math.max(-100, Number(process.env.CONTRAST ?? script.contrast ?? 0) || 0));
const WPM = Number(process.env.WPM || 175);
const SFX = process.env.SFX !== "none";
const STANDARD = path.join(OUTPUT_ROOT, "music", "standard.mp3");
const MUSIC =
  process.env.MUSIC === "none" ? null : process.env.MUSIC || (fs.existsSync(STANDARD) ? STANDARD : null);
const MUSIC_CREDIT =
  process.env.MUSIC_CREDIT ??
  (MUSIC === STANDARD && fs.existsSync(STANDARD.replace(/\.mp3$/, ".txt"))
    ? fs.readFileSync(STANDARD.replace(/\.mp3$/, ".txt"), "utf8").trim()
    : "");

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"] });
    let out = "", err = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (err += d));
    p.on("error", (e) => reject(e.code === "ENOENT" ? new Error(`${cmd} not found`) : e));
    p.on("close", (code) => (code === 0 ? resolve({ out, err }) : reject(new Error(`${path.basename(cmd)}: ${err.slice(-1000)}`))));
  });
}
const ff = (...args) => run(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", ...args]);

async function duration(file) {
  const { err } = await run(FFMPEG, ["-hide_banner", "-i", file, "-f", "null", "-"]);
  const times = [...err.matchAll(/time=(\d+):(\d+):([\d.]+)/g)];
  if (!times.length) throw new Error(`Could not read the length of ${file}`);
  const [, h, m, s] = times.at(-1);
  return Number(h) * 3600 + Number(m) * 60 + Number(s);
}

const rich = (s) => esc(s).replace(/\*(.+?)\*/g, "<mark>$1</mark>");
const photoFile = (p) => {
  if (path.isAbsolute(p)) return p;
  const found = [library[p] && path.join(LIBRARY, library[p].file), path.join(LIBRARY, p), path.join(PHOTOS, p)].find(
    (f) => f && fs.existsSync(f),
  );
  if (!found) throw new Error(`No photo "${p}" in media/photos or social/video/photos`);
  return found;
};
const photoUrl = (p) => pathToFileURL(photoFile(p)).href;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ---------------------------------------------------------------------------
// Word timings (as in video.mjs)
// ---------------------------------------------------------------------------

function estimate(words, dur) {
  const said = (w) => w.replace(/[^\p{L}\p{N}]/gu, "").length + w.replace(/\D/g, "").length * 2.5 + 2;
  const pause = (w) => (/[.!?:]["”’)]*$/.test(w) ? 6 : /[,;—–]["”’)]*$/.test(w) ? 3.5 : 0);
  const total = words.reduce((n, w, i) => n + said(w) + (i < words.length - 1 ? pause(w) : 0), 0);
  let at = 0;
  return words.map((w) => {
    const start = (at / total) * dur;
    at += said(w);
    const end = (at / total) * dur;
    at += pause(w);
    return { w, start, end };
  });
}

// Where the speech is in a clip's sound: its start and end, and the pauses
// inside it, from loudness over 50 ms windows against the clip's loudest
async function speechMap(file, dur) {
  const STEP = 0.05;
  const { err } = await run(FFMPEG, [
    "-hide_banner", "-i", file, "-af",
    `asetnsamples=${Math.round(48000 * STEP)},astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level`,
    "-f", "null", "-",
  ]);
  const rms = [...err.matchAll(/RMS_level=(-?[\d.]+|-inf)/g)].map((m) => (m[1] === "-inf" ? -120 : Number(m[1])));
  if (!rms.length) return { start: 0, end: dur, pauses: [] };
  // Silence is judged against the room as well as the voice: anything 8 dB
  // over the room's background counts as sound, unless that's more than 32 dB
  // under the loudest speech. Soft word endings ("…dot com") stay in.
  const peak = Math.max(...rms);
  const heard = rms.filter((r) => r > -119).sort((a, b) => a - b);
  const room = heard.length ? heard[Math.floor(heard.length * 0.1)] : -90;
  const quietBelow = Math.max(room + 8, peak - 32);
  const loud = rms.map((r) => r >= quietBelow);
  // Breaths: a short burst (0.6s or less) with silence either side that never
  // gets within 20 dB of the loudest speech counts as quiet, so it's trimmed
  // off the ends and cut out of pauses like silence. BREATHS=keep turns it off.
  if (process.env.BREATHS !== "keep") {
    const speechLevel = peak - 20;
    for (let k = 0; k < loud.length; ) {
      if (!loud[k]) { k++; continue; }
      let e = k;
      while (e < loud.length && loud[e]) e++;
      const quietAround = [1, 2, 3].every((d) => (k - d < 0 || !loud[k - d]) && (e + d - 1 >= loud.length || !loud[e + d - 1]));
      if (quietAround && (e - k) * STEP <= 0.6 && Math.max(...rms.slice(k, e)) < speechLevel) loud.fill(false, k, e);
      k = e;
    }
  }
  const firstLoud = loud.indexOf(true), lastLoud = loud.lastIndexOf(true);
  if (firstLoud < 0) return { start: 0, end: dur, pauses: [] };
  const start = firstLoud * STEP, end = Math.min(dur, (lastLoud + 1) * STEP);
  const pauses = [];
  for (let k = firstLoud; k <= lastLoud; ) {
    if (loud[k]) { k++; continue; }
    let e = k;
    while (e <= lastLoud && !loud[e]) e++;
    if ((e - k) * STEP >= 0.15) pauses.push({ from: k * STEP, to: e * STEP });
    k = e;
  }
  return { start, end, pauses };
}

// Word timings pinned to the clip's real pauses, so captions catch up at
// every comma and period instead of drifting
function alignToPauses(words, t0, t1, pauses) {
  const breakAfter = (w) => /[.,!?:;—–]["”’)]*$/.test(w);
  const guess = estimate(words, t1 - t0).map((w) => ({ ...w, start: w.start + t0, end: w.end + t0 }));
  const breaks = [];
  words.forEach((w, i) => {
    if (i < words.length - 1 && breakAfter(w)) breaks.push({ after: i, at: (guess[i].end + guess[i + 1].start) / 2 });
  });
  // Breaks and pauses are matched all at once, in order, so one comma can't
  // take the pause that belongs to the period after it. A match scores higher
  // the closer it is, and a sentence's end scores higher than a comma (it's
  // where you're likeliest to have stopped).
  const gain = (b, p) => {
    const d = Math.abs((p.from + p.to) / 2 - b.at);
    return d > 1.2 ? -Infinity : 1.2 - d + (/[.!?]["”’)]*$/.test(words[b.after]) ? 0.6 : 0);
  };
  const nb = breaks.length, np = pauses.length;
  const best = Array.from({ length: nb + 1 }, () => new Array(np + 1).fill(0));
  for (let a = nb - 1; a >= 0; a--)
    for (let k = np - 1; k >= 0; k--)
      best[a][k] = Math.max(best[a + 1][k], best[a][k + 1], gain(breaks[a], pauses[k]) + best[a + 1][k + 1]);
  const anchors = [];
  for (let a = 0, k = 0; a < nb && k < np; ) {
    if (best[a][k] === best[a + 1][k]) a++;
    else if (best[a][k] === best[a][k + 1]) k++;
    else {
      anchors.push({ after: breaks[a].after, from: pauses[k].from, to: pauses[k].to });
      a++;
      k++;
    }
  }
  const out = [];
  let i = 0, t = t0;
  for (const a of [...anchors, { after: words.length - 1, from: t1, to: t1 }]) {
    const run = words.slice(i, a.after + 1);
    out.push(...estimate(run, Math.max(0.05, a.from - t)).map((w) => ({ ...w, start: w.start + t, end: w.end + t })));
    i = a.after + 1;
    t = a.to;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Clips
// ---------------------------------------------------------------------------

// Each beat's clip, cut to its speech with long pauses taken out. Returns its
// length after cutting, the kept stretches of the clip (segs, with where each
// lands in the cut), its frames and sound, and word timings. A beat with no
// clip gets a stand-in of the right length.
const VIDEO_EXT = [".mp4", ".mov", ".m4v", ".MP4", ".MOV", ".M4V"];
const footageFile = (dir, base) =>
  dir && fs.existsSync(dir) ? VIDEO_EXT.map((e) => path.join(dir, base + e)).find((f) => fs.existsSync(f)) : null;

// One take of the whole script (take.mp4), cut into a clip per beat at the
// pauses between beats. Of the pauses at least TAKE_GAP seconds long (default
// 1), it picks the ones nearest where each beat should start, judged by word
// counts, favoring longer pauses. Returns the folder holding 1.mp4, 2.mp4, …
async function splitTake() {
  const take = footageFile(FOOTAGE, "take");
  if (!take) return null;
  const stat = fs.statSync(take);
  const GAP_MIN = Number(process.env.TAKE_GAP || 1);
  const key = crypto.createHash("sha1").update(`${take}|${stat.size}|${stat.mtimeMs}|${GAP_MIN}|${beats.map((b) => b.say).join("|")}`).digest("hex").slice(0, 10);
  const dir = path.join(OUT, `take-${key}`);
  if (fs.existsSync(path.join(dir, "splits.txt"))) {
    console.log(`  take.${take.split(".").pop()}: using the clips cut earlier (${path.relative(process.cwd(), dir)})`);
    return dir;
  }
  console.log(`  take.${take.split(".").pop()}: finding the pauses between beats`);
  const raw = path.join(OUT, "audio", `take-${key}.wav`);
  await ff("-i", take, "-vn", "-ar", "48000", "-ac", "1", raw);
  const len = await duration(raw);
  const map = await speechMap(raw, len);
  fs.rmSync(raw);

  const n = beats.length;
  const gaps = map.pauses.filter((p) => p.to - p.from >= GAP_MIN).map((p) => ({ ...p, mid: (p.from + p.to) / 2, len: p.to - p.from }));
  if (gaps.length < n - 1)
    throw new Error(
      `take: the script has ${n} beats, so it needs ${n - 1} pauses of ${GAP_MIN}s or more between them, but the take has ${gaps.length}. ` +
        `Pause a little longer between beats, try TAKE_GAP=0.7, or cut the take into 1.mp4, 2.mp4, … yourself.`,
    );
  // Where each beat should start if every word took the same time
  const counts = beats.map((b) => b.say.split(/\s+/).filter(Boolean).length);
  const total = counts.reduce((a, b) => a + b, 0);
  let sum = 0;
  const expected = counts.slice(0, -1).map((c) => map.start + ((sum += c) / total) * (map.end - map.start));
  // Pick n-1 pauses in order, as close to those starts as possible; each
  // second of pause is worth 3 seconds of distance
  const cost = (k, g) => Math.abs(gaps[g].mid - expected[k]) - 3 * gaps[g].len;
  const best = expected.map(() => gaps.map(() => Infinity));
  const from = expected.map(() => gaps.map(() => -1));
  for (let k = 0; k < n - 1; k++) {
    for (let g = k; g < gaps.length - (n - 2 - k); g++) {
      if (k === 0) best[0][g] = cost(0, g);
      else
        for (let h = k - 1; h < g; h++)
          if (best[k - 1][h] + cost(k, g) < best[k][g]) {
            best[k][g] = best[k - 1][h] + cost(k, g);
            from[k][g] = h;
          }
    }
  }
  let g = best[n - 2].indexOf(Math.min(...best[n - 2]));
  const picked = [];
  for (let k = n - 2; k >= 0; k--) {
    picked.unshift(gaps[g]);
    g = from[k][g];
  }

  // Cut at the middle of each chosen pause
  fs.mkdirSync(dir + "-tmp", { recursive: true });
  const bounds = [0, ...picked.map((p) => p.mid), len];
  const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, "0")}`;
  const lines = [];
  for (let i = 0; i < n; i++) {
    const a = bounds[i], b = bounds[i + 1];
    console.log(`  clip ${i + 1}: ${fmt(a)} to ${fmt(b)}`);
    await ff("-ss", a.toFixed(3), "-i", take, "-t", (b - a).toFixed(3), "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-c:a", "aac", "-b:a", "192k", path.join(dir + "-tmp", `${i + 1}.mp4`));
    lines.push(`${i + 1}. ${fmt(a)} to ${fmt(b)}  "${beats[i].say.split(/\s+/).slice(0, 6).join(" ")}…"`);
  }
  fs.writeFileSync(path.join(dir + "-tmp", "splits.txt"), `Where ${path.basename(take)} was cut, one clip per beat:\n\n${lines.join("\n")}\n`);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.renameSync(dir + "-tmp", dir);
  return dir;
}

async function clipFor(beat, i, takeDir) {
  const words = beat.say.split(/\s+/).filter(Boolean);
  // A numbered clip in the footage folder beats the take's clip, so one beat
  // can be re-recorded on its own
  // clip: "hr2347-permitting/15" borrows another video's clip for a line
  // they share, from social/video/footage
  const src = beat.clip
    ? footageFile(path.join(HERE, "footage", path.dirname(beat.clip)), path.basename(beat.clip))
    : footageFile(FOOTAGE, `${i + 1}`) || footageFile(takeDir, `${i + 1}`);
  if (beat.clip && !src) console.log(`  beat ${i + 1}: no clip ${beat.clip} yet in social/video/footage`);
  if (!src) {
    const dur = (words.length * 60) / WPM + 0.25;
    return { standIn: true, dur, words: estimate(words, dur - 0.15), cuts: [] };
  }
  const stat = fs.statSync(src);
  const key = crypto.createHash("sha1").update(`${src}|${stat.size}|${stat.mtimeMs}|${CUT}|${FLIP}|${CROP_TOP}|${CROP_LEFT}|${CROP_RIGHT}|${CROP_BOTTOM}|${CONTRAST}|${process.env.BREATHS || ""}|speech4`).digest("hex").slice(0, 10);
  const frames = path.join(OUT, "frames", `${i + 1}-${key}`);
  const raw = path.join(OUT, "audio", `${i + 1}-${key}-raw.wav`);
  const cut = path.join(OUT, "audio", `${i + 1}-${key}.wav`);
  // The timings depend on the line's words too, so a changed line is re-timed
  const said = crypto.createHash("sha1").update(beat.say).digest("hex").slice(0, 6);
  const meta = path.join(OUT, "audio", `${i + 1}-${key}-${said}.json`);
  if (!fs.existsSync(frames)) {
    console.log(`  clip ${i + 1}: frames`);
    fs.mkdirSync(frames + "-tmp", { recursive: true });
    await ff("-i", src, "-vf", `fps=${FPS},${FLIP ? "hflip," : ""}${CROP_TOP || CROP_LEFT || CROP_RIGHT || CROP_BOTTOM ? `crop=iw*${1 - CROP_LEFT - CROP_RIGHT}:ih*${1 - CROP_TOP - CROP_BOTTOM}:iw*${CROP_LEFT}:ih*${CROP_TOP},` : ""}${CONTRAST ? `eq=contrast=${(1 + CONTRAST / 100).toFixed(2)},` : ""}scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`, "-q:v", "3", path.join(frames + "-tmp", "%05d.jpg"));
    fs.renameSync(frames + "-tmp", frames);
  }
  if (fs.existsSync(cut) && fs.existsSync(meta)) return { file: cut, frames, ...JSON.parse(fs.readFileSync(meta, "utf8")) };

  await ff("-i", src, "-vn", "-ar", "48000", "-ac", "1", raw);
  const rawDur = await duration(raw);
  const map = await speechMap(raw, rawDur);
  // Keep the speech with a moment either side; take long pauses down to 0.2s
  const segs = [];
  let from = Math.max(0, map.start - 0.08);
  for (const p of map.pauses) {
    if (p.to - p.from <= CUT) continue;
    segs.push({ from, to: p.from + 0.1 });
    from = p.to - 0.1;
  }
  segs.push({ from, to: Math.min(rawDur, map.end + 0.25) });
  let at = 0;
  for (const s of segs) {
    s.out = at;
    at += s.to - s.from;
  }
  const dur = at;
  const toOut = (t) => {
    const s = segs.find((x) => t < x.to) || segs.at(-1);
    return s.out + clamp(t - s.from, 0, s.to - s.from);
  };
  const pauses = map.pauses.map((p) => ({ from: toOut(p.from), to: toOut(p.to) })).filter((p) => p.to - p.from >= 0.15);
  const timed = alignToPauses(words, toOut(map.start), toOut(map.end), pauses);
  // Sound: the kept stretches joined, with tiny fades so the joins don't click
  const graph =
    segs
      .map((s, k) => {
        const len = s.to - s.from;
        return `[0]atrim=${s.from.toFixed(3)}:${s.to.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st=${Math.max(0, len - 0.015).toFixed(3)}:d=0.015[s${k}]`;
      })
      .join(";") + `;${segs.map((_, k) => `[s${k}]`).join("")}concat=n=${segs.length}:v=0:a=1[a]`;
  await ff("-i", raw, "-filter_complex", graph, "-map", "[a]", cut);
  fs.rmSync(raw);
  // Each join inside the clip is a jump cut
  const result = { dur, segs, words: timed, cuts: segs.slice(1).map((s) => s.out) };
  fs.writeFileSync(meta, JSON.stringify(result));
  return { file: cut, frames, ...result };
}

// ---------------------------------------------------------------------------
// Timeline
// ---------------------------------------------------------------------------

const beats = script.beats;
console.log(`${name}`);
// Clips straight off a phone (Samsung's 20261207_143012.mp4 and the like):
// with no numbered clips and no take in the folder, they're numbered 1, 2, …
// in name order, which for phone names is the order they were recorded.
// renames.txt in the folder records each old name.
function numberFootage() {
  if (!fs.existsSync(FOOTAGE)) return;
  const videos = fs.readdirSync(FOOTAGE).filter((f) => VIDEO_EXT.includes(path.extname(f)));
  const numbered = videos.filter((f) => /^\d+$/.test(path.parse(f).name));
  const others = videos.filter((f) => !/^\d+$/.test(path.parse(f).name) && path.parse(f).name !== "take");
  if (!others.length || numbered.length || videos.some((f) => path.parse(f).name === "take")) return;
  others.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  // Beats that borrow another video's clip don't need one of their own
  const slots = beats.map((b, i) => (b.clip ? null : i)).filter((i) => i !== null);
  if (others.length !== slots.length)
    throw new Error(
      `footage: the script needs ${slots.length} clips but the folder has ${others.length}, so they weren't numbered:\n` +
        others.map((f) => `  ${f}`).join("\n") +
        `\nDelete any extra takes, or name the clips 1.mp4, 2.mp4, … yourself.`,
    );
  const lines = others.map((f, k) => {
    const i = slots[k];
    const to = `${i + 1}${path.extname(f).toLowerCase()}`;
    fs.renameSync(path.join(FOOTAGE, f), path.join(FOOTAGE, to));
    console.log(`  ${f} → ${to}`);
    return `${to}  was  ${f}  "${beats[i].say.split(/\s+/).slice(0, 6).join(" ")}…"`;
  });
  fs.writeFileSync(path.join(FOOTAGE, "renames.txt"), `Clips numbered in name order:\n\n${lines.join("\n")}\n`);
}
numberFootage();
const takeDir = await splitTake();
// A clip at SPEED: its sound sped up without changing pitch, and every time
// in it scaled to match
async function atSpeed(c) {
  if (c.standIn || SPEED === 1) return c;
  const file = c.file.replace(/\.wav$/, `-x${SPEED.toFixed(3)}.wav`);
  if (!fs.existsSync(file)) await ff("-i", c.file, "-af", `atempo=${SPEED}`, file);
  return {
    ...c,
    file,
    speed: SPEED,
    dur: c.dur / SPEED,
    words: c.words.map((w) => ({ ...w, start: w.start / SPEED, end: w.end / SPEED })),
    cuts: c.cuts.map((t) => t / SPEED),
    segs: c.segs.map((g) => ({ ...g, out: g.out / SPEED })),
  };
}

const clips = [];
for (let i = 0; i < beats.length; i++) clips.push(await atSpeed(await clipFor(beats[i], i, takeDir)));
if (SPEED !== 1) console.log(`  footage at ${SPEED}x`);
const standIns = clips.filter((c) => c.standIn).length;
if (standIns) console.log(`  ${standIns} of ${beats.length} beats have no clip yet; using stand-ins at ${WPM} words a minute`);

let clock = LEAD;
const timeline = beats.map((b, i) => {
  const c = clips[i];
  const start = clock;
  // A voice-only end card slides up half a second before its line, so the
  // line before it gets that much more room and its last words stay in view
  clock += c.dur + (b.pause ?? (beats[i + 1]?.outro && beats[i + 1].say ? 0.55 : GAP));
  return {
    start,
    end: start + c.dur,
    words: c.words.map((w) => ({ ...w, start: w.start + start, end: w.end + start })),
    cuts: c.cuts.map((t) => t + start),
  };
});
const END = timeline.at(-1).end + TAIL;
timeline.forEach((t, i) => (t.vend = timeline[i + 1]?.start ?? END));

// A word in a beat, by the word or phrase ("419", "the Senate"), searching
// from a given word on
const norm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
function wordAt(i, phrase, from = 0) {
  const want = String(phrase).split(/\s+/).map(norm).filter(Boolean);
  const words = timeline[i].words;
  for (let k = from; k < words.length; k++) {
    if (want.every((w, j) => words[k + j] && norm(words[k + j].w) === w)) return k;
  }
  throw new Error(`Beat ${i + 1}: no "${phrase}" in "${beats[i].say}"`);
}
const timeOf = (i, phrase) => (phrase == null ? timeline[i].start : timeline[i].words[wordAt(i, phrase)].start - 0.08);

// Shots: each beat's opening shot, then any changes partway through
const shots = [];
beats.forEach((b, i) => {
  const first = { ...b, shot: b.outro ? "outro" : b.shot || "face", start: i === 0 ? 0 : timeline[i].start - 0.04, beat: i };
  shots.push(first);
  for (const c of b.then || []) shots.push({ ...c, shot: c.outro ? "outro" : c.shot || "face", start: timeOf(i, c.at), beat: i });
});
shots.forEach((s, k) => (s.end = shots[k + 1]?.start ?? END));

// Pops: from their word to the `until` word, `for` seconds, or the end of
// the shot they appear in
const pops = [];
beats.forEach((b, i) =>
  (b.pops || []).forEach((p) => {
    // A pop on a beat's first word waits for the beat's own shot
    let start = Math.max(timeOf(i, p.at), i === 0 ? 0 : timeline[i].start);
    // On a title beat, a pop with no word is already fully in on the first
    // frame, so it's in the cover
    if (b.title && p.at == null && i === 0) start = -0.5;
    const shotEnd = shots.find((s) => s.start <= start && start < s.end)?.end ?? timeline[i].vend;
    const end = p.until ? timeOf(i, p.until) : p.for ? start + p.for : shotEnd;
    pops.push({ ...p, start, end: Math.min(end, shotEnd) });
  }),
);

// Framing: each new beat alternates between a wide and a slightly tighter
// frame, PUNCH times as big (default 1.07; PUNCH=1 turns it off). A beat's
// `frame: "tight"` or `"wide"` sets its own. Cuts inside a beat, where pauses
// came out, keep the frame; PUNCH_CUTS=1 punches in or out at those too.
const PUNCH = Number(process.env.PUNCH || 1.07);
const frames = [];
let tight = false;
timeline.forEach((t, i) => {
  tight = beats[i].frame ? beats[i].frame === "tight" : !tight;
  frames.push({ t: i === 0 ? 0 : t.start, scale: tight ? PUNCH : 1 });
  if (process.env.PUNCH_CUTS === "1")
    for (const c of t.cuts) {
      tight = !tight;
      frames.push({ t: c, scale: tight ? PUNCH : 1 });
    }
});

// Captions: two or three words at a time, breaking after punctuation
const chunks = [];
timeline.forEach((t, i) => {
  // title: true shows the beat's whole line at once from its first frame, as
  // a headline for a cover or thumbnail
  if (beats[i].title && t.words.length) {
    const all = [...t.words];
    all.title = true;
    all.from = i === 0 ? 0 : t.start;
    all.until = t.end + 0.1;
    chunks.push(all);
    return;
  }
  let cur = [];
  const flush = () => cur.length && chunks.push(cur) && (cur = []);
  for (const w of t.words) {
    cur.push(w);
    const chars = cur.reduce((n, x) => n + x.w.length + 1, 0);
    if (cur.length >= 3 || chars >= 17 || /[.,!?:;—–]["”’)]*$/.test(w.w)) flush();
  }
  flush();
  if (chunks.length) chunks.at(-1).until = t.end + 0.1;
});
const captions = chunks.map((c, k) => ({
  title: !!c.title,
  start: c.from ?? c[0].start - 0.05,
  end: c.until ?? Math.min(chunks[k + 1][0].start - 0.05, c.at(-1).end + 0.6),
  words: c.map((w) => ({ w: w.w, start: w.start })),
}));

const secs = END.toFixed(1);
const words = beats.reduce((n, b) => n + b.say.split(/\s+/).filter(Boolean).length, 0);
console.log(`  ${secs}s, ${words} words${END > 155 ? " (aim for 2½ minutes or less)" : ""}`);

// ---------------------------------------------------------------------------
// Sound: the voice, a pop for each callout, a whoosh for each cutaway, music
// ---------------------------------------------------------------------------

const mix = path.join(OUT, "audio", "mix.wav");
{
  const inputs = [], parts = [];
  const add = (file, at, chain = "") => {
    inputs.push("-i", file);
    const k = inputs.length / 2 - 1;
    parts.push({ k, label: `[${k}]${chain}adelay=${Math.round(at * 1000)}:all=1` });
  };
  const voiced = clips.map((c, i) => ({ c, i })).filter(({ c }) => !c.standIn);
  for (const { c, i } of voiced) add(c.file, timeline[i].start);
  const nVoice = parts.length;
  const fx = [];
  if (SFX) {
    const pop = path.join(OUT, "audio", "sfx-pop.wav"), whoosh = path.join(OUT, "audio", "sfx-whoosh.wav");
    if (!fs.existsSync(pop))
      await ff("-f", "lavfi", "-i", "aevalsrc=0.6*sin(2*PI*(260+700*exp(-t*35))*t)*exp(-t*28):s=48000:d=0.18", pop);
    if (!fs.existsSync(whoosh))
      await ff("-f", "lavfi", "-i", "anoisesrc=d=0.42:c=pink:a=0.5:r=48000", "-af", "highpass=f=500,lowpass=f=5000,afade=t=in:d=0.22:curve=exp,afade=t=out:st=0.22:d=0.2", whoosh);
    for (const p of pops) fx.push([pop, p.start]);
    // The whoosh mostly lands before the cut, so it doesn't cover the next word
    shots.forEach((s, k) => k > 0 && s.shot !== shots[k - 1].shot && s.shot !== "face" && fx.push([whoosh, s.start - 0.3, 0.24]));
    for (const [f, at, vol = 0.32] of fx) add(f, Math.max(0, at), `volume=${vol},`);
  }
  let graph = parts.map((p, j) => `${p.label}[x${j}]`).join(";");
  const sum = (from, to, out, extra = "") =>
    to > from ? `;${parts.slice(from, to).map((_, j) => `[x${from + j}]`).join("")}amix=inputs=${to - from}:normalize=0${extra}[${out}]` : "";
  // Each track is padded to the full length: amix can otherwise stop taking
  // the voice once the shorter effects track runs out, which cut the sign-off
  graph += sum(0, nVoice, "voice", `,loudnorm=I=-14:TP=-1.5:LRA=11,apad=whole_dur=${secs}`);
  graph += sum(nVoice, parts.length, "fx", `,apad=whole_dur=${secs}`);
  const beds = [nVoice ? "[voice]" : "", parts.length > nVoice ? "[fx]" : ""].filter(Boolean);
  if (MUSIC) {
    inputs.push("-stream_loop", "-1", "-i", MUSIC);
    const k = inputs.filter((x) => x === "-i").length - 1;
    const outroAt = shots.find((s) => s.shot === "outro")?.start ?? END - 4;
    // As in video.mjs: from the track's start, easing to half volume as the
    // end card comes in, so the sign-off has room, then fading out
    const ease = `volume='if(lt(t,${outroAt.toFixed(2)}),1,max(0.5,1-0.5*(t-${outroAt.toFixed(2)})/1.5))':eval=frame`;
    graph += `${graph ? ";" : ""}[${k}]loudnorm=I=${process.env.MUSIC_LEVEL || -32}:TP=-3,atrim=0:${secs},asetpts=PTS-STARTPTS,${ease},afade=t=in:d=0.3,afade=t=out:st=${(END - 1.5).toFixed(2)}:d=1.5[bed]`;
    beds.push("[bed]");
  }
  if (!beds.length) {
    await ff("-f", "lavfi", "-i", `anullsrc=r=48000:cl=mono:d=${secs}`, mix);
  } else {
    graph += `;${beds.join("")}amix=inputs=${beds.length}:normalize=0,apad,atrim=0:${secs}[out]`;
    await ff(...inputs, "-filter_complex", graph.replace(/^;/, ""), "-map", "[out]", "-ar", "48000", mix);
  }
}

// ---------------------------------------------------------------------------
// The page
// ---------------------------------------------------------------------------

const FONTS =
  "https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,900&family=Inter:wght@500;600;700;800;900&display=block";
const PARTY = { R: "#d6413b", D: "#2f6fdb", I: "#7a55c7" };

const CSS = `
:root { --paper: #f4f1eb; --blue: #008cff; --ink: #000; --gray: #535353; --muted: #7b7c81; --line: #d9d4ca; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: ${W}px; height: ${H}px; overflow: hidden; background: #000; color: #fff;
  font-family: Inter, -apple-system, "Segoe UI", sans-serif; }
.layer { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
/* You */
#facebox { position: absolute; left: 0; width: ${W}px; overflow: hidden; background: #1a1612; }
#face { position: absolute; left: 0; width: ${W}px; height: ${H}px; object-fit: cover; transform-origin: 50% 36%; }
#standin { position: absolute; left: 0; width: ${W}px; height: ${H}px; transform-origin: 50% 36%;
  background:
    linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,0) 30%, rgba(0,0,0,.35)),
    repeating-linear-gradient(180deg, transparent 0 300px, #2b1d12 300px 322px),
    repeating-linear-gradient(90deg, #5b3a24 0 38px, #7a4b2c 38px 70px, #3f5560 70px 104px, #8a6a3a 104px 140px, #6b2f2a 140px 170px, #2e3d2c 170px 214px, #9a8460 214px 236px);
  background-color: #3b2a1c; }
#standin::before { content: ""; position: absolute; left: 50%; top: 470px; width: 330px; height: 410px; margin-left: -165px;
  border-radius: 50%; background: #20242b; box-shadow: 0 0 0 4px rgba(255,255,255,.08); }
#standin::after { content: ""; position: absolute; left: 50%; top: 860px; width: 860px; height: 1200px; margin-left: -430px;
  border-radius: 430px 430px 0 0; background: #20242b; }
#standin .tag { position: absolute; left: 0; right: 0; top: 640px; z-index: 1; text-align: center;
  font: 500 30px "DM Mono", monospace; text-transform: uppercase; letter-spacing: .06em; color: rgba(255,255,255,.55); }
/* Cutaways: full screen or the top half */
.vis { position: absolute; left: 0; width: ${W}px; overflow: hidden; background: #000; opacity: 0; }
.vis .bg { position: absolute; inset: 0; overflow: hidden; }
.vis .bg img { width: 100%; height: 100%; object-fit: cover; display: block; }
.vis .shade { position: absolute; inset: 0; background: linear-gradient(180deg,
  rgba(0,0,0,.78) 0%, rgba(0,0,0,.45) 28%, rgba(0,0,0,.30) 48%, rgba(0,0,0,.55) 64%, rgba(0,0,0,.88) 100%); }
.vis.split .shade { background: linear-gradient(180deg, rgba(0,0,0,.72) 0%, rgba(0,0,0,.35) 35%, rgba(0,0,0,.55) 75%, rgba(0,0,0,.8) 100%); }
.vis.plain { background: #0d1117; }
.vis.paper { background: var(--paper); color: var(--ink); }
.beat { position: absolute; left: 70px; right: 100px; top: 330px; display: flex; flex-direction: column; align-items: flex-start; }
.split .beat { top: 280px; }
/* A card on its own sits in the middle of its space, at full width */
.paper .beat, .plain .beat { bottom: 120px; justify-content: center; align-items: stretch; right: 70px; }
.split.paper .beat, .split.plain .beat { top: 270px; bottom: 150px; }
.full.paper .beat, .full.plain .beat { top: 300px; bottom: 700px; }
.head { font-family: Fraunces, serif; font-weight: 900; font-size: 104px; line-height: 1.02; letter-spacing: -0.02em;
  text-shadow: 0 4px 34px rgba(0,0,0,.45); }
.split .head { font-size: 80px; }
.paper .head { text-shadow: none; }
mark { background: var(--blue); color: #fff; padding: 0 .1em; border-radius: .08em;
  -webkit-box-decoration-break: clone; box-decoration-break: clone; text-shadow: none; }
.sub { margin-top: 22px; font: 500 32px "DM Mono", monospace; text-transform: uppercase; letter-spacing: .03em; color: rgba(255,255,255,.88); }
.paper .sub { color: var(--gray); }
.card { margin-top: 48px; background: var(--paper); color: var(--ink); border-radius: 30px; padding: 38px 42px;
  box-shadow: 0 18px 60px rgba(0,0,0,.4); }
.split .card { margin-top: 34px; transform-origin: 0 0; }
.card .kick { font: 500 28px "DM Mono", monospace; text-transform: uppercase; color: var(--blue); letter-spacing: .02em; }
.member { display: flex; align-items: center; gap: 34px; padding-right: 54px; }
.member img { width: 170px; height: 170px; border-radius: 50%; object-fit: cover; object-position: 50% 18%; border: 7px solid; }
.member .nm { font: 800 50px/1.05 Inter, sans-serif; letter-spacing: -0.01em; }
.member .dt { margin-top: 12px; font: 600 30px/1.2 Inter, sans-serif; color: var(--gray); }
.stages { width: 100%; }
.track { display: flex; margin-top: 30px; }
.step { flex: 1; display: flex; flex-direction: column; align-items: center; text-align: center; position: relative; }
.step::before { content: ""; position: absolute; top: 21px; left: -50%; width: 100%; height: 6px; background: var(--line); z-index: 0; }
.step:first-child::before { display: none; }
.step.done::before, .step.current::before { background: var(--blue); }
.dot { position: relative; width: 48px; height: 48px; border-radius: 50%; border: 6px solid var(--line); background: var(--paper); z-index: 1;
  display: flex; align-items: center; justify-content: center; color: #fff; font: 800 26px Inter; }
.done .dot { background: var(--blue); border-color: var(--blue); }
.current .dot { border-color: var(--blue); }
.step span { margin-top: 16px; font: 600 25px/1.15 Inter, sans-serif; color: var(--gray); padding: 0 6px; }
.current span, .done span { color: var(--ink); }
.vote { width: 100%; }
.vote .score { margin-top: 10px; font: 900 132px/1 Fraunces, serif; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.vote .score i { font-style: normal; color: var(--muted); padding: 0 .08em; }
.bar { margin-top: 26px; height: 26px; border-radius: 13px; background: #c9c3b8; overflow: hidden; display: flex; }
.bar b { display: block; height: 100%; background: var(--blue); }
.legend { margin-top: 18px; display: flex; justify-content: space-between; font: 600 30px Inter, sans-serif; color: var(--gray); }
.legend b { color: var(--ink); }
.vote .bill { margin-top: 22px; padding-top: 22px; border-top: 2px solid var(--line); font: 600 30px/1.25 Inter, sans-serif; }
.stat { display: flex; align-items: center; gap: 34px; padding-right: 54px; }
.stat .num { font: 900 170px/0.9 Fraunces, serif; color: var(--blue); letter-spacing: -0.03em; white-space: nowrap; }
.stat .lbl { font: 800 46px/1.1 Inter, sans-serif; max-width: 520px; }
.stat.long .num { font-size: 124px; }
.stat.long .lbl { font-size: 40px; }
.list { width: 100%; padding-top: 26px; padding-bottom: 26px; }
.item { display: flex; gap: 22px; align-items: baseline; padding: 16px 0; border-top: 2px solid var(--line); font: 700 36px/1.2 Inter, sans-serif; }
.item:first-of-type { border-top: 0; }
.item i { font: 500 28px "DM Mono", monospace; font-style: normal; color: var(--blue); }
.item small { display: block; margin-top: 4px; font: 500 26px "DM Mono", monospace; color: var(--gray); }
.doc { width: 100%; padding: 40px 46px; border-left: 10px solid var(--blue); }
.doc .q { margin-top: 20px; font: 500 54px/1.3 Fraunces, serif; }
.doc .q mark { padding: 0 .06em; }
.doc .src { margin-top: 22px; font: 500 24px "DM Mono", monospace; color: var(--gray); text-transform: uppercase; }
.sides { width: 100%; display: grid; gap: 18px; padding: 34px 40px; }
.side { padding: 22px 26px; border-radius: 20px; background: #fff; }
.side b { display: block; font: 500 26px "DM Mono", monospace; text-transform: uppercase; color: var(--blue); }
.side span { display: block; margin-top: 8px; font: 700 36px/1.22 Inter, sans-serif; }
.people { width: 100%; padding: 34px 36px 38px; }
.faces { display: grid; grid-template-columns: repeat(var(--cols), 1fr); gap: 22px 14px; margin-top: 26px; }
.people .kick + .faces { margin-top: 26px; }
.people .kick:empty + .faces, .people > .faces:first-child { margin-top: 0; }
.face { display: flex; flex-direction: column; align-items: center; text-align: center; }
.face img { width: var(--size); height: var(--size); border-radius: 50%; object-fit: cover; border: 6px solid; background: #ddd; }
.face b { margin-top: 12px; font: 800 28px/1.1 Inter, sans-serif; }
.face small { margin-top: 6px; font: 600 24px/1.2 Inter, sans-serif; color: var(--gray); }
.list.compact { padding: 30px 36px; }
.list.compact .rows { display: grid; grid-template-columns: 1fr 1fr; column-gap: 26px; margin-top: 14px; }
.list.compact .item { font: 700 28px/1.15 Inter, sans-serif; padding: 13px 0; gap: 14px; border-top: 2px solid var(--line); }
.list.compact .item i { font-size: 22px; }
.list.compact .item:nth-child(-n+2) { border-top: 0; }
/* A long compact list (more than 14 items) gets tighter rows */
.list.compact.many .item { font-size: 25px; padding: 9px 0; }
/* Callouts over you */
.pop { position: absolute; left: 70px; right: 70px; top: 310px; display: flex; justify-content: center; opacity: 0; z-index: 4; }
.pop.text > div { font: 900 96px/1.04 Fraunces, serif; letter-spacing: -0.02em; text-align: center; color: #fff;
  text-shadow: 0 0 3px rgba(0,0,0,.6), 0 6px 30px rgba(0,0,0,.6); }
.pop.tag > div { font: 500 40px "DM Mono", monospace; text-transform: uppercase; letter-spacing: .03em; color: #fff;
  background: var(--blue); padding: 18px 30px; border-radius: 16px; box-shadow: 0 12px 40px rgba(0,0,0,.35); }
.pop.photo > figure { background: #fff; padding: 14px 14px 18px; border-radius: 22px; box-shadow: 0 18px 60px rgba(0,0,0,.45); transform: rotate(-2deg); }
.pop.photo img { display: block; width: 640px; height: 420px; object-fit: cover; border-radius: 12px; }
.pop.photo figcaption { margin-top: 12px; font: 600 30px Inter, sans-serif; color: var(--ink); text-align: center; }
/* corner: true, a small photo in the top right that leaves you in view */
.pop.photo.corner { left: auto; right: 56px; top: 250px; justify-content: flex-end; }
.pop.photo.corner > figure { padding: 10px 10px 14px; border-radius: 18px; transform: rotate(3deg); }
.pop.photo.corner img { width: 300px; height: 360px; border-radius: 10px; }
.pop.photo.corner figcaption { margin-top: 8px; font-size: 24px; }
.pop.photo.corner.big { top: 290px; }
.pop.photo.corner.big img { width: 380px; height: 450px; }
.pop.photo.corner.big figcaption { font-size: 30px; }
.pop .card { margin-top: 0; }
/* The rest */
.top { position: absolute; left: 70px; right: 70px; top: 196px; display: flex; align-items: center; gap: 18px; z-index: 5;
  filter: drop-shadow(0 2px 10px rgba(0,0,0,.45)); }
${WORDMARK_CSS}
.series { margin-left: 8px; padding-left: 22px; border-left: 2px solid rgba(255,255,255,.5);
  font: 500 28px "DM Mono", monospace; text-transform: uppercase; letter-spacing: .04em; color: rgba(255,255,255,.92); }
/* On a cream background */
.top.dark { filter: none; color: var(--ink); }
.top.dark .series { color: var(--gray); border-left-color: var(--line); }
#cap { position: absolute; left: 60px; right: 140px; top: 1380px; text-align: center; z-index: 6;
  font: 900 70px/1.18 Inter, sans-serif; letter-spacing: -0.01em;
  text-shadow: 0 0 3px #000, 0 3px 18px rgba(0,0,0,.85); }
#cap span { display: inline-block; margin: 0 .12em; border-radius: 12px; }
#cap.title { left: 60px; right: 60px; font-size: 84px; line-height: 1.2; }
#cap span.on { background: var(--blue); box-shadow: 0 0 0 10px var(--blue); text-shadow: none; }
#outro { position: absolute; inset: 0; z-index: 7; background: var(--paper); color: var(--ink); display: flex; flex-direction: column;
  justify-content: center; padding: 0 70px 260px; transform: translateY(100%); }
#outro img { width: 150px; height: 150px; border-radius: 32px; }
#outro .t { margin-top: 54px; font: 900 128px/1 Fraunces, serif; letter-spacing: -0.02em; }
#outro .s { margin-top: 30px; font: 700 50px/1.2 Inter, sans-serif; color: var(--gray); max-width: 860px; }
#outro .u { margin-top: 56px; align-self: flex-start; font: 500 40px "DM Mono", monospace; color: #fff; background: var(--blue);
  padding: 18px 28px; border-radius: 16px; }
`;

function cardHtml(c) {
  if (!c) return "";
  switch (c.type) {
    case "member":
      return `<div class="card member" data-in><img src="${photoUrl(c.photo || `members/${c.id}.jpg`)}" style="border-color:${PARTY[c.party] || "#999"};object-position:${c.focus || "50% 18%"}">
        <div><div class="nm">${esc(c.name)}</div><div class="dt">${esc(c.detail)}</div></div></div>`;
    case "stages":
      return `<div class="card stages" data-in><div class="kick">${esc(c.label || "Where it stands")}</div><div class="track">${c.stages
        .map((s, k, all) => `<div class="step ${s.status}" data-step style="z-index:${all.length - k}"><div class="dot">${s.status === "done" ? "✓" : ""}</div><span>${esc(s.label)}</span></div>`)
        .join("")}</div></div>`;
    case "vote": {
      const yea = c.yea / (c.yea + c.nay);
      return `<div class="card vote" data-in><div class="kick">${esc(c.label)}</div>
        <div class="score"><span data-count="${c.yea}">${c.yea}</span><i>–</i><span data-count="${c.nay}">${c.nay}</span></div>
        <div class="bar"><b data-fill style="width:${(yea * 100).toFixed(1)}%"></b></div>
        <div class="legend"><span><b>Yea</b> ${c.yea}</span><span><b>Nay</b> ${c.nay}</span></div>
        ${c.bill ? `<div class="bill">${esc(c.bill)}</div>` : ""}</div>`;
    }
    case "stat":
      return `<div class="card stat${String(c.value).length > 5 ? " long" : ""}" data-in><div class="num"${typeof c.value === "number" ? ` data-count="${c.value}"` : ""}>${esc(c.value)}</div><div class="lbl">${esc(c.label)}</div></div>`;
    case "list": {
      // compact: true sets a long list in two columns; plain: true drops the
      // row numbers (for lists that have their own, like bill numbers)
      const rows = c.items
        .map((it, k) => {
          const [main, small] = Array.isArray(it) ? it : [it];
          return `<div class="item" data-step>${c.plain ? "" : `<i>${String(k + 1).padStart(2, "0")}</i>`}<span>${rich(main)}${small ? `<small>${esc(small)}</small>` : ""}</span></div>`;
        })
        .join("");
      return `<div class="card list${c.compact ? " compact" : ""}${c.compact && c.items.length > 14 ? " many" : ""}" data-in>${c.label ? `<div class="kick">${esc(c.label)}</div>` : ""}${c.compact ? `<div class="rows">${rows}</div>` : rows}</div>`;
    }
    // A quote from a bill, with the words that matter highlighted
    case "doc":
      return `<div class="card doc" data-in><div class="kick">${esc(c.label)}</div><div class="q">“${rich(c.text)}”</div>${c.source ? `<div class="src">${esc(c.source)}</div>` : ""}</div>`;
    // What each side says, for a bill with real disagreement
    case "people": {
      // A row or grid of faces with names: [{ id | photo, name, detail, party, focus }]
      const n = c.people.length;
      const cols = c.cols || (n <= 4 ? n : 3);
      const size = cols >= 4 ? 150 : cols === 3 ? 150 : 190;
      return `<div class="card people" data-in style="--cols:${cols};--size:${size}px">${c.label ? `<div class="kick">${esc(c.label)}</div>` : ""}<div class="faces">${c.people
        .map(
          (f) =>
            `<div class="face" data-step><img src="${photoUrl(f.photo || `members/${f.id}.jpg`)}" style="border-color:${PARTY[f.party] || "#999"};object-position:${f.focus || "50% 18%"}"><b>${esc(f.name)}</b>${f.detail ? `<small>${esc(f.detail)}</small>` : ""}</div>`,
        )
        .join("")}</div></div>`;
    }
    case "sides":
      return `<div class="card sides" data-in>${c.sides.map((s) => `<div class="side" data-step><b>${esc(s.label)}</b><span>${esc(s.text)}</span></div>`).join("")}</div>`;
    default:
      throw new Error(`Unknown card type ${c.type}`);
  }
}

// One cutaway (split or full)
function visHtml(s, k) {
  const look = s.photo ? "" : s.look || "plain";
  const bg = s.photo ? `<div class="bg"><img src="${photoUrl(s.photo)}" style="object-position:${s.focus || "50% 50%"}"></div><div class="shade"></div>` : "";
  return `<div class="vis ${s.shot} ${look}" data-shot="${k}">${bg}<div class="beat">${s.head ? `<div class="head" data-in>${rich(s.head)}</div>` : ""}${
    s.sub ? `<div class="sub" data-in>${esc(s.sub)}</div>` : ""
  }${cardHtml(s.card)}</div></div>`;
}

function popHtml(p, k) {
  if (p.text) return `<div class="pop text" data-pop="${k}"><div>${rich(p.text)}</div></div>`;
  if (p.tag) return `<div class="pop tag" data-pop="${k}"><div>${esc(p.tag)}</div></div>`;
  if (p.photo) return `<div class="pop photo${p.corner ? " corner" : ""}${p.big ? " big" : ""}" data-pop="${k}"><figure><img src="${photoUrl(p.photo)}" style="object-position:${p.focus || "50% 50%"}">${p.label ? `<figcaption>${esc(p.label)}</figcaption>` : ""}</figure></div>`;
  if (p.card) return `<div class="pop" data-pop="${k}">${cardHtml(p.card)}</div>`;
  throw new Error(`A pop needs text, tag, photo or card: ${JSON.stringify(p)}`);
}

const outroShot = shots.find((s) => s.shot === "outro");
const facePlan = clips.map((c, i) => ({
  standIn: !!c.standIn,
  dir: c.frames ? pathToFileURL(c.frames).href : null,
  count: c.frames ? fs.readdirSync(c.frames).length : 0,
  segs: c.segs || [],
  speed: c.speed || 1,
  start: timeline[i].start,
  vend: timeline[i].vend,
}));
const T = {
  END,
  shots: shots.map((s, k) => ({ shot: s.shot, start: s.start, end: s.end, paper: !s.photo && s.look === "paper", into: shots[k + 1]?.shot, whole: s.shot === "outro" && "say" in s })),
  pops: pops.map((p) => ({ start: p.start, end: p.end })),
  frames,
  captions,
  face: facePlan,
  standInLabels: beats.map((b, i) => `Clip ${i + 1} goes here`),
};

const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>${CSS}</style></head><body>
<div id="facebox"><img id="face"><div id="standin"><div class="tag"></div></div></div>
${shots.map((s, k) => (s.shot === "split" || s.shot === "full" ? visHtml(s, k) : "")).join("\n")}
${pops.map(popHtml).join("\n")}
<div class="top">${wordmark(46)}${script.series ? `<div class="series">${esc(script.series)}</div>` : ""}</div>
<div id="cap"></div>
${outroShot ? `<div id="outro"><img src="${LOGO}"><div class="t">${rich(outroShot.head || "Congress Weekly")}</div><div class="s">${esc(outroShot.sub || "")}</div><div class="u">${esc(outroShot.url || "unuminitiative.com/newsletter")}</div></div>` : ""}
<script>
const T = ${JSON.stringify(T)};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const out3 = (p) => 1 - Math.pow(1 - p, 3);
const back = (p) => { const c = 1.7; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
const lerp = (a, b, p) => a + (b - a) * p;
const facebox = document.getElementById("facebox"), face = document.getElementById("face"), standin = document.getElementById("standin");
const visEls = [...document.querySelectorAll("[data-shot]")], popEls = [...document.querySelectorAll("[data-pop]")];
const cap = document.getElementById("cap"), outro = document.getElementById("outro"), top_ = document.querySelector(".top");

// Where you sit for each kind of shot: top edge and height of your box
const BOX = { face: [0, ${H}], split: [${H / 2}, ${H / 2}], full: [0, ${H}], outro: [0, ${H}] };

// The inside of a card: steps one by one, numbers counting up, bars filling
function inner(el, t0, now) {
  el.querySelectorAll("[data-in]").forEach((c, k) => {
    const p = out3(clamp((now - t0 - 0.12 - k * 0.12) / 0.45));
    c.style.opacity = p; c.style.translate = "0 " + ((1 - p) * 30).toFixed(1) + "px";
  });
  el.querySelectorAll("[data-step]").forEach((s, j) => {
    const p = out3(clamp((now - t0 - 0.35 - j * 0.14) / 0.4));
    s.style.opacity = p; s.style.translate = "0 " + ((1 - p) * 16).toFixed(1) + "px";
  });
  el.querySelectorAll("[data-fill]").forEach((b) => {
    b.style.transformOrigin = "0 50%"; b.style.transform = "scaleX(" + out3(clamp((now - t0 - 0.4) / 0.9)).toFixed(3) + ")";
  });
  el.querySelectorAll("[data-count]").forEach((n) => {
    const p = clamp((now - t0 - 0.3) / 0.9);
    n.textContent = Math.round(Number(n.dataset.count) * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
  });
}

let lastSrc = null, shownCap = -1;
window.seek = async (now) => {
  const k = T.shots.findIndex((s) => now >= s.start && now < s.end);
  const si = k < 0 ? T.shots.length - 1 : k;
  const s = T.shots[si], prev = T.shots[si - 1];

  // You: your box moves between full screen and the bottom half
  const into = out3(clamp((now - s.start) / 0.32));
  const [y1, h1] = BOX[s.shot], [y0, h0] = prev ? BOX[prev.shot] : BOX[s.shot];
  const y = lerp(y0, y1, into), h = lerp(h0, h1, into);
  facebox.style.top = y + "px"; facebox.style.height = h + "px";
  // Your picture keeps your face in view as the box shrinks
  const shift = -((${H} - h) * 0.36);
  const fr = T.frames.filter((f) => f.t <= now + 1e-6).at(-1) || T.frames[0];
  const tf = "translateY(" + shift.toFixed(1) + "px) scale(" + fr.scale.toFixed(4) + ")";
  face.style.transform = tf; standin.style.transform = tf;

  const b = T.face.findIndex((f) => now >= f.start - 0.05 && now < f.vend);
  const beat = T.face[b < 0 ? (now < T.face[0].start ? 0 : T.face.length - 1) : b];
  if (beat.standIn) {
    face.style.display = "none"; standin.style.display = "block";
    standin.firstElementChild.textContent = T.standInLabels[T.face.indexOf(beat)];
  } else {
    standin.style.display = "none"; face.style.display = "block";
    // The clip's frame for this moment, skipping the parts cut out
    const local = clamp(now - beat.start, 0, 1e9);
    const seg = beat.segs.find((g) => local < g.out + (g.to - g.from) / beat.speed) || beat.segs.at(-1);
    const srcT = seg.from + clamp((local - seg.out) * beat.speed, 0, seg.to - seg.from);
    const n = clamp(Math.floor(srcT * ${FPS}) + 1, 1, beat.count);
    const src = beat.dir + "/" + String(n).padStart(5, "0") + ".jpg";
    if (src !== lastSrc) { face.src = src; lastSrc = src; await face.decode().catch(() => {}); }
  }

  // Cutaways: a full one fades and settles in, a top half slides down. One
  // followed by another stays up while the next comes in over it, so your
  // face doesn't flash between two pictures.
  visEls.forEach((el) => {
    const j = Number(el.dataset.shot), v = T.shots[j];
    const keep = v.into === "full" || v.into === "split";
    const on = now >= v.start && now < v.end + (keep ? 0.35 : 0);
    if (!on) { el.style.opacity = 0; return; }
    const p = out3(clamp((now - v.start) / 0.3)), q = keep ? 1 : clamp((v.end - now) / 0.12);
    const half = v.shot === "split";
    el.style.top = "0px"; el.style.height = (half ? ${H / 2} : ${H}) + "px";
    el.style.opacity = half ? Math.min(1, q * 3) : Math.min(p, q);
    el.style.transform = half ? "translateY(" + (-(1 - p) * 100).toFixed(1) + "%)" : "scale(" + (1.05 - 0.05 * p).toFixed(4) + ")";
    const img = el.querySelector(".bg img");
    if (img) img.style.transform = "scale(" + (1.03 + 0.12 * clamp((now - v.start) / (v.end - v.start + 0.4))).toFixed(4) + ")";
    inner(el, v.start, now);
  });

  // Callouts pop in with a little overshoot
  popEls.forEach((el) => {
    const p = T.pops[Number(el.dataset.pop)];
    if (now < p.start || now >= p.end) { el.style.opacity = 0; return; }
    const a = clamp((now - p.start) / 0.3), z = clamp((p.end - now) / 0.15);
    el.style.opacity = Math.min(1, a * 4) * z;
    el.style.transform = "scale(" + (0.55 + 0.45 * back(a)).toFixed(4) + ")";
    inner(el, p.start - 0.1, now);
  });

  // The end card
  if (outro) {
    const o = T.shots.find((x) => x.shot === "outro");
    // An end card that is the whole last beat (outro: true on the beat, so
    // it's voice only) is up before the line starts, so no face shows
    const p = out3(clamp((now - o.start + (o.whole ? 0.5 : 0)) / 0.5));
    outro.style.transform = "translateY(" + ((1 - p) * 100).toFixed(2) + "%)";
    [...outro.children].forEach((c, j) => {
      const q = out3(clamp((now - o.start - 0.3 - j * 0.12) / 0.5));
      c.style.opacity = q; c.style.translate = "0 " + ((1 - q) * 30).toFixed(1) + "px";
    });
  }

  // The wordmark turns dark over a cream cutaway once it has come in
  top_.classList.toggle("dark", T.shots[si].paper && (s.shot === "full" || s.shot === "split") && now - s.start > 0.15);

  // Captions: the current word lights up. They sit at the seam on a split,
  // and step aside for the end card
  cap.style.top = (s.shot === "split" ? 880 : 1380) + "px";
  const c = s.shot === "outro" ? -1 : T.captions.findIndex((x) => now >= x.start && now < x.end);
  if (c !== shownCap) {
    shownCap = c; cap.innerHTML = "";
    if (c >= 0) for (const w of T.captions[c].words) { const e = document.createElement("span"); e.textContent = w.w; cap.appendChild(e); }
    cap.classList.toggle("title", c >= 0 && T.captions[c].title);
  }
  if (c >= 0) {
    const C = T.captions[c];
    let on = 0;
    C.words.forEach((w, j) => { if (now >= w.start) on = j; });
    [...cap.children].forEach((e, j) => e.classList.toggle("on", j === on));
    cap.style.transform = "scale(" + (0.92 + 0.08 * Math.min(1, (now - C.start) / 0.12)).toFixed(3) + ")";
  }
};
window.ready = async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
};
</script></body></html>`;

// ---------------------------------------------------------------------------
// The post text and the shot list (written first, so STILLS runs update them)
// ---------------------------------------------------------------------------

const oldCredits = JSON.parse(fs.readFileSync(path.join(PHOTOS, "credits.json"), "utf8"));
// Photos of officials (photos/officials/, kept on this computer only) carry
// their credits in its people.json; a copy elsewhere under the same file name
// is credited the same way
const OFFICIALS = path.join(PHOTOS, "officials", "people.json");
const officialCredits = fs.existsSync(OFFICIALS)
  ? Object.fromEntries(Object.values(JSON.parse(fs.readFileSync(OFFICIALS, "utf8"))).flatMap((o) => o.photos.map((ph) => [ph.file, ph.credit])))
  : {};
const creditFor = (p) => (library[p] ? library[p].credit : oldCredits[p] ?? officialCredits[path.basename(p)]);
const shotsAndPops = [...beats, ...beats.flatMap((b) => [...(b.then || []), ...(b.pops || [])])];
const cardPhotos = (c) => (c ? [c.photo, ...(c.people || []).map((f) => f.photo)] : []);
const usedPhotos = shotsAndPops.flatMap((x) => [x.photo, ...cardPhotos(x.card)]).filter(Boolean);
const used = new Set(usedPhotos.map(creditFor).filter(Boolean));
const credits = [used.size ? `Photos: ${[...used].join("; ")}.` : "", MUSIC ? MUSIC_CREDIT : ""].filter(Boolean).join("\n");
fs.writeFileSync(path.join(OUT, "caption.txt"), [script.caption, credits].filter(Boolean).join("\n\n") + "\n");

// What to read: just the lines, with any delivery notes. What's on screen
// while you say them is in the script itself.
const sheet = [
  `${script.title || name}`,
  "",
  "In one take, pause about 2 seconds between numbered lines.",
  "",
  ...beats.flatMap((b, i) => [`${i + 1}. ${b.say}`, ...(b.note ? [`   [${b.note}]`] : []), ""]),
].join("\n");
fs.writeFileSync(path.join(OUT, "shotlist.txt"), sheet);

// ---------------------------------------------------------------------------
// Recording the frames
// ---------------------------------------------------------------------------

const pageFile = path.join(OUT, `${name}.html`);
fs.writeFileSync(pageFile, html);
const outFile = path.join(OUT, `${name}.mp4`);
// Chrome keeps its profile in the output folder: on Windows, deleting a
// temporary one can fail while Chrome is still letting go of it
const browser = await puppeteer.launch({
  executablePath: CHROME,
  userDataDir: path.join(OUT, "chrome-profile"),
  args: ["--hide-scrollbars", "--allow-file-access-from-files"],
});
const shoot = (page) => page.screenshot({ type: "jpeg", quality: 90, optimizeForSpeed: true, captureBeyondViewport: false });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(pageFile).href, { waitUntil: "networkidle0" });
  await page.evaluate(() => window.ready());
  // STILLS=2,15.5,40 saves just those moments as pictures, to check a look
  if (process.env.STILLS) {
    for (const t of process.env.STILLS.split(",").map(Number)) {
      await page.evaluate((t) => window.seek(t), t);
      fs.writeFileSync(path.join(OUT, `still-${t}.jpg`), await shoot(page));
    }
    console.log(`  stills in ${OUT}`);
    process.exitCode = 0;
  } else {
  // CRF 21: camera footage at 18 came to about 7.5 Mb/s, and the platforms
  // re-compress anyway, so 21 looks the same after upload at about half the
  // size. CRF=18 keeps more detail; higher numbers make smaller files.
  const ffmpeg = spawn(FFMPEG, [
    "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-i", mix,
    "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", String(process.env.CRF || 21), "-preset", "medium",
    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", outFile,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((resolve, reject) => {
    ffmpeg.on("error", reject);
    ffmpeg.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited with ${code}`))));
  });
  const total = Math.ceil(END * FPS);
  const began = Date.now();
  for (let i = 0; i < total; i++) {
    await page.evaluate((t) => window.seek(t), i / FPS);
    const jpg = await shoot(page);
    if (i === 0) fs.writeFileSync(path.join(OUT, "cover.jpg"), jpg);
    if (!ffmpeg.stdin.write(jpg)) await new Promise((r) => ffmpeg.stdin.once("drain", r));
    if (i % (FPS * 5) === 0) process.stdout.write(`  frame ${i}/${total}, ${((Date.now() - began) / 1000).toFixed(0)}s\n`);
  }
  ffmpeg.stdin.end();
  await done;
  }
} finally {
  await browser.close().catch((e) => console.warn(`  (closing Chrome: ${e.message})`));
}
if (process.env.STILLS) process.exit(0);

console.log(`  ${path.relative(process.cwd(), outFile)}`);
