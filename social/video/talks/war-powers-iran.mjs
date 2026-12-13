// The Iran War Powers resolutions (H.Con.Res. 126, 127, 93 and the rest),
// explained on camera: why the same long title keeps coming up, what a
// section 5(c) concurrent resolution does, and why passing one hasn't ended
// anything. See hr185-epstein-files.mjs for the beat fields.
//
// Sources (government records first):
//   War Powers Resolution (50 U.S.C. 1541-1550), passed Nov. 7, 1973 over
//   President Nixon's veto. Section 5(c): forces in hostilities without a
//   declaration of war or specific authorization "shall be removed by the
//   President if the Congress so directs by concurrent resolution". Section
//   7: such a resolution is reported within 15 days and then voted on.
//   INS v. Chadha, 462 U.S. 919 (1983): Congress can't bind the executive
//   without passing both chambers and presenting the measure to the
//   President. CRS In Focus IF13134 (cited in the CRS summaries of these
//   resolutions) on the War Powers Resolution.
//   Congress.gov, 119th Congress: 29 House concurrent resolutions titled
//   "Directing the President, pursuant to section 5(c) of the War Powers
//   Resolution..." (H.Con.Res. 38-127), 23 of them on Iran (H.Con.Res. 127
//   covers Iran and Ukraine). Actions for each:
//     H.Con.Res. 38 (Massie): failed House 212-219, Mar. 5, 2026
//     H.Con.Res. 40 (Meeks): failed House 213-214, Apr. 16
//     H.Con.Res. 75 (Gottheimer): failed House 212-212, May 14
//     H.Con.Res. 86 (Meeks): passed House 215-208, June 3 (roll 199: 211 D
//       and 4 R yes); passed Senate 50-48, June 23 (vote 184)
//     H.Con.Res. 89 (Jayapal): passed House 214-208, July 23; failed Senate
//       49-50, Sept. 24 (vote 244)
//     H.Con.Res. 93 (Moulton): passed House 220-204, Sept. 15; failed Senate
//       48-51, Nov. 19 (vote 269)
//     H.Con.Res. 126 (Massie): passed House 213-208, Dec. 10 (roll 354: yes
//       209 D, 4 R; no 207 R, 1 I); referred to Senate Foreign Relations
//       Dec. 11
//     H.Con.Res. 127 (Luna): Iran and Ukraine, submitted Dec. 8
//   News, for what the records don't give: CBS News and Benzinga (Dec. 10-11,
//   2026) on the four Republicans on H.Con.Res. 126 (Massie, Fitzpatrick,
//   Mace, Davidson) and the administration calling the War Powers
//   Resolution unconstitutional; CNBC (Dec. 11) on concurrent resolutions not
//   having the force of law; Senate vote 184 coverage for the four
//   Republican senators on H.Con.Res. 86 (Cassidy, Collins, Murkowski,
//   Paul).

export default {
  title: "Why the House keeps voting on the same Iran resolution",
  series: "Bill explained",
  // Same camera setup as the other talking-head videos
  flip: true,
  cropTop: 0.09,
  cropBottom: 0.08,
  speed: 1.15,
  caption:
    "On December 10, the House passed H.Con.Res. 126, Rep. Thomas Massie's resolution directing the President to remove U.S. forces from hostilities with Iran, 213–208. It's the fourth Iran war powers resolution the House has passed this year, and one of 29 War Powers resolutions filed in the House this Congress.\n\nThey all come from section 5(c) of the 1973 War Powers Resolution, which says Congress can order troops out of unauthorized hostilities with a concurrent resolution: one that passes both chambers but never goes to the President. The law also puts them on a fast track, which is why they keep reaching the floor.\n\nOne, H.Con.Res. 86, passed both chambers in June. But in 1983, the Supreme Court ruled in INS v. Chadha that Congress can't bind the executive branch without sending a bill to the President, and many legal experts say that leaves section 5(c) unenforceable. The administration argues the War Powers Resolution itself is unconstitutional. The Senate voted down the next two, in September and November, and H.Con.Res. 126 now goes to the Senate.\n\nSources: Congress.gov, House roll call 354, Senate votes 184, 244 and 269, the War Powers Resolution, INS v. Chadha, Congressional Research Service, CBS News, CNBC.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #warpowers #iran #civics",
  beats: [
    {
      say: "Is the Iran resolution actually going to do anything?",
      frame: "tight",
      // The thumbnail frame: the whole line as a title, you, and a small
      // photo of the Pentagon in the corner
      title: true,
      pops: [
        { photo: "pentagon", corner: true, big: true, label: "The Pentagon" },
      ],
      note: "Hook, part one. This frame is the thumbnail: look into the lens.",
    },
    {
      // H.Con.Res. 126 actions and roll 354; the passed list above
      say: "The House seemingly keeps voting on the same Iran resolution. On Wednesday, it passed again, 213 to 208. That's the fourth time this year the House has voted to pull U.S. forces out of fighting with Iran.",
      frame: "wide",
      note: 'Hook, part two. Land on "the fourth time".',
      pops: [
        { at: "213 to 208", tag: "Passed 213–208", until: "That's the fourth" },
        { at: "the fourth time", text: "The *fourth* time this year" },
      ],
    },
    {
      // The title every one of these shares
      say: "If you follow Congress, you've probably seen the title. Directing the President, pursuant to section 5(c) of the War Powers Resolution, to remove U.S. Armed Forces from hostilities with Iran.",
      note: "Read the title a little slower, like you're quoting it.",
      shot: "split",
      look: "paper",
      card: {
        type: "doc",
        label: "H.Con.Res. 126 · and 22 others",
        text: "Directing the President, pursuant to *section 5(c)* of the War Powers Resolution, to remove United States Armed Forces from hostilities with *Iran*.",
      },
    },
    {
      // The War Powers Resolution, passed over Nixon's veto, Nov. 7, 1973
      say: "So what is the War Powers Resolution? Congress passed it in 1973, after Vietnam, over President Nixon's veto. The idea was that the President can't keep troops in a war that Congress never approved.",
      shot: "split",
      photo: "capitol-dome-clouds",
      head: "The War Powers *Resolution*",
      sub: "1973 · Passed over Nixon's veto",
    },
    {
      // Section 5(c)
      say: "Section 5(c) says that if troops are fighting without Congress's approval, Congress can order them out with a concurrent resolution. That's one that passes the House and Senate, but never goes to the President.",
      shot: "split",
      look: "paper",
      card: {
        type: "list",
        label: "A section 5(c) resolution",
        items: [
          "Passes the House",
          "Passes the Senate",
          ["Skips the President", "No signature, no veto"],
        ],
      },
    },
    {
      // Section 7's deadlines; any member can file one
      say: "The law also puts these on a fast track, so they can't just sit in committee. Any member can file one and eventually force a vote.",
      pops: [{ at: "fast track", tag: "A guaranteed vote" }],
    },
    {
      // Congress.gov title search, 119th Congress
      say: "And a lot of members have. This Congress alone, there have been 29 of these in the House, and 23 of them are about Iran.",
      // Every Iran one, by H.Con.Res. number and sponsor; the four the House
      // passed are highlighted
      shot: "full",
      look: "paper",
      head: "*23* Iran resolutions",
      sub: "Highlighted: passed the House",
      card: {
        type: "list",
        compact: true,
        plain: true,
        items: [
              "No. 38 · Massie (R)",
              "No. 40 · Meeks (D)",
              "No. 75 · Gottheimer (D)",
              "*No. 86 · Meeks (D)*",
              "No. 87 · Khanna (D)",
              "No. 88 · Huffman (D)",
              "*No. 89 · Jayapal (D)*",
              "No. 91 · Dexter (D)",
              "No. 92 · Garamendi (D)",
              "*No. 93 · Moulton (D)*",
              "No. 94 · García (D)",
              "No. 95 · Balint (D)",
              "No. 99 · Velázquez (D)",
              "No. 100 · Foushee (D)",
              "No. 101 · Jacobs (D)",
              "No. 102 · Randall (D)",
              "No. 103 · Amo (D)",
              "No. 104 · Brown (D)",
              "No. 105 · Jackson (D)",
              "No. 110 · Walkinshaw (D)",
              "No. 117 · Houlahan (D)",
              "*No. 126 · Massie (R)*",
              "No. 127 · Luna (R)",
        ],
      },
    },
    {
      // H.Con.Res. 38, 40 and 75
      say: "The first few failed. In March, by seven votes. In April, by one. And in May, it was a 212 to 212 tie, which means it fails.",
      shot: "split",
      look: "paper",
      card: {
        type: "list",
        label: "2026 in the House",
        items: [
          ["March", "Failed, 212–219"],
          ["April", "Failed, 213–214"],
          ["May", "Tied 212–212, so it failed"],
        ],
      },
    },
    {
      // H.Con.Res. 86: House roll 199, Senate vote 184
      say: "Then in June, one passed both chambers. The House voted 215 to 208, and the Senate 50 to 48, with four Republican senators voting yes.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "H.Con.Res. 86 · Senate · June 23, 2026",
        yea: 50,
        nay: 48,
        bill: "Passed the House first, 215–208",
      },
      // Section 7's fast track: a simple majority, no 60-vote filibuster rule
      pops: [{ at: "Senate 50 to 48", tag: "Fast track: a simple majority", until: "with four" }],
      then: [
        {
          at: "four Republican senators",
          shot: "split",
          look: "paper",
          card: {
            type: "people",
            label: "Republicans who voted yes",
            people: [
              {
                id: "C001075",
                party: "R",
                name: "Bill Cassidy",
                detail: "Louisiana",
              },
              {
                id: "C001035",
                party: "R",
                name: "Susan Collins",
                detail: "Maine",
              },
              {
                id: "M001153",
                party: "R",
                name: "Lisa Murkowski",
                detail: "Alaska",
              },
              {
                id: "P000603",
                party: "R",
                name: "Rand Paul",
                detail: "Kentucky",
              },
            ],
            cols: 4,
          },
        },
      ],
    },
    {
      // INS v. Chadha (1983); CRS; CNBC
      say: "So did the troops come home? No. In 1983, the Supreme Court ruled that Congress can't bind the President with something he never gets to sign or veto. Many legal experts say that makes section 5(c) unenforceable, though no court has ruled on it directly.",
      note: "The key turn of the video. Even tone.",
      pops: [
        {
          at: "did the troops",
          text: "Did the troops *come home*?",
          until: "In 1983",
        },
      ],
      then: [
        {
          at: "In 1983",
          shot: "split",
          photo: "supreme-court",
          head: "*INS v. Chadha*, 1983",
          sub: "No law without the President's signature or veto",
        },
      ],
    },
    {
      // CBS News, Dec. 10-11, 2026
      say: "The White House goes further, and argues the War Powers Resolution itself is unconstitutional.",
      shot: "split",
      photo: "white-house-dusk",
      head: "The *White House*",
      sub: "The 1973 law is unconstitutional",
    },
    {
      // H.Con.Res. 89 and 93: Senate votes 244 and 269
      say: "After June, the House passed two more, including Seth Moulton's in September. But the Senate voted both down, 49 to 50, then 48 to 51.",
      pops: [
        {
          at: "Seth Moulton's",
          photo: "members/M001196.jpg",
          focus: "50% 25%",
          label: "Rep. Seth Moulton, D-Massachusetts",
          until: "But the Senate",
        },
      ],
      then: [
        {
          at: "But the Senate",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "Since June, in the Senate",
            items: [
              ["September", "Failed, 49–50"],
              ["November", "Failed, 48–51"],
            ],
          },
        },
      ],
    },
    {
      // H.Con.Res. 126, roll 354: yes 209 D, 4 R
      say: "This week's came from Republican Thomas Massie. Every Democrat who voted said yes, along with four Republicans.",
      shot: "split",
      look: "paper",
      card: {
        type: "member",
        id: "M001184",
        party: "R",
        name: "Rep. Thomas Massie",
        detail: "Sponsor, H.Con.Res. 126 · R-Kentucky",
      },
      then: [
        {
          at: "along with four",
          shot: "split",
          look: "paper",
          card: {
            type: "people",
            label: "Republicans who voted yes",
            people: [
              {
                id: "M001184",
                party: "R",
                name: "Thomas Massie",
                detail: "Kentucky",
              },
              {
                id: "F000466",
                party: "R",
                name: "Brian Fitzpatrick",
                detail: "Pennsylvania",
              },
              {
                id: "M000194",
                party: "R",
                name: "Nancy Mace",
                detail: "South Carolina",
              },
              {
                id: "D000626",
                party: "R",
                name: "Warren Davidson",
                detail: "Ohio",
              },
            ],
            cols: 4,
          },
        },
      ],
    },
    {
      // H.Con.Res. 126 referred to Senate Foreign Relations Dec. 11;
      // H.Con.Res. 127 submitted Dec. 8
      say: "Now it heads to the Senate. And there's already another one waiting: Anna Paulina Luna filed one this week that covers both Iran and Ukraine.",
      pops: [
        {
          at: "heads to the Senate",
          tag: "Next: the Senate",
          until: "And there's",
        },
        {
          at: "Anna Paulina Luna",
          photo: "members/L000596.jpg",
          focus: "50% 25%",
          label: "Rep. Anna Paulina Luna, R-Florida",
        },
      ],
    },
    {
      say: "So even if it can't force anything, each vote puts every member of Congress on the record about this war.",
      note: "The takeaway. Slow down a little.",
      pops: [{ at: "on the record", text: "Every member, *on the record*" }],
    },
    {
      say: "We explain bills like this every week. Find them all at unuminitiative.com.",
      note: "Shared sign-off: uses the permitting video's clip.",
      clip: "hr2347-permitting/15",
      outro: true,
      head: "Congress Weekly",
      sub: "Every major bill that moved, in plain English. Free, every Monday.",
    },
  ],
};
