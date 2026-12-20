// The December 2026 government funding fight, explained on camera as a
// mid-fight update: the Senate's year-end package (H.R. 2913) failed to
// advance, and the House passed a narrower stopgap (H.R. 1520). See
// hr185-epstein-files.mjs for the beat fields.
//
// Sources (government records first):
//   Congressional Record, Dec. 9, 2026 (Vol. 172, No. 187):
//     S6088-S6089, "Government Funding": Thune's floor remarks listing what
//       the Senate package holds (stopgap, the MilCon-VA and Legislative
//       Branch bills, the defense authorization bill, the farm bill, health
//       care extenders, air traffic control money), his "one vehicle" line,
//       and his exchange with Sen. King saying limits on Iran spending were
//       "not in this bill yet".
//     H6616-H6644: the text of H.Res. 1689 (the House's amendment to H.R.
//       1520, with its table of contents and the March 19, 2027 date) and
//       the floor debate: Rep. DeLauro on the White House's $235 billion
//       defense request being stripped out, Rep. Cole on "not one Chamber
//       trying to jam the other", Rep. McCollum on the 120th Congress.
//   Congress.gov: H.R. 1520 and H.R. 2913 actions (Thune's motion to
//   reconsider vote 300; his motion to concur in the House amendment and
//   cloture filing on H.R. 1520, Dec. 9).
//   House roll call 343 (H.Res. 1689, Dec. 9): 344-74; yes 183 R, 160 D,
//   1 I; no 24 R, 50 D.
//   Senate roll call 300 (Dec. 9): cloture on the motion to proceed to H.R.
//   2913 rejected 45-50. Yes: 45 R. No: 42 D, 2 I, and 6 R (Kennedy, Lee,
//   Paul, Schmitt, Scott of Florida, Thune). Not voting: 3 D, 2 R.
//   Who controls the 120th Congress: our November 4 election posts.
//
// This is a mid-fight update as of December 10-11; it doesn't cover the
// Senate's vote on the House bill.

export default {
  title: "The December funding fight",
  series: "Bill explained",
  // Same camera setup as the other talking-head videos
  flip: true,
  cropTop: 0.09,
  cropBottom: 0.08,
  speed: 1.1,
  caption:
    "Government funding runs out at midnight Friday, December 11, and the House and Senate have two different plans to keep it open.\n\nThe Senate's plan, H.R. 2913, is one big year-end package: a stopgap, full-year funding for military construction and veterans' programs and for Congress's own budget, the annual defense bill, the farm bill, health programs and air traffic control money. On December 9 it fell short on a procedural vote, 45–50, with 60 needed. Every Democrat who voted said no, and six Republicans joined them, including Majority Leader John Thune, which lets him bring it back up.\n\nThe House's plan, H.R. 1520, passed 344–74 the same day. It keeps most of the government running at current levels through March 19, fully funds military construction and veterans' programs and Congress's budget for the year, and extends some health and veterans' programs, but leaves out the defense and farm bills.\n\nIf the House plan becomes law, the other ten yearly funding bills are left for the new Congress, which Democrats will control.\n\nSources: Congressional Record (December 9, 2026), Congress.gov, House roll call 343, Senate roll call 300.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #shutdown #governmentfunding #civics",
  beats: [
    {
      say: "Is the government going to shut down again?",
      frame: "tight",
      // The thumbnail frame: the whole line as a title, you, and a small
      // photo of the Capitol in the corner
      title: true,
      pops: [{ photo: "capitol-dome", corner: true, label: "U.S. Capitol" }],
      note: "Hook, part one. This frame is the thumbnail: look into the lens.",
    },
    {
      say: "Funding runs out at midnight Friday, and the House and Senate have two very different plans to keep it open.",
      frame: "wide",
      note: 'Hook, part two. Land on "two very different plans".',
      pops: [
        {
          at: "midnight Friday",
          tag: "Deadline: Dec. 11, midnight",
          until: "and the House",
        },
        { at: "two very different", text: "*Two* plans" },
      ],
    },
    {
      // Thune's floor remarks, Congressional Record S6088-S6089
      say: "The Senate's plan, H.R. 2913, is one giant year-end package. Along with a stopgap to keep the government open, it also carries the yearly defense bill, the farm bill, health programs, and money for air traffic control.",
      shot: "split",
      photo: "capitol-dome",
      head: "Plan A: the *Senate*",
      sub: "H.R. 2913 · One big year-end package",
      then: [
        {
          at: "Along with",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "The Senate's package",
            items: [
              "Stopgap funding",
              "The defense bill",
              "The farm bill",
              "Health programs",
              "Air traffic control money",
            ],
          },
        },
      ],
    },
    {
      // H.R. 2913 is the Ukraine Support Act (Rep. Meeks), passed by the
      // House 226-195 in June 2026; the Senate moved to proceed to it as the
      // vehicle for the package.
      say: "And yes, that's HR 2913, a House bill number. Spending bills traditionally start in the House, so the Senate is using an older House bill as a shell for this package.",
      note: "A quick aside; keep it light.",
      pops: [{ at: "House bill number", tag: "H.R. = a House bill" }],
    },
    {
      // Thune on the floor, Congressional Record S6088
      say: "On the Senate floor, Majority Leader John Thune said the most efficient way to get it all done is to put it on one vehicle.",
      note: "His reasoning, in his words. Even tone.",
      shot: "split",
      look: "paper",
      card: {
        type: "member",
        id: "T000250",
        party: "R",
        name: "Sen. John Thune",
        detail: "Senate Majority Leader · R-South Dakota",
      },
      pops: [{ at: "one vehicle", text: '"Put them on *one vehicle*"' }],
    },
    {
      // H.Res. 1689's text: Division A moves the end date to March 19, 2027;
      // Divisions B and C are the full-year bills.
      say: "The House's plan, H.R. 1520, is narrower. It keeps most of the government running at today's levels until March 19, and fully funds two pieces for the whole year: military construction and veterans' programs, and Congress's own budget.",
      shot: "split",
      photo: "capitol-dusk",
      head: "Plan B: the *House*",
      sub: "H.R. 1520 · A narrower stopgap",
      then: [
        {
          at: "and fully funds",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "Funded for the full year",
            items: [
              "Military construction and the VA",
              "Congress's own budget",
            ],
          },
        },
      ],
      pops: [{ at: "March 19", tag: "Funded through March 19" }],
    },
    {
      // H.Res. 1689's table of contents: Division D (health), F (surface
      // transportation), H (VA extenders). No defense authorization or farm
      // bill.
      say: "It also extends some health programs, but it leaves out the defense bill and the farm bill.",
      pops: [
        { at: "leaves out", text: "Left out: *defense* and *farm* bills" },
      ],
    },
    {
      // House roll call 343: yes 183 R, 160 D, 1 I; no 24 R, 50 D. Under
      // suspension of the rules, so it needed two-thirds.
      say: "On Wednesday, the House passed it 344 to 74. It needed a two-thirds majority, and it got votes from both parties: 183 Republicans and 160 Democrats.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "House · December 9, 2026",
        yea: 344,
        nay: 74,
        bill: "Yes: 183 Republicans, 160 Democrats",
      },
    },
    {
      // Senate roll call 300: no votes were 42 D, 2 I and 6 R; 3 D didn't vote
      say: "That same day, the Senate's bill needed 60 votes just to start debate, but it only got 45. Every Democrat who voted said no, and six Republicans joined them.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "Senate · December 9, 2026",
        yea: 45,
        nay: 50,
        bill: "60 needed to start debate",
      },
      then: [
        {
          at: "six Republicans",
          shot: "split",
          look: "paper",
          card: {
            type: "people",
            label: "The six Republicans who voted no",
            people: [
              { id: "T000250", party: "R", name: "John Thune", detail: "South Dakota" },
              { id: "K000393", party: "R", name: "John Kennedy", detail: "Louisiana" },
              { id: "L000577", party: "R", name: "Mike Lee", detail: "Utah" },
              { id: "P000603", party: "R", name: "Rand Paul", detail: "Kentucky" },
              { id: "S001227", party: "R", name: "Eric Schmitt", detail: "Missouri" },
              { id: "S001217", party: "R", name: "Rick Scott", detail: "Florida" },
            ],
          },
        },
      ],
    },
    {
      // H.R. 2913 actions: Thune entered a motion to reconsider vote 300. Only
      // a senator who voted on the winning side can move to reconsider.
      say: "One of those six was John Thune himself. This was likely a procedural move: only someone on the winning side can bring the vote back up later, something he might have in mind.",
      note: "A quick aside; keep it light.",
      // Keeps the six faces up from the end of the last beat
      shot: "split",
      look: "paper",
      card: {
        type: "people",
        label: "The six Republicans who voted no",
        people: [
          { id: "T000250", party: "R", name: "John Thune", detail: "South Dakota" },
          { id: "K000393", party: "R", name: "John Kennedy", detail: "Louisiana" },
          { id: "L000577", party: "R", name: "Mike Lee", detail: "Utah" },
          { id: "P000603", party: "R", name: "Rand Paul", detail: "Kentucky" },
          { id: "S001227", party: "R", name: "Eric Schmitt", detail: "Missouri" },
          { id: "S001217", party: "R", name: "Rick Scott", detail: "Florida" },
        ],
      },
      pops: [{ at: "procedural", tag: "A procedural move" }],
    },
    {
      // Thune and Sen. King on the floor, Congressional Record S6089
      say: "So why did Democrats vote no? A big reason is Iran. Thune himself said limits on spending money for offensive strikes in Iran were still being negotiated, and weren't in the bill yet.",
      pops: [
        {
          at: "why did Democrats",
          text: "Why Democrats *voted no*",
          until: "A big reason",
        },
        { at: "Thune himself", photo: "members/T000250.jpg", focus: "50% 22%", label: "Sen. John Thune, Majority Leader", until: "weren't in" },
        { at: "weren't in the bill", tag: '"Not in this bill yet"' },
      ],
    },
    {
      // Rep. DeLauro on the House floor, Congressional Record H6616-H6644
      say: "Over in the House, top Democratic appropriator Rosa DeLauro said the White House pushed to attach 235 billion dollars in extra defense money, and that Democrats got it stripped out.",
      note: "Her claim, attributed. Even tone.",
      shot: "split",
      look: "paper",
      card: {
        type: "member",
        id: "D000216",
        party: "D",
        name: "Rep. Rosa DeLauro",
        detail: "Top Democrat, House Appropriations · D-Connecticut",
      },
      pops: [{ at: "235 billion", text: "*$235 billion* in defense money" }],
    },
    {
      // Rep. Cole on the House floor, Congressional Record H6643-H6644
      say: "And the committee's Republican chairman, Tom Cole, said the House bill buys time to keep negotiating, instead of one chamber trying to jam the other.",
      note: "His words, attributed. Even tone.",
      shot: "split",
      look: "paper",
      card: {
        type: "member",
        id: "C001053",
        party: "R",
        name: "Rep. Tom Cole",
        detail: "Chairman, House Appropriations · R-Oklahoma",
      },
      pops: [
        { at: "jam", text: '"Not one Chamber trying to *jam* the other"' },
      ],
    },
    {
      // H.R. 1520 actions, Dec. 9: Thune moved to concur in the House
      // amendment and filed cloture on that motion.
      say: "Now it's on the Senate. Thune has filed to take up the House's bill before Friday's deadline.",
      shot: "split",
      photo: "capitol-dome-night",
      head: "Now: the *Senate*",
      sub: "The House bill, H.R. 1520",
      then: [
        {
          at: "Thune has filed",
          shot: "split",
          look: "paper",
          card: {
            type: "member",
            id: "T000250",
            party: "R",
            name: "Sen. John Thune",
            detail: "Senate Majority Leader · R-South Dakota",
          },
        },
      ],
    },
    {
      // Twelve regular appropriations bills fund the government each year;
      // H.R. 1520 enacts two (Legislative Branch, MilCon-VA). Rep. McCollum:
      // the 120th Congress starts January 3, 2027. Democrats won both
      // chambers (our November 4 posts).
      say: "If it passes, the fight moves to March 19. Congress passes 12 funding bills every year, and this finishes just two. The other ten are left for the new Congress, which Democrats will control.",
      note: "This explains the March deadline: the stopgap only buys time.",
      then: [
        {
          // The 12 regular appropriations bills, by subcommittee; H.R. 1520
          // enacts Legislative Branch and Military Construction-VA.
          at: "Congress passes",
          shot: "full",
          look: "paper",
          head: "12 yearly funding bills",
          sub: "Highlighted: done in the House plan",
          card: {
            type: "list",
            compact: true,
            items: [
              "Agriculture",
              "Commerce, Justice, Science",
              "Defense",
              "Energy and Water",
              "Financial Services",
              "Homeland Security",
              "Interior and Environment",
              "Labor, Health, Education",
              "*Legislative Branch*",
              "*Military Construction and VA*",
              "State and Foreign Aid",
              "Transportation and Housing",
            ],
          },
        },
        {
          at: "The other ten",
          shot: "split",
          look: "paper",
          card: {
            type: "stat",
            value: 10,
            label: "of 12 yearly funding bills still unfinished",
          },
        },
      ],
      pops: [
        {
          at: "March 19",
          text: "Next deadline: *March 19*",
          until: "Congress passes",
        },
        { at: "new Congress", tag: "New Congress: January 3" },
      ],
    },
    {
      say: "We explain bills like this every week. Find them all at unuminitiative.com.",
      note: "Voice only, over the end card. Record it with the rest of the take.",
      outro: true,
      url: "unuminitiative.com",
      head: "Congress Weekly",
      sub: "Every major bill that moved, in plain English. Free, every Monday.",
    },
  ],
};
