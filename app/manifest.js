export default function manifest() {
  return {
    name: "TrademarkIndia.co",
    short_name: "TrademarkIndia",
    description: "India's trusted intellectual property firm for trademark, patent, copyright and design registration.",
    start_url: "/",
    display: "standalone",
    background_color: "#08080a",
    theme_color: "#08080a",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
