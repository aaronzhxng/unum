# Video photo library

Backgrounds and cards for `video.mjs`. Only add photos we are free to use:
public domain, CC0, or our own. Add each new file to `credits.json` (the
credit line that goes in the post caption, or `null` when none is needed).

| File | What | Source | Rights |
|---|---|---|---|
| `loc-04492.jpg` | Aerial view of the Capitol | [Library of Congress, Highsmith 04492](https://www.loc.gov/item/2010630477/) | Public domain (Carol M. Highsmith gift) |
| `loc-12503.jpg` | Capitol dome with clouds | [Library of Congress, Highsmith 12503](https://www.loc.gov/item/2011630697/) | Public domain |
| `loc-12568.jpg` | House Chamber doorway corridor | [Library of Congress, Highsmith 12568](https://www.loc.gov/item/2011630762/) | Public domain |
| `loc-13962.jpg` | White House at dusk | [Library of Congress, Highsmith 13962](https://www.loc.gov/item/2011632156/) | Public domain |
| `loc-16167.jpg` | Capitol dome, tall crop | [Library of Congress, Highsmith 16167](https://www.loc.gov/item/2011634360/) | Public domain |
| `pennies-pile-1.jpg` | Pile of pennies | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pile_of_Pennies_1_(25589910930).jpg) | CC0 |
| `penny-2025.jpg` | 2025 Lincoln cent | [Wikimedia Commons, U.S. Mint](https://commons.wikimedia.org/wiki/File:2025_Lincoln_cent_obverse,_uncirculated,_Philadelphia_mint.jpg) | Public domain (U.S. government work) |
| `members/<bioguide>.jpg` | Official portraits | [bioguide.congress.gov](https://bioguide.congress.gov), [unitedstates/images](https://github.com/unitedstates/images) | Public domain (U.S. government work) |

Highsmith photos of artworks (statues, murals, paintings) can still be under
the artist's copyright, so stick to buildings, rooms and skylines.

Larger copies of any Highsmith photo: `https://tile.loc.gov/image-services/iiif/service:pnp:highsm:<folder>:<number>/full/,2400/0/default.jpg`,
where the folder is the number rounded down to the hundred (`12500:12503`).

## Officials (on this computer only)

`officials/` holds photos of every member of Congress, the Supreme Court and
the President's cabinet, unpacked from the shared Drive zip. It stays out of
git, so copy it onto each computer that renders videos.

- `officials/congress/`: senators, representatives, delegates and the
  resident commissioner
- `officials/executive/`: the President, Vice President and cabinet-level
  officials
- `officials/court/`: the justices
- `officials/people.json`: each person's role, party and state, and each
  photo's credit and source

A script can use one straight from there
(`photo: "officials/congress/jeffries-hakeem-J000294-1.jpg"`), and its
credit goes in the caption from `people.json`. Before committing a script,
copy the photos it uses into `members/` or `people/` so the video still
renders on a computer without `officials/`.
