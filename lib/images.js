// ============================================================
// Photography used across the site.
// All images are from Unsplash and verified "Free to use under
// the Unsplash License" (free for commercial use, no attribution
// required) at the time they were added. Source pages, for record:
//   officeMeeting      https://unsplash.com/photos/oWp_brmeBdQ
//   contractSigning    https://unsplash.com/photos/iPheGw7_UaI
//   documentReview     https://unsplash.com/photos/MhqUBTxQ3Hw
//   mumbaiSkyline      https://unsplash.com/photos/RK4tR2jzfOo
//   heroPortrait       https://unsplash.com/photos/a-professional-woman-in-a-suit-smiling-confidently-LlcpQWSWPUo
//   heroBuilding       https://unsplash.com/photos/modern-architecture-with-a-triangular-glass-building-2HIFbbo8LLw
// ============================================================

const u = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?fm=jpg&q=80&w=${w}&auto=format&fit=crop`;

export const images = {
  officeMeeting: {
    src: u("photo-1758518731457-5ef826b75b3b"),
    alt: "Business professionals collaborating around a table in a modern office",
  },
  contractSigning: {
    src: u("photo-1758518731462-d091b0b4ed0d"),
    alt: "Business partners signing a contract at a table",
  },
  documentReview: {
    src: u("photo-1775163024488-e88e4a71179f"),
    alt: "Two professionals reviewing paperwork at a conference table",
  },
  mumbaiSkyline: {
    src: u("photo-1585284293698-585bc453b839", 2000),
    alt: "Mumbai city skyline, Maharashtra, India",
  },
  heroPortrait: {
    src: u("photo-1758518727888-ffa196002e59", 1400),
    alt: "Confident business professional smiling in a modern office",
  },
  heroBuilding: {
    src: u("photo-1760426392296-9abd7fc8cab0", 1200),
    alt: "Modern glass office building facade",
  },
};
