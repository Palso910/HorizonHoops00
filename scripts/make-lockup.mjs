import { readFileSync, writeFileSync } from "node:fs";

const wm = readFileSync("brand/logo/wordmark-on-light.svg", "utf8");
const d = wm.match(/<path d="([^"]+)"/)[1];

const mark = `
  <g transform="translate(10 20) scale(0.6)" fill="none" stroke="currentColor">
    <circle cx="100" cy="100" r="92" stroke-width="8"/>
    <path d="M64 54v92M136 54v92M64 100h72" stroke-width="13" stroke-linecap="square"/>
    <path d="M78 104 90 142h20l12-38" stroke-width="5"/>
    <path d="M88 104l8 38M112 104l-8 38M84 123h32" stroke-width="3.5"/>
    <circle cx="100" cy="74" r="11" fill="#D6441E" stroke="none"/>
  </g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 160" width="840" height="160" role="img" aria-label="Horizon Hoops">
  <title>Horizon Hoops</title>${mark}
  <g transform="translate(150 37) scale(0.9)"><path d="${d}" fill="currentColor"/></g>
</svg>
`;

writeFileSync("public/logo/horizon-hoops.svg", svg);
console.log("public/logo/horizon-hoops.svg écrit");
