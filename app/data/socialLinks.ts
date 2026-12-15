// Unum's social media accounts, shared by Tips & Resources and the home
// carousel's follow slide. The website's own list is in website/src/site.mjs;
// keep the two in step.

export type SocialLink = { label: string; url: string; icon: any };

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Instagram",
    url: "https://www.instagram.com/unuminitiative/",
    icon: require("../../assets/social_icons/instagram.png"),
  },
  {
    label: "TikTok",
    url: "https://www.tiktok.com/@unuminitiative",
    icon: require("../../assets/social_icons/tiktok.png"),
  },
  {
    label: "YouTube",
    url: "https://www.youtube.com/@unuminitiative",
    icon: require("../../assets/social_icons/youtube.png"),
  },
  {
    label: "X",
    url: "https://x.com/unuminitiative",
    icon: require("../../assets/social_icons/x.png"),
  },
  {
    label: "Threads",
    url: "https://www.threads.com/@unuminitiative",
    icon: require("../../assets/social_icons/threads.png"),
  },
  {
    label: "Bluesky",
    url: "https://bsky.app/profile/unuminitiative.bsky.social",
    icon: require("../../assets/social_icons/bluesky.png"),
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/company/unuminitiative",
    icon: require("../../assets/social_icons/linkedin.png"),
  },
];

// The newsletter's signup, which opens the subscribe form on the website
export const NEWSLETTER_SUBSCRIBE_URL =
  "https://unuminitiative.com/newsletter#subscribe";
