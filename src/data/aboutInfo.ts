interface AboutField {
  key: string;
  value: string;
  icon: string; // Font Awesome <i class={`fas ${icon}`}></i>
}

export const aboutInfo: AboutField[] = [
  {
    key: "Education",
    value: "Bachelor of IT (Software Development)",
    icon: "fa-graduation-cap",
  },
  {
    key: "Interests",
    value: "eCommerce, data, AI tools",
    icon: "fa-lightbulb",
  },
  {
    key: "Languages",
    value: "Python, TypeScript, PHP, Liquid",
    icon: "fa-code",
  },
  {
    key: "Frameworks",
    value: "Shopify (Liquid), React, Next.js, Node.js, Laravel",
    icon: "fa-layer-group",
  },
  {
    key: "Spoken",
    value: "Japanese (native), English",
    icon: "fa-comments",
  },
  {
    key: "Location",
    value: "Sydney, Australia",
    icon: "fa-location-dot",
  },
];
