// Last week in Congress: the November 23–27 issue of Congress Weekly in
// 30 seconds. See 2026-11-16-common-cents.mjs for the beat fields; photos
// are named by their ID in media/photos/photos.json.

export default {
  series: "Last week in Congress",
  caption:
    "Last week in Congress (November 23–27): in a short Thanksgiving week, the President signed the yearly cost-of-living raise for veterans' disability benefits and two other bills, and five more went to his desk, three of them about federal land in California.\n\nEvery bill that moved is in Congress Weekly, free at unuminitiative.com/newsletter.\n\n#congress #veterans #thanksgiving #civics",
  beats: [
    {
      say: "Last week in Congress, which was a shorter Thanksgiving week, disabled veterans got their yearly raise.",
      head: "Disabled veterans get their *yearly raise*",
      sub: "November 23–27",
      photo: "walter-reed",
    },
    {
      say: "On Monday, the President signed a cost-of-living increase for veterans' disability benefits, matching the Social Security raise that starts December 1.",
      head: "*Signed* into law",
      photo: "va-medical-center",
      card: {
        type: "stat",
        value: 3,
        label: "bills signed into law on Monday",
      },
    },
    {
      say: "He also signed a bill renaming New York's Saratoga park to Saratoga National Battlefield Park, and another bill to help stop counterfeit imports.",
      head: "Two more *new laws*",
      photo: "saratoga-monument",
      card: {
        type: "list",
        items: [
          "Saratoga National Battlefield Park",
          "More sharing of information on counterfeit imports",
        ],
      },
    },
    {
      say: "Five more bills went to the President, including three on federal land in California.",
      head: "*5 bills* on the President's desk",
      photo: "crop-rows",
      card: {
        type: "list",
        items: [
          "Land for the Shingle Springs Band of Miwok Indians",
          "Land for the Pit River Tribe",
          "A Yosemite boundary swap",
          "Private events at the Gateway Arch",
          "Evidence storage in child exploitation cases",
        ],
      },
    },
    {
      outro: true,
      say: "Thanks for joining us at Congress Weekly. Check out our newsletter at unuminitiative.com.",
      head: "Congress Weekly",
      sub: "Every major bill that moved, in plain English. Free, every Monday.",
    },
  ],
};
