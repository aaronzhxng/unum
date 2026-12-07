// H.R. 2347, the Bipartisan American Affordability and Jobs Act of 2026,
// explained on camera. See hr185-epstein-files.mjs for the beat fields.
//
// Sources: Congress.gov (H.R. 2347 actions and the CRS summary of the
// Senate-passed version), Senate roll call 270, House roll call 332, and the
// Senate Energy Committee's release naming the package's four authors. Signed
// December 3, 2026.

export default {
  title: "H.R. 2347, the Bipartisan American Affordability and Jobs Act",
  series: "Bill explained",
  caption:
    "H.R. 2347 began as a short bill to stop taxing damages that survivors of sexual abuse win in court. The Senate turned it into the Bipartisan American Affordability and Jobs Act: it narrows which projects need full environmental reviews, shortens Clean Water Act and endangered species permit timelines, limits court challenges, expands federal authority over interstate power lines, and sets protections for ratepayers from the costs of large data centers. The Senate passed it 62–33, the House agreed 249–176, and the President signed it on December 3.\n\nEvery bill that moved this week is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #energy #permitting #civics",
  beats: [
    {
      say: "This law started as a short tax bill. It ended up changing how America approves power lines, power plants and other big projects.",
      frame: "tight",
      note: "Hook. Land on \"power lines\" and \"big projects\".",
      pops: [
        { at: "short tax bill", tag: "H.R. 2347", until: "It ended" },
        { at: "power lines", photo: "power-lines-alabama" },
      ],
    },
    {
      say: "In April, the House passed H.R. 2347 by voice vote. It would stop taxing most damages that survivors of sexual abuse win in court.",
      shot: "split",
      photo: "capitol-dome",
      head: "How it *started*",
      sub: "Survivor Justice Tax Prevention Act",
    },
    {
      say: "Then the Senate swapped in a bipartisan permitting package from Senators Heinrich, Lee, Capito and Whitehouse, and kept the tax break for survivors.",
      then: [
        {
          at: "a bipartisan",
          shot: "split",
          look: "paper",
          card: {
            type: "list",
            label: "The Senate package's authors",
            items: [["Martin Heinrich", "D-N.M."], ["Mike Lee", "R-Utah"], ["Shelley Moore Capito", "R-W.Va."], ["Sheldon Whitehouse", "D-R.I."]],
          },
        },
      ],
    },
    {
      say: "Permitting is the approval a big project needs before it's built, including environmental reviews. Those can take years.",
      pops: [{ at: "Permitting", text: "Permitting = *permission to build*" }],
    },
    {
      say: "This law narrows which projects need a full environmental review, shortens deadlines for Clean Water Act and endangered species permits, and limits how projects can be challenged in court.",
      shot: "full",
      photo: "power-lines-texas",
      head: "What *changes*",
      card: {
        type: "list",
        items: ["Fewer full environmental reviews", "Faster water and wildlife permits", "Limits on court challenges"],
      },
    },
    {
      say: "It gives federal regulators more say over power lines that cross state lines, and speeds up geothermal, hydropower, nuclear and offshore energy.",
      shot: "full",
      photo: "power-lines-alabama",
      head: "More *power lines*",
      sub: "Across state lines",
      then: [{ at: "speeds up", shot: "full", photo: "nuclear-plant", head: "Faster *energy projects*", sub: "Geothermal · Hydropower · Nuclear · Offshore" }],
    },
    {
      say: "And it tells regulators to protect household power bills from the cost of serving big data centers.",
      pops: [{ at: "protect", tag: "Ratepayer protections" }],
    },
    {
      say: "Supporters say it will get energy built faster and lower electric bills. Environmental groups say it weakens reviews that protect air, water and wildlife.",
      shot: "split",
      look: "paper",
      card: {
        type: "sides",
        sides: [
          { label: "Supporters", text: "Builds energy faster and lowers power bills" },
          { label: "Environmental groups", text: "Weakens reviews that protect air, water and wildlife" },
        ],
      },
    },
    {
      say: "The Senate passed it 62 to 33. The House agreed 249 to 176, with 46 Democrats voting yes and 11 Republicans voting no. The President signed it on December 3rd.",
      shot: "split",
      look: "paper",
      card: { type: "vote", label: "Senate · November 19, 2026", yea: 62, nay: 33 },
      then: [
        {
          at: "The House",
          shot: "split",
          look: "paper",
          card: { type: "vote", label: "House · December 1, 2026", yea: 249, nay: 176, bill: "46 Democrats yes · 11 Republicans no" },
        },
        { at: "The President", shot: "split", photo: "white-house-dusk", head: "*Signed* into law", sub: "December 3, 2026" },
      ],
    },
    {
      say: "We explain bills like this every week. Find them all at unuminitiative.com.",
      then: [{ at: "Find", outro: true, head: "Congress Weekly", sub: "Every major bill that moved, in plain English. Free, every Monday." }],
    },
  ],
};
