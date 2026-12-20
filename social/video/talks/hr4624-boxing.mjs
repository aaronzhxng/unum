// H.R. 4624, the Muhammad Ali American Boxing Revival Act, explained on
// camera. See hr185-epstein-files.mjs for the beat fields.
//
// Sources (government first):
//   The enrolled bill (BILLS-119hr4624enr): $200 per scheduled round, paid
//   by any promoter or UBO; $50,000 in medical coverage and $15,000 in
//   accidental death coverage; UBO contracts capped at 4 years, and 3 for a
//   fighter's first promotional deal; a boxer may talk to other UBOs and
//   promoters in a contract's last 90 days; brain MRI schedules; a
//   comprehensive anti-doping program; rules apply to matches 240 days after
//   enactment. The House-passed text had none of the contract caps or the
//   90-day window.
//   Congress.gov actions: introduced July 23, 2025; passed the House by
//   voice vote March 24, 2026; passed the Senate with an amendment by
//   unanimous consent Nov. 19; House agreed by voice vote Nov. 30; presented
//   to the President Dec. 3.
//   The White House, "Congressional Bill H.R. 4624 Signed into Law": signed
//   Thursday, December 10, 2026.
//   Rep. Brian Jack's release (Nov. 30, 2026): "the only sport regulated by
//   Congress", first boxing law "in over a quarter-century", Rep. Sharice
//   Davids as co-lead. Senate Commerce Committee release (Nov. 19, 2026):
//   Cruz and Rosen.
//   Sports press, for context the records don't give: ESPN, "Explaining
//   what's behind the Muhammad Ali Boxing Revival Act" (updated Nov. 19,
//   2026): what the 2000 Ali Act does, Dana White's role, critics (Bob Arum,
//   the WBC), Nico Ali Walsh's objection and later support, UBOs paying for
//   medical exams. BoxingInsider (Dec. 10, 2026): TKO's Mark Shapiro saying
//   Zuffa Boxing will become a UBO "in time".

export default {
  title: "H.R. 4624, the Muhammad Ali American Boxing Revival Act",
  series: "Bill explained",
  // Same camera setup as the other talking-head videos
  flip: true,
  cropTop: 0.09,
  cropBottom: 0.08,
  speed: 1.1,
  caption:
    "Boxing is the only professional sport Congress regulates, and it just got its first new federal boxing law in over 25 years. The Muhammad Ali American Boxing Revival Act lets a new kind of company, a Unified Boxing Organization, sign fighters, promote fights, rank boxers and award its own titles, much like the UFC. The 2000 Ali Act, which keeps promoters separate from the groups that rank fighters, stays in place for everyone else.\n\nIn return, UBOs have to meet new standards: at least $200 per scheduled round, at least $50,000 in medical insurance, limits on contract length, drug testing, and regular brain scans. Supporters, including UFC CEO Dana White, say it gives fighters more options and protections. Critics, including promoter Bob Arum and the WBC, say it lets one company control what the 2000 law split apart.\n\nThe House passed it in March, the Senate passed a revised version by unanimous consent, the House agreed, and the President signed it on December 10. The new rules start about 240 days later.\n\nSources: Congress.gov and the enrolled bill text, the White House, Rep. Brian Jack, Senate Commerce Committee, ESPN, BoxingInsider.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #boxing #muhammadali #civics",
  beats: [
    {
      say: "Let's talk about the Muhammad Ali bill.",
      frame: "tight",
      // The thumbnail frame: the whole line as a title, you, and a small
      // photo of Ali in the corner
      title: true,
      pops: [
        {
          photo: "ali-1967.jpg",
          corner: true,
          big: true,
          focus: "50% 30%",
          label: "Muhammad Ali",
        },
      ],
      note: "Hook, part one. This frame is the thumbnail: look into the lens.",
    },
    {
      // Rep. Jack's release: "the only sport regulated by Congress", "the
      // first boxing legislation signed into law in over a quarter-century"
      say: "Its full name is the Muhammad Ali American Boxing Revival Act of 2026. Boxing is the only pro sport Congress regulates, and this is the first new boxing law in over 25 years.",
      frame: "wide",
      note: 'Hook, part two. Land on "25 years".',
      pops: [
        {
          at: "only pro sport",
          text: "The *only* sport Congress regulates",
          until: "and this",
        },
        { at: "25 years", tag: "First boxing law since 2000" },
      ],
    },
    {
      // ESPN: what the 2000 Ali Act does
      say: "Back in 2000, Congress passed the Muhammad Ali Boxing Reform Act, which keeps the boxing companies that organize the fights separate from the groups that rank fighters and hand out title belts, and it also bans coercive contracts.",
      shot: "full",
      photo: "ali-1967.jpg",
      focus: "50% 35%",
      head: "The 2000 *Ali Act*",
      sub: "Promoters and belts kept apart",
    },
    {
      // ESPN and Jack's release: what a UBO can do; the Ali Act stays for
      // everyone else
      say: "The new law keeps that, but adds a second option: a UBO, or Unified Boxing Organization. One company that can sign fighters, promote fights, rank boxers, and award its own belts, a lot like the UFC.",
      pops: [{ at: "a lot like the UFC", tag: "Think: the UFC" }],
      then: [
        {
          at: "One company",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "What a UBO can do",
            items: [
              "Sign fighters",
              "Promote fights",
              "Rank boxers",
              "Award its own belts",
            ],
          },
        },
      ],
    },
    {
      // The enrolled bill: any promoter or UBO pays at least $200 a round;
      // $50,000 in medical coverage for injuries in the match
      say: "There are also new floors for every fighter. At least 200 dollars for every scheduled round, and at least 50 thousand dollars in medical insurance for injuries in a fight.",
      shot: "split",
      look: "paper",
      card: {
        type: "stat",
        value: "$200",
        label: "minimum per scheduled round",
      },
      then: [
        {
          at: "and at least",
          shot: "split",
          look: "paper",
          card: {
            type: "stat",
            value: "$50,000",
            label: "minimum medical insurance for injuries in the bout",
          },
        },
      ],
    },
    {
      // The enrolled bill: 4-year cap, 3 for a first promotional deal; the
      // anti-doping program; brain MRI schedules. ESPN: the UBO pays for the
      // exams.
      say: "UBOs also have to cap contracts, at three years for a fighter's first deal and four after that, test for drugs, and pay for regular brain scans.",
      shot: "full",
      look: "paper",
      head: "UBO *rules*",
      card: {
        type: "list",
        items: [
          ["Contract limits", "3 years for a first deal, up to 4 after"],
          "Drug testing",
          "Regular brain scans, paid by the UBO",
        ],
      },
    },
    {
      // Jack's release and the Senate Commerce release
      say: "This bill is bipartisan. Republicans Brian Jack of Georgia and Ted Cruz of Texas worked with Democrats Sharice Davids of Kansas and Jacky Rosen of Nevada to get it passed.",
      shot: "split",
      look: "paper",
      card: {
        type: "people",
        label: "Who led it",
        people: [
          {
            id: "J000311",
            party: "R",
            name: "Rep. Brian Jack",
            detail: "R-Georgia · Sponsor",
          },
          {
            id: "C001098",
            party: "R",
            name: "Sen. Ted Cruz",
            detail: "R-Texas",
          },
          {
            id: "D000629",
            party: "D",
            name: "Rep. Sharice Davids",
            detail: "D-Kansas",
          },
          {
            id: "R000608",
            party: "D",
            name: "Sen. Jacky Rosen",
            detail: "D-Nevada",
          },
        ],
        cols: 4,
      },
    },
    {
      // ESPN and BoxingInsider: Dana White leads Zuffa Boxing; TKO's Mark
      // Shapiro said Zuffa would become a UBO "in time"
      say: "One of its biggest backers is UFC CEO Dana White, whose new boxing company says it plans to become one of these UBOs.",
      pops: [
        {
          at: "UFC CEO",
          photo: "people/dana-white.jpg",
          focus: "50% 30%",
          label: "Dana White, CEO of the UFC",
        },
      ],
    },
    {
      // Supporters: White ("the system that runs the sport is broken"; "more
      // options"). Critics: Bob Arum's letter, WBC president Mauricio
      // Sulaiman ("an attempted takeover of the people's sport"), Pat English.
      say: "A lot of supporters believe that boxing's current system is broken, and this gives fighters more options and guaranteed protections. Critics, like promoter Bob Arum and the WBC, say it lets one company control everything the Ali Act split apart.",
      note: "Even tone; both sides in their own words.",
      pops: [
        {
          at: "Bob Arum",
          photo: "people/bob-arum.jpg",
          focus: "50% 30%",
          label: "Bob Arum, promoter",
          until: "say it lets",
        },
      ],
      shot: "split",
      look: "paper",
      card: {
        type: "sides",
        sides: [
          {
            label: "Supporters",
            text: "Boxing's system is broken; fighters get more options and set protections",
          },
          {
            label: "Critics",
            text: "One company controls what the Ali Act split apart",
          },
        ],
      },
    },
    {
      // ESPN and the Senate Commerce release: Nico Ali Walsh objected to the
      // House version and backed the Senate's; the Senate's changes
      say: "Muhammad Ali's own grandson actually objected at first. So the Senate added more protections, like caps on contract length, and letting fighters talk to other companies in the last 90 days of a deal. After that, he backed it.",
      pops: [
        {
          at: "grandson",
          photo: "people/nico-ali-walsh.jpg",
          focus: "50% 35%",
          label: "Nico Ali Walsh",
          until: "So the Senate",
        },
        {
          at: "90 days",
          text: "Last *90 days*: free to talk to rivals",
          until: "After that",
        },
      ],
    },
    {
      // Congress.gov actions; the White House's signing statement; the
      // enrolled bill's 240-day start
      say: "The House passed the bill in March, the Senate passed its version with no objections, the House agreed, and on December 10, the President signed it. The new rules start next summer.",
      shot: "split",
      look: "paper",
      card: {
        type: "stages",
        label: "Where it stands",
        stages: [
          { label: "Passed House", status: "done" },
          { label: "Passed Senate", status: "done" },
          { label: "House agreed", status: "done" },
          { label: "Signed", status: "done" },
        ],
      },
      pops: [
        {
          at: "December 10",
          photo: "people/donald-trump.jpg",
          focus: "50% 25%",
          label: "President Donald Trump",
          until: "The new rules",
        },
        { at: "The new rules", tag: "Rules start in about 240 days" },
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
