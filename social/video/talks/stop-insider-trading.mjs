// The Stop Insider Trading Act (H.R. 7008, H.R. 11142, H.R. 11235, S. 4134),
// explained on camera: what the ban does, why the first version died in the
// Senate, and what changed in the one the House just passed. See
// hr185-epstein-files.mjs for the beat fields.
//
// Sources (government records first):
//   Congress.gov and CRS summaries:
//     H.R. 7008 (Steil, Jan. 12, 2026): members of Congress, spouses and
//       dependent children can't buy covered investments; 7-14 days' public
//       notice before a sale; exempt: widely held funds, certain trusts,
//       dividend reinvestment; fee of the greater of $2,000 or 10% of the
//       trade, plus any gain, not payable from campaign or official funds.
//       Passed House 232-198, July 22 (roll 280: yes 218 R, 13 D, 1 I).
//       Senate cloture on the motion to proceed failed 53-47, Sept. 30 (vote
//       253).
//     S. 4134 (Ricketts, Mar. 18, 2026): the Senate version, 17 cosponsors,
//       in Homeland Security and Governmental Affairs since.
//     H.R. 11142 (Steil, Nov. 24): Congress-only again; rule H.Res. 1679
//       reported Dec. 1.
//     H.R. 11235 (Steil, Dec. 4): adds the President, Vice President and
//       Supreme Court justices; no voter ID language in the CRS summary.
//       Passed House under suspension 296-126, Dec. 9 (roll 346: yes 212 R,
//       83 D, 1 I; no 1 R, 125 D). Received in the Senate Dec. 10.
//     H.R. 11236 (Luna): failed under suspension 242-177, Dec. 9 (roll 345:
//       yes 155 R, 86 D, 1 I; no 54 R, 123 D).
//   STOCK Act of 2012: trades reported within 45 days.
//   News, for what the records don't give: Newsweek and Fortune (July 22-23,
//   2026) on H.R. 7008 leaving out the President and Vice President and
//   carrying a voter ID requirement; Roll Call, Colorado Politics and States
//   Newsroom (Sept. 30) on why Senate Democrats voted no; Roll Call and NPR
//   (Dec. 9) on the holdouts against the narrower version and on Luna's bill
//   (Cabinet officials, crypto, prediction markets).

export default {
  title: "The Stop Insider Trading Act",
  series: "Bill explained",
  // Same camera setup as the other talking-head videos
  flip: true,
  cropTop: 0.09,
  cropBottom: 0.08,
  speed: 1.15,
  caption:
    "On December 9, the House passed H.R. 11235, the Stop Insider Trading Act, 296–126. It bans members of Congress, the President, the Vice President, Supreme Court justices, and their spouses and dependent children from buying individual stocks. Widely held funds are exempt, current stock can be kept, and any sale needs public notice 7 to 14 days ahead. Breaking the rules costs at least $2,000 or 10% of the trade, plus any profit.\n\nIt's the latest of several bills with the same name. The first House version, H.R. 7008, passed in July, but it left out the President and Vice President and carried a voter ID requirement, and Senate Democrats blocked it 53–47 in September, calling it too weak. The new version covers all three branches. The same day, Rep. Anna Paulina Luna's broader ban got 242 votes, short of the 280 (two-thirds) it needed under the House's fast-track rules.\n\nIt now goes to the Senate, where Sen. Pete Ricketts's version, S. 4134, has waited since March. If it doesn't pass by January 3, it starts over in the new Congress.\n\nSources: Congress.gov and CRS bill summaries, House roll calls 280, 345 and 346, Senate vote 253, Roll Call, NPR, Newsweek.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #stocktradingban #insidertrading #civics",
  beats: [
    {
      say: "Why is banning Congress from trading stocks so hard?",
      frame: "tight",
      // The thumbnail frame: the whole line as a title, you, and a small
      // photo of the stock exchange in the corner
      title: true,
      pops: [
        {
          photo: "stock-exchange-floor",
          corner: true,
          big: true,
          label: "New York Stock Exchange",
        },
      ],
      note: "Hook, part one. This frame is the thumbnail: look into the lens.",
    },
    {
      // H.R. 7008, H.R. 11142, H.R. 11235, S. 4134
      say: "There have been at least four bills this year called the Stop Insider Trading Act. On Wednesday, the newest one passed the House.",
      frame: "wide",
      note: 'Hook, part two. Land on "passed the House".',
      then: [
        {
          at: "at least four",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "Four bills, one name",
            plain: true,
            items: [
              ["H.R. 7008 · Rep. Bryan Steil", "January · Passed the House, blocked in the Senate"],
              ["S. 4134 · Sen. Pete Ricketts", "March · Still in committee"],
              ["H.R. 11142 · Rep. Bryan Steil", "November · Set aside"],
              ["*H.R. 11235* · Rep. Bryan Steil", "December · Passed the House"],
            ],
          },
        },
      ],
    },
    {
      // STOCK Act of 2012
      say: "Right now, members of Congress can trade stocks. They just have to report their trades within 45 days, under a 2012 law called the STOCK Act.",
      shot: "split",
      photo: "stock-exchange-floor",
      head: "Today: *trade*, then report",
      sub: "The STOCK Act, 2012 · Within 45 days",
    },
    {
      // CRS summary of H.R. 11235
      say: "This bill bans buying individual stocks, for members, their spouses, and their dependent kids. Broad funds, like mutual funds, are still allowed.",
      shot: "split",
      look: "paper",
      card: {
        type: "list",
        label: "What the bill does",
        items: [
          [
            "No buying individual stocks",
            "Members, spouses and dependent kids",
          ],
          ["Widely held funds are fine", "Like mutual funds"],
        ],
      },
    },
    {
      // CRS summary: 7-14 days' notice before a sale
      say: "They can keep the stocks they already own. But before selling one, they have to post a public notice 7 to 14 days ahead.",
      pops: [
        {
          at: "keep the stocks",
          tag: "Current stocks: kept",
          until: "But before",
        },
        { at: "public notice", text: "Sell? Post notice *7–14 days* ahead" },
      ],
    },
    {
      // CRS summary: the fee
      say: "Break the rules, and the fine is at least 2,000 dollars or 10 percent of the trade, plus any profit. And they can't pay it with campaign money.",
      shot: "split",
      look: "paper",
      card: {
        type: "stat",
        value: "$2,000",
        label: "or 10% of the trade, plus any profit",
      },
      pops: [{ at: "campaign money", tag: "No campaign money" }],
    },
    {
      // H.R. 7008, roll 280: yes 218 R, 13 D, 1 I
      say: "The first House version, H.R. 7008, passed in July, 232 to 198, with every Republican and just 13 Democrats.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "H.R. 7008 · House · July 22, 2026",
        yea: 232,
        nay: 198,
        bill: "Yes: 218 Republicans, 13 Democrats",
      },
    },
    {
      // Newsweek and Fortune, July 2026
      say: "Democrats had two big problems with it. It left out the President and Vice President, and Republicans had added a voter ID requirement for elections, which is not related to stock trading.",
      note: "Their objections, attributed. Even tone.",
      shot: "split",
      look: "paper",
      card: {
        type: "list",
        label: "Democrats' objections",
        items: [
          "Left out the President and Vice President",
          "Added a voter ID requirement",
        ],
      },
    },
    {
      // Senate vote 253, Sept. 30
      say: "In the Senate, any senator can filibuster a bill, and it takes 60 votes to end one and start debate. This one only got 53: every Republican said yes, and every Democrat said no, calling it too weak.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "Senate · September 30, 2026",
        yea: 53,
        nay: 47,
        bill: "60 needed to end a filibuster",
      },
    },
    {
      // H.R. 11142 (Congress only), then H.R. 11235; Roll Call on the holdouts
      say: "So in December, Bryan Steil, the bill's author, tried again. After some Republicans pushed back on another Congress-only version, the new one adds the President, the Vice President, and Supreme Court justices, with no extra provisions regarding voter ID.",
      shot: "split",
      look: "paper",
      card: {
        type: "member",
        id: "S001213",
        party: "R",
        name: "Rep. Bryan Steil",
        detail: "Sponsor · R-Wisconsin",
      },
      then: [
        {
          at: "the new one adds",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "H.R. 11235 now covers",
            items: [
              "Members of Congress",
              "*The President and Vice President*",
              "*Supreme Court justices*",
            ],
          },
        },
      ],
    },
    {
      // Roll 346: yes 212 R, 83 D, 1 I
      // Under suspension of the rules: two-thirds of those voting (422), so 282
      say: "This one passed Wednesday, 296 to 126. It came up on a House fast track that skips amendments, but needs two-thirds to pass, 282 votes here, and it cleared that with 212 Republicans and 83 Democrats.",
      pops: [{ at: "fast track", tag: "Fast track: two-thirds to pass" }],
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "H.R. 11235 · House · December 9, 2026",
        yea: 296,
        nay: 126,
        bill: "282 needed · Yes: 212 Republicans, 83 Democrats",
      },
    },
    {
      // H.R. 11236, roll 345; NPR on what it covers
      say: "The same day, Anna Paulina Luna's stricter bill, which also covered Cabinet officials, crypto, and prediction markets, got 242 votes. But on the same fast track, it needed 280, and fell short.",
      // Roll 345: 419 voted, so two-thirds is 280
      pops: [
        {
          at: "Anna Paulina Luna's",
          photo: "members/L000596.jpg",
          focus: "50% 25%",
          label: "Rep. Anna Paulina Luna, R-Florida",
          until: "got 242",
        },
        { at: "got 242", tag: "242 votes · 280 needed" },
      ],
    },
    {
      // S. 4134; the 120th Congress starts Jan. 3, 2027
      say: "Now it's up to the Senate, where Pete Ricketts has had his own version waiting since March. If it doesn't pass by January 3rd, the bill dies, and they start all over.",
      pops: [
        {
          at: "Pete Ricketts",
          photo: "members/R000618.jpg",
          focus: "50% 25%",
          label: "Sen. Pete Ricketts, R-Nebraska",
          until: "If it doesn't",
        },
        { at: "January 3rd", text: "Deadline: *January 3*" },
      ],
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
