// H.R. 2347, the Bipartisan American Affordability and Jobs Act of 2026,
// explained on camera. See hr185-epstein-files.mjs for the beat fields.
//
// Sources:
//   Facts: Congress.gov (H.R. 2347 actions and the CRS summary of the
//   Senate-passed version), Senate roll call 270, House roll call 332, and the
//   Senate Energy Committee's release naming the package's four authors.
//   Signed December 3, 2026 (Public Law 119-155).
//   The debate: Bipartisan Policy Center, "Explaining the Senate Permitting
//   Bill"; Earthjustice, BAAJA impact guide; CBS News, "What to know about the
//   bipartisan permitting reform law and why it's controversial" (Dec. 3,
//   2026); Courier Newsroom, "Why Are Democrats So Divided?" (Dec. 3, 2026).
//   CBS gives 44 House Democrats voting yes; the roll call says 46.

export default {
  title: "H.R. 2347, the Bipartisan American Affordability and Jobs Act",
  series: "Bill explained",
  // The phone's front camera saves a mirror image, and shows too much shelf
  flip: true,
  cropTop: 0.09,
  // Centers you in the frame
  cropLeft: 0.06,
  // A touch faster, like the narrated videos
  speed: 1.1,
  caption:
    "H.R. 2347 began as a short bill to stop taxing damages that survivors of sexual abuse win in court. The Senate replaced the whole bill with the Bipartisan American Affordability and Jobs Act, a permitting package with the survivors' tax break tucked inside. It narrows which projects need full environmental reviews, shortens Clean Water Act and endangered species permit timelines, limits court challenges, expands federal authority over interstate power lines, and sets protections for ratepayers from the costs of large data centers. The Senate passed it 62–33, the House agreed 249–176, and the President signed it on December 3.\n\nSupporters say it will get power plants and power lines built faster and lower power bills. Environmental groups and most House Democrats, including minority leader Hakeem Jeffries, opposed it, saying it goes too far on environmental reviews and tribal rights and doesn't guarantee approvals for wind and solar. 46 House Democrats and 14 Senate Democrats, including Chuck Schumer, voted yes.\n\nSources: Congress.gov, House roll call 332, Senate roll call 270, Bipartisan Policy Center, Earthjustice, CBS News, Courier Newsroom.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #energy #permitting #civics",
  beats: [
    {
      say: "Let's talk about BAAJA.",
      frame: "tight",
      note: "Hook, part one.",
    },
    {
      say: "BAAJA started as a short tax bill, but contentious votes and controversial changes have made it the biggest bill of last week.",
      frame: "wide",
      note: 'Hook, part two. Land on "biggest bill".',
      pops: [
        { at: "short tax bill", tag: "H.R. 2347", until: "but contentious" },
        { at: "biggest bill", text: "The *biggest bill* of last week" },
      ],
    },
    {
      say: "In April, the House passed H.R. 2347 by voice vote. The goal was simple: stop taxing most damages that survivors of sexual abuse win in court.",
      shot: "split",
      photo: "capitol-dome",
      head: "How it *started*",
      sub: "Survivor Justice Tax Prevention Act",
    },
    {
      say: "But then in November, the Senate replaced the whole bill with a bipartisan permitting package, with the survivors' tax break only tucked inside.",
      then: [
        {
          at: "a bipartisan",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "The Senate package's authors",
            items: [
              ["Martin Heinrich", "D-N.M."],
              ["Mike Lee", "R-Utah"],
              ["Shelley Moore Capito", "R-W.Va."],
              ["Sheldon Whitehouse", "D-R.I."],
            ],
          },
        },
      ],
    },
    {
      say: "Permitting, in this context, is the approval a big project needs before it's built.",
      pops: [{ at: "Permitting", text: "Permitting = *permission to build*" }],
    },
    {
      say: "Here's what the law actually does. It narrows which projects need a full environmental review, shortens deadlines for Clean Water Act permits and endangered species permits, and limits how projects can be challenged in court.",
      shot: "full",
      photo: "power-lines-texas",
      head: "What *changes*",
      card: {
        type: "list",
        items: [
          "Fewer full environmental reviews",
          "Faster water and wildlife permits",
          "Limits on court challenges",
        ],
      },
    },
    {
      say: "It also gives federal regulators more say over power lines that cross state lines, and it speeds up approvals for geothermal, hydropower, nuclear and offshore energy.",
      shot: "full",
      photo: "power-lines-alabama",
      head: "More *power lines*",
      sub: "Across state lines",
      then: [
        {
          at: "speeds up",
          shot: "full",
          photo: "nuclear-plant",
          head: "Faster *energy projects*",
          sub: "Geothermal · Hydropower · Nuclear · Offshore",
        },
      ],
    },
    {
      say: "Notably, it also tells regulators to protect household power bills from the cost of serving big data centers.",
      pops: [{ at: "protect", tag: "Ratepayer protections" }],
    },
    {
      say: "So if it is bipartisan, why is it so controversial? Well supporters say that it'll get power plants and power lines built faster and lower electric bills, but environmental groups say that it weakens reviews that protect air, water and wildlife.",
      pops: [
        {
          at: "controversial",
          text: "Why it's *controversial*",
          until: "Supporters",
        },
      ],
      then: [
        {
          at: "Supporters",
          shot: "split",
          look: "paper",
          card: {
            type: "sides",
            sides: [
              {
                label: "Supporters",
                text: "Gets power plants and lines built faster, and lowers power bills",
              },
              {
                label: "Environmental groups",
                text: "Weakens reviews that protect air, water and wildlife",
              },
            ],
          },
        },
      ],
    },
    {
      // Sources: Bipartisan Policy Center's explainer (reviews' length) and
      // Sen. Whitehouse via CBS News (data centers paying for grid upgrades)
      say: "In response, the supporters say that reviews that used to take weeks or months now drag on for years, but this law speeds them up. They also like that it makes data centers pay for their own grid upgrades.",
      note: "Even tone; these are the supporters' points, not ours.",
      pops: [
        {
          at: "weeks or months",
          text: "Reviews: weeks or months → *years*",
          until: "They also",
        },
      ],
    },
    {
      // Sources: Bipartisan Policy Center's explainer (the 150-day limit,
      // projects continuing on remand)
      say: "Other critics, though, point to the courts. People now only get 150 days to challenge a project's environmental review, down from as long as six years, and a project can keep going even while a flawed review is redone.",
      note: "Even tone; these are the critics' points, not ours.",
      then: [
        {
          at: "People now",
          shot: "split",
          look: "paper",
          card: {
            type: "stat",
            value: 150,
            label:
              "days to sue over an environmental review, down from up to 6 years",
          },
        },
        {
          at: "and a project",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "What critics point to",
            items: [
              "150 days to sue, down from up to 6 years",
              "Projects keep going while flawed reviews are redone",
            ],
          },
        },
      ],
    },
    {
      // Senate roll call 270: R 47-2, D 14-30, I 1-1 (King yes, Sanders
      // no), Schumer yes. House roll call 332: R 202-11, D 46-165, I 1-0.
      say: "The vote wasn't close in the Senate: in November, it passed 62 to 33, with Democratic leader Chuck Schumer voting yes. The House agreed 249 to 176, with 46 Democrats voting yes and 11 Republicans voting no.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "Senate · November 19, 2026",
        yea: 62,
        nay: 33,
        bill: "Including Democratic leader Chuck Schumer",
      },
      then: [
        {
          at: "The House",
          shot: "split",
          look: "paper",
          card: {
            type: "vote",
            label: "House · December 1, 2026",
            yea: 249,
            nay: 176,
            bill: "46 Democrats yes · 11 Republicans no",
          },
        },
      ],
    },
    {
      // Sources: CBS News and Courier Newsroom (Jeffries's reasons: NEPA
      // changes, tribal sovereignty, project certainty; Democrats' distrust of
      // the administration on wind and solar)
      say: "Here's where it gets messy for Democrats. Most House Dems, including minority leader Hakeem Jeffries, voted no, saying it goes too far on environmental reviews and tribal rights. And many don't trust the Trump administration to approve wind and solar as readily as oil and gas.",
      note: "This is why some voters are angry at the Democrats who voted yes. Keep it their reasons, in their words.",
      shot: "split",
      look: "paper",
      card: {
        type: "list",
        label: "Why most House Democrats voted no",
        items: [
          "Goes too far on environmental reviews",
          "Weakens tribal rights",
          "No guarantee wind and solar get approved",
        ],
      },
    },
    {
      // Sources: Courier Newsroom ("an imperfect but meaningful compromise";
      // Rep. Huffman: "I'm going to hold them to their word")
      say: "The Democrats who voted yes called it an imperfect compromise that gets clean energy and power lines built faster. Opponents like Jared Huffman say they'll hold them to their promise to fix the bad parts next year. And last week, the President signed it into law.",
      pops: [
        {
          at: "imperfect compromise",
          tag: "Democrats who voted yes",
          until: "Opponents",
        },
      ],
      then: [
        {
          at: "the President",
          shot: "split",
          photo: "white-house-dusk",
          head: "*Signed* into law",
          sub: "December 3, 2026",
        },
      ],
    },
    {
      say: "We explain bills like this every week. Find them all at unuminitiative.com.",
      note: "Voice only: the end card covers the whole line, so only the sound of this clip is used.",
      outro: true,
      head: "Congress Weekly",
      sub: "Every major bill that moved, in plain English. Free, every Monday.",
    },
  ],
};
