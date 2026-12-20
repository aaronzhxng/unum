// S. 4668, the Protect College Sports Act of 2026, explained on camera.
//
// Sources:
//   Congress.gov S. 4668 actions: introduced June 2 (Cruz); passed Senate
//     September 28, 77-22 (vote 250: 50 R, 26 D, 1 I yes; 2 R, 19 D, 1 I no);
//     House rule H.Res. 1692 failed December 10; rule H.Res. 1698 passed
//     213-211 December 15; Trahan motion to commit failed 208-209 (roll
//     363, party line); passed House with amendments 218-205 (roll 364:
//     191 R, 26 D, 1 I yes; 21 R, 184 D no). December 17: Thune moved to
//     concur in the House amendment and filed cloture.
//   Senate-passed text (BILLS-119s4668es): Sec. 101 NIL rights; 112 one
//     free transfer; 113(b) 5 years to play from age 19 or enrollment; 114
//     pay up to the "revenue share cap" (the House v. NCAA settlement's
//     Benefits Pool Limit), $22.5M retention fund, booster deals need a valid
//     business purpose at market rate; 118 antitrust protection; 121 state
//     laws preempted; 122 neutral on employee status; Title II: schools can
//     pool TV rights (Sports Broadcasting Act), with a free local outlet for
//     football and basketball, season over by January 8, Army-Navy window.
//   House amendments (BILLS-119s4668eah): Sec. 115 cap continues after the
//     settlement only if Congress approves; Sec. 205 conferences with over
//     $600M revenue can't grow past 22 schools (and other merger limits);
//     Sec. 128 no more than 20% international athletes per roster; buyouts
//     at schools with over $80M athletics revenue must be under one year's
//     base salary; HBCU grants; athletic fee disclosure.
//   Congressional Record, December 15, H7226-H7235: Baumgartner, Walberg
//     (support); Raskin, Pallone, Trahan (oppose).
//   Context: CBS Sports and NPR on the settlement's $20.5M first-year cap.

export default {
  title: "S. 4668, the Protect College Sports Act",
  series: "Bill explained",
  // The Samsung saves front-camera video unmirrored
  flip: false,
  cropTop: 0,
  cropBottom: 0.1,
  cropRight: 0.06,
  speed: 1.15,
  caption:
    "The House voted 218–205 to rewrite the rules of college sports. S. 4668, the Protect College Sports Act, writes the cap on what schools can pay athletes into federal law, gives athletes five years to play, allows one free transfer, overrides state NIL laws, and shields the NCAA and conferences from antitrust lawsuits over those rules. The House added a 20% cap on international athletes per roster, limits on coach buyouts, and a 22-school limit for the richest conferences. Supporters say it ends the chaos in college sports; opponents say it protects the NCAA instead of athletes. The Senate passed it 77–22 in September and now has to agree to the House's changes.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#collegefootball #NIL #ncaa #congress #civics",
  beats: [
    {
      say: "Congress is about to rewrite the rules of college sports.",
      frame: "tight",
      title: true,
      pops: [
        {
          photo: "navy-notre-dame-2008.jpg",
          corner: true,
          focus: "55% 40%",
          label: "Navy vs. Notre Dame",
        },
      ],
      note: "Hook. This frame is the thumbnail: look into the lens.",
    },
    {
      say: "It's called the Protect College Sports Act, S. 4668, from Senator Ted Cruz, and the House just passed it 218 to 205.",
      shot: "split",
      look: "paper",
      card: {
        type: "member",
        id: "C001098",
        party: "R",
        name: "Sen. Ted Cruz",
        detail: "Sponsor · R-Texas",
      },
      pops: [{ at: "218", text: "House: *218–205*" }],
    },
    {
      say: "First, some background. Since 2021, college athletes have been allowed to make money from endorsements and sponsors, called NIL. But that money came from businesses and boosters, not the schools. Then last year, a court settlement let schools pay players themselves for the first time, up to about 20 and a half million dollars a school. Now players can get both.",
      shot: "full",
      photo: "michigan-stadium.jpg",
      focus: "50% 60%",
      head: "NIL: paid by *businesses and boosters*",
      sub: "Not the schools · since 2021",
      then: [
        {
          at: "a court settlement",
          shot: "split",
          look: "paper",
          card: {
            type: "stat",
            value: "$20.5M",
            label: "per school, paid by the school itself · 2025 settlement",
          },
        },
      ],
      note: "Keep the settlement clearly separate: it's a court case, not this bill.",
    },
    {
      say: "This bill writes that school pay cap into federal law and overrides state NIL laws, so there's one set of rules everywhere.",
      shot: "full",
      look: "paper",
      card: {
        type: "list",
        label: "What the bill does",
        items: [
          "School pay cap written into *federal law*",
          "State NIL laws overridden: *one rulebook*",
        ],
      },
    },
    {
      // NCAA v. Alston (2021), 9-0: NCAA limits on education benefits broke
      // antitrust law. Raskin cited it on the floor, CR H7227.
      say: "Here's the big part. The NCAA is the group that runs college sports, and for decades its rules said players couldn't be paid at all. Athletes sued, arguing that's like companies agreeing to cap wages, and they kept winning. Those lawsuits are a big reason NIL and school pay exist today. This bill keeps school pay, but it protects the NCAA's rules, including the pay cap, from lawsuits like those.",
      shot: "split",
      look: "paper",
      head: "The *NCAA* runs college sports",
      sub: "For decades, its rules said: no pay for players",
      then: [
        {
          at: "they kept winning",
          shot: "split",
          look: "paper",
          card: {
            type: "stat",
            value: "9–0",
            label:
              "Supreme Court against the NCAA's limits on athlete benefits, 2021",
          },
        },
        {
          at: "This bill",
          shot: "split",
          photo: "supreme-court",
          head: "An *antitrust shield*",
          sub: "For the NCAA's pay, eligibility and transfer rules",
        },
      ],
      note: "This is the heart of the fight: supporters want the NCAA's rules on pay, eligibility and transfers to hold up in court, but opponents say lawsuits are how athletes won their rights.",
    },
    {
      say: "Same idea for TV. Schools could team up to sell their TV rights, the way the NFL does, which could bring in a lot more money.",
      shot: "full",
      photo: "navy-notre-dame-2008.jpg",
      focus: "50% 40%",
      head: "Sell TV rights *together*",
      sub: "Catch: football and basketball on free local TV",
    },
    {
      say: "The House also made some changes, like capping coach buyouts at less than a year's salary.",
      shot: "split",
      look: "paper",
      card: {
        type: "stat",
        value: "< 1 yr",
        label:
          "of salary: the most a coach buyout can be, at big-money schools",
      },
      note: "The House also added a 20% cap on international players and a 22-school limit for the richest conferences. Left out to keep this short.",
    },
    {
      // Rep. Baumgartner, CR H7226: "College sports is not the free market."
      // Opponents: Pallone, Raskin, Trahan, CR H7226-H7229
      say: "The congressman who led the debate for the bill, said college sports isn't a free market and needs rules. Opponents, mostly Democrats, say the bill protects the NCAA, not the athletes.",
      shot: "split",
      look: "paper",
      card: {
        type: "member",
        id: "B001322",
        party: "R",
        name: "Rep. Michael Baumgartner",
        detail: "Led debate for the bill · R-Washington",
      },
      pops: [
        {
          at: "isn't a free market",
          text: '"College sports is *not the free market*"',
          until: "Opponents",
        },
      ],
      then: [
        {
          at: "Opponents",
          shot: "split",
          look: "paper",
          card: {
            type: "people",
            label: "Against the bill",
            people: [
              {
                id: "R000606",
                party: "D",
                name: "Jamie Raskin",
                detail: "Maryland",
              },
              {
                id: "T000482",
                party: "D",
                name: "Lori Trahan",
                detail: "Massachusetts",
              },
              {
                id: "P000034",
                party: "D",
                name: "Frank Pallone",
                detail: "New Jersey",
              },
            ],
          },
        },
      ],
      note: 'Point to the card on "The congressman"; his name is on screen.',
    },
    {
      say: "It passed the House 218 to 205, right after a last try to send it back failed by a single vote.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "House · December 15, 2026",
        yea: 218,
        nay: 205,
        bill: "Yes: 191 R, 26 D, 1 I · No: 21 R, 184 D",
      },
      pops: [{ at: "single vote", tag: "Motion to send it back: *208–209*" }],
    },
    {
      say: "The Senate passed it in September, but since the House changed it, the Senate has to vote again. If it agrees, it goes to the President.",
      shot: "split",
      look: "paper",
      card: {
        type: "stages",
        label: "Where it stands",
        stages: [
          { label: "Passed Senate, 77–22", status: "done" },
          { label: "Passed House, changed", status: "done" },
          { label: "Senate agrees?", status: "current" },
          { label: "President", status: "" },
        ],
      },
      note: "Thune moved December 17 to accept the House version and filed to cut off debate. Check before posting; if the Senate has voted, change this beat.",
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
