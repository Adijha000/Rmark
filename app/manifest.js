export default function manifest() {
  return {
    name: "RMark Trademark Co.",
    short_name: "RMark",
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
