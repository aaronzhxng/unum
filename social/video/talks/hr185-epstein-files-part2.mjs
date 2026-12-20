// H.R. 185, the Epstein Files Transparency Act II, part 2: the veto, the
// override, and what happens now.
//
// Sources, all government:
//   Congress.gov H.R. 185 actions: presented December 4; vetoed December 16
//     (House Document 119-216); House override December 17, 415-5 (roll
//     379); Senate override December 17, 98-1 (vote 316); Public Law 119-164.
//   House roll 379: all 5 no votes Republicans (Edwards, Higgins,
//     McClintock, Ogles, Rutherford); 9 Republicans and 3 Democrats did not
//     vote.
//   Senate vote 316: Tuberville the only no; Murphy did not vote.
//   Veto message, whitehouse.gov, "Congressional Bill H.R. 185 Vetoed",
//     December 16, 2026 (3.5 million pages, "every permissible Epstein
//     document", the victims and witnesses objection, "patently
//     UNCONSTITUTIONAL", Sec. 4(a), 4(d) and standing objections).
//   Enrolled bill text (congress.gov): Sec. 4(a)(1) who can sue, 4(a)(4)
//     Touhy rules waived, 4(a)(6) pending investigations, 4(c) unredacted
//     copies for state officers, 4(d) classified review in a secure facility,
//     4(e) 7-day congressional access and the 30-day fix-or-justify notice,
//     4(f) criminal penalties; Sec. 2(c) strikes 2(c)(1)(E) of Public Law
//     119-38, the exception for properly classified national defense or
//     foreign policy information.
//   Senate.gov "Summary of Bills Vetoed": 3 vetoes this term, 1 overridden.
//   justice.gov: Todd Blanche is Attorney General.
//
// Part 1 said "state attorneys general" could sue; the law also covers
// district attorneys and "other authorized State officers". Beat 10 fixes it.

export default {
  title: "The Epstein files law, part 2: veto, override, what's next",
  series: "Bill explained",
  // The Samsung saves front-camera video unmirrored
  flip: false,
  cropTop: 0,
  cropBottom: 0.1,
  cropRight: 0.06,
  speed: 1.15,
  caption:
    "The second Epstein files bill is now law. The President vetoed H.R. 185, the Epstein Files Transparency Act II, on December 16, calling it unconstitutional and saying it would expose victims' private information. The next day the House overrode him 415–5 and the Senate 98–1. It's the first veto of his second term that Congress has overturned.\n\nWhat happens now: members of Congress can get unredacted access within 7 days of asking, victims can request their own records, and state attorneys general, district attorneys and other state officers can sue the Attorney General in federal court. The law also removes the old exception for classified national security records.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #epsteinfiles #veto #civics",
  beats: [
    {
      say: "The second Epstein files bill is now law, even after the President vetoed it.",
      frame: "tight",
      title: true,
      pops: [
        {
          photo: "people/donald-trump.jpg",
          corner: true,
          focus: "50% 25%",
          label: "President Trump",
        },
      ],
      note: "Hook. This frame is the thumbnail: look into the lens.",
    },
    {
      say: "Quick recap of what the bill does. First, it lets people sue the Attorney General when records are withheld or blacked out, and second, it sets criminal penalties for hiding them.",
      then: [
        {
          at: "Attorney General",
          shot: "split",
          look: "paper",
          card: {
            type: "member",
            photo: "people/todd-blanche.jpg",
            focus: "50% 22%",
            name: "Todd Blanche",
            detail: "Attorney General",
          },
        },
      ],
      note: "Brisk. Part 1 covered the details.",
    },
    {
      say: "On Wednesday, the President vetoed it, but within the next day, Congress overrode the veto.",
      shot: "split",
      look: "paper",
      card: {
        type: "stages",
        label: "H.R. 185",
        stages: [
          { label: "Passed House", status: "done" },
          { label: "Passed Senate", status: "done" },
          { label: "Vetoed", status: "done" },
          { label: "Overridden", status: "done" },
        ],
      },
    },
    {
      // Veto message: "more than 3.5 million pages"; "we have already
      // released every permissible Epstein document"
      say: "In his veto message, the President said the Justice Department has already released more than three and a half million pages, which is every document it's allowed to.",
      shot: "split",
      photo: "white-house-dusk",
      head: "The *veto message*",
      sub: "December 16, 2026",
      then: [
        {
          at: "three and a half",
          shot: "split",
          look: "paper",
          card: {
            type: "stat",
            value: "3.5M",
            label: "pages released, the President says",
          },
        },
      ],
      pops: [
        {
          at: "the President",
          photo: "people/donald-trump.jpg",
          label: "President Trump",
          until: "three and a half",
        },
      ],
    },
    {
      say: "He also said the bill would expose victims' and witnesses' private information, and that it's unconstitutional, because it lets state and local officials sue federal officers and see classified records.",
      shot: "split",
      look: "paper",
      card: {
        type: "list",
        label: "The President's objections",
        items: [
          "Exposes victims' and witnesses' private information",
          "Lets state and local officials sue federal officers",
          "Gives classified records to officials without clearances",
          [
            "Takes away the President's control of executive records",
            'He called it "patently unconstitutional"',
          ],
        ],
      },
    },
    {
      say: "Congress didn't buy it. The House voted 415 to 5 to override the veto.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "House override · December 17, 2026",
        yea: 415,
        nay: 5,
        bill: "Two-thirds needed",
      },
    },
    {
      say: "All five no votes came from these members.",
      shot: "split",
      look: "paper",
      card: {
        type: "people",
        label: "The five no votes",
        cols: 5,
        people: [
          {
            id: "E000246",
            party: "R",
            name: "Chuck Edwards",
            detail: "North Carolina",
          },
          {
            id: "H001077",
            party: "R",
            name: "Clay Higgins",
            detail: "Louisiana",
          },
          {
            id: "M001177",
            party: "R",
            name: "Tom McClintock",
            detail: "California",
          },
          {
            id: "O000175",
            party: "R",
            name: "Andy Ogles",
            detail: "Tennessee",
          },
          {
            id: "R000609",
            party: "R",
            name: "John Rutherford",
            detail: "Florida",
          },
        ],
      },
    },
    {
      say: "Then the Senate voted 98 to 1. The only no was Tommy Tuberville of Alabama.",
      shot: "split",
      look: "paper",
      card: {
        type: "vote",
        label: "Senate override · December 17, 2026",
        yea: 98,
        nay: 1,
        bill: "Two-thirds needed",
      },
      then: [
        {
          at: "The only",
          shot: "split",
          look: "paper",
          card: {
            type: "member",
            id: "T000278",
            party: "R",
            name: "Sen. Tommy Tuberville",
            detail: "R-Alabama · the only no vote",
          },
        },
      ],
    },
    {
      // Senate.gov veto table: Trump (2025-2029), 3 vetoes, 1 overridden
      say: "It is now public law, and it's also the first veto of Trump's second term that Congress has overturned.",
      pops: [{ at: "first veto", tag: "Public Law 119-164" }],
    },
    {
      say: "It's also not just state attorneys general who can sue. Any district attorney or other authorized state officer can too, and that includes investigations they already have open.",
      note: "A correction to part 1. Say it plainly, no apology needed.",
      then: [
        {
          at: "It's also not just",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "Who can sue the Attorney General",
            items: [
              "Victims",
              "State attorneys general",
              "*District attorneys*",
              "*Other authorized state officers*",
              "Members of Congress",
            ],
          },
        },
      ],
    },
    {
      say: "The law also removed the old exception for classified national security records. State officials can review classified files in a secure room, and the Justice Department can't refuse just because something is classified.",
      shot: "full",
      look: "paper",
      card: {
        type: "doc",
        label: "H.R. 185 · Section 4(d)(3)",
        text: "The Attorney General … *may not refuse, delay, or object to access* … on the grounds that the material is classified",
      },
    },
    {
      say: "So what happens now? Well, any member of Congress can send a written request, and the Attorney General has seven days to give them unredacted access.",
      shot: "split",
      photo: "capitol-dome",
      head: "What happens *now*",
      then: [
        {
          at: "seven days",
          shot: "split",
          look: "paper",
          card: {
            type: "stat",
            value: 7,
            label: "days to give a member of Congress unredacted access",
          },
        },
      ],
    },
    {
      say: "If a member says the department is breaking the law, it has 30 days to fix it or explain why in writing. After that, the member can sue.",
      shot: "split",
      look: "paper",
      card: {
        type: "stat",
        value: 30,
        label: "days to fix it or explain in writing",
      },
      pops: [{ at: "can sue", tag: "Then: a lawsuit" }],
    },
    {
      say: "Victims can also ask for the full records about themselves, and state prosecutors can get unredacted copies for their own cases.",
      shot: "split",
      photo: "doj-library",
      focus: "30% 50%",
      head: "Records *on request*",
    },
    {
      say: "And anyone at the department who hides, destroys or falsifies these records, up to the Attorney General himself, can face criminal charges.",
      shot: "full",
      photo: "doj-library",
      focus: "60% 50%",
      head: "*Criminal penalties*, up to the top",
      pops: [
        {
          at: "Attorney General",
          photo: "people/todd-blanche.jpg",
          label: "AG Todd Blanche",
        },
      ],
    },
    {
      say: "The bigger fight is probably headed to court. The President called parts of this law unconstitutional, so if the Justice Department pushes back, judges will likely have to settle it.",
      shot: "split",
      photo: "supreme-court",
      head: "Next stop: *the courts*?",
      note: "Keep it hedged: this is what's likely, not what's happened.",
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
