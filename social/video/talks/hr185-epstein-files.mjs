// H.R. 185, the Epstein Files Transparency Act II, explained on camera.
//
// Sources: Congress.gov (H.R. 185 actions and CRS summary), the enrolled
// bill text (govinfo BILLS-119hr185enr), the original Epstein Files
// Transparency Act (H.R. 4405, Public Law 119-38) and House roll call 333.
// As of December 7, 2026 it had passed both chambers and was waiting on the
// President (presented December 4, so his deadline is December 16). Check its
// status before posting and change beat 9 if he has acted.
//
// Beat fields:
//   say      what you say in that clip; also the captions
//   shot     "face" (default), "split" or "full"
//   photo, focus, head, sub, card, look ("plain" or "paper" when no photo)
//            what a split or full shot shows
//   then     [{ at: "word", shot, ... }] a change of shot at a word
//   pops     [{ at: "word", text | tag | photo | card, until, for }]
//   frame    "tight" or "wide" for the beat's first frame
//   note     a delivery note for the shot list
// Cards: member, vote, stages, stat, list, doc (a quote from the bill) and
// sides (what each side says).

export default {
  title: "H.R. 185, the Epstein Files Transparency Act II",
  series: "Bill explained",
  // The phone's front camera saves a mirror image, and shows too much shelf
  flip: true,
  cropTop: 0.09,
  // Centers you in the frame
  cropLeft: 0.06,
  // A touch faster, like the narrated videos
  speed: 1.1,
  caption:
    "Congress voted 419–4 on a second Epstein files bill. H.R. 185, the Epstein Files Transparency Act II, lets victims, state attorneys general and members of Congress sue the Attorney General over withheld or redacted records, bars the Justice Department from using legal privileges to hold records back, requires a written reason for each redaction, and sets criminal penalties for hiding or destroying records. The Senate passed it by unanimous consent, and it now goes to the President.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #epsteinfiles #civics #transparency",
  beats: [
    {
      say: "Let's talk about this second Epstein files bill. Congress just voted 419 to 4 on it.",
      frame: "tight",
      note: "Hook. Straight into the lens, a beat of energy.",
      pops: [{ at: "419", text: "*419–4*" }],
    },
    {
      say: "Yes, this is a second one. Last year, the Epstein Files Transparency Act became law. It gave the Justice Department 30 days to publish its unclassified files on Jeffrey Epstein.",
      shot: "full",
      photo: "doj-library",
      focus: "50% 60%",
      head: "Round one",
      sub: "Epstein Files Transparency Act · Nov. 2025",
      card: {
        type: "stat",
        value: 30,
        label: "days to publish the Justice Department's files",
      },
    },
    {
      say: "So what happened? The department released files that December, but survivors and lawmakers in both parties said key documents were missing or heavily redacted.",
      shot: "split",
      photo: "national-archives",
      head: "Released, but *redacted*",
      sub: "December 2025",
    },
    {
      say: "That's where this bill comes in. It adds more enforcement, and certain groups can now take the Attorney General to court for withholding, delaying or redacting records.",
      then: [
        {
          at: "certain groups",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "Who can sue",
            items: [
              "Victims",
              "State attorneys general",
              "Members of Congress",
            ],
          },
        },
      ],
    },
    {
      say: "On top of that, the department can't use legal privileges, like attorney-client privilege, to hold records back. And every single redaction now needs a written reason.",
      then: [
        {
          at: "can't use",
          shot: "full",
          look: "paper",
          card: {
            type: "doc",
            label: "H.R. 185 · Section 2(b)",
            text: "The Attorney General of the United States may not invoke *any common law privilege* … to withhold, delay, or redact any record",
          },
        },
        { at: "And every", shot: "face" },
      ],
      pops: [
        { at: "every single", text: "Every redaction: *a written reason*" },
      ],
    },
    {
      say: "First, victims can get the full, unredacted records about themselves, and second, members of Congress get unredacted access within seven days of asking.",
      pops: [
        {
          at: "Victims",
          tag: "Victims: their own records",
          until: "and second",
        },
        {
          at: "seven days",
          card: {
            type: "stat",
            value: 7,
            label: "days to give members of Congress access",
          },
        },
      ],
    },
    {
      say: "As an additional safeguard, Justice Department officials who hide, destroy or falsify these records can face criminal penalties.",
      shot: "full",
      photo: "doj-library",
      focus: "30% 50%",
      head: "*Criminal penalties* for hiding records",
    },
    {
      say: "As for the vote, the bill passed the House 419 to 4, and the next day, the Senate passed it by unanimous consent.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "House · December 1, 2026",
        yea: 419,
        nay: 4,
        bill: "All 4 no votes: Republicans",
      },
      then: [
        {
          at: "the next day",
          shot: "split",
          photo: "capitol-dome-night",
          head: "Senate: *no objections*",
          sub: "December 2, 2026",
        },
      ],
    },
    {
      say: "Now it's on the President's desk. He has ten days, not counting Sundays, to sign it or veto it.",
      note: "Presented to him December 4; his deadline is December 16. Check the bill's status first; if he's signed it, say so here.",
      pops: [{ at: "ten days", tag: "10 days · Sundays don't count" }],
    },
    {
      say: "We explain bills like this every week. Find them all at unuminitiative.com.",
      note: "Voice only, over the end card. Not recorded for this video: it uses the same line from the BAAJA video.",
      clip: "hr2347-permitting/15",
      outro: true,
      head: "Congress Weekly",
      sub: "Every major bill that moved, in plain English. Free, every Monday.",
    },
  ],
};
