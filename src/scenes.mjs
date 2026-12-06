// Twelve card scenes, each drawn at 300x70 so the 240x70 card band crops only
// the empty edges and never stretches the artwork.
export const SCENES = [
  // 1 Hormuz
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22151f"/><stop offset=".5" stop-color="#6b261c"/><stop offset="1" stop-color="#d97a2f"/></linearGradient>
<linearGradient id="hsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27302f"/><stop offset="1" stop-color="#080e12"/></linearGradient>
<g id="tkH"><path d="M-45 3 L40 3 L34 13 L-38 13Z" fill="#0b0b0b"/><path d="M-45 3 L40 3 L39 5 L-44 5Z" fill="#8c1f1a"/><rect x="-34" y="-3" width="11" height="6" fill="#e8dfcd"/><rect x="-31" y="-7" width="5" height="4" fill="#b3261e"/><rect x="-18" y="1" width="44" height="1.5" fill="#4d4d4d"/><path d="M-15 3 C -21 -11, -6 -13, -11 -30 C 0 -19, 5 -4, 2 3Z" fill="#ff5a0a"/><path d="M-5 3 C -10 -5, 1 -8, -2 -19 C 8 -12, 10 -1, 7 3Z" fill="#ffc23d"/><path d="M-26 3 C -30 -4, -22 -6, -24 -16 C -16 -9, -13 0, -14 3Z" fill="#ff8a1e"/><path d="M-8 -20 C -24 -38, -6 -48, -24 -66" stroke="#211c1a" stroke-width="10" fill="none" opacity=".5" stroke-linecap="round"/><path d="M2 -22 C 12 -40, -2 -50, 10 -68" stroke="#2a2320" stroke-width="7" fill="none" opacity=".4" stroke-linecap="round"/></g>
</defs>
<rect width="300" height="70" fill="url(#hsky)"/>
<circle cx="160" cy="52" r="50" fill="#ffb44f" opacity=".2"/>
<path d="M0 44 L28 41 L54 45 L70 43 L70 70 L0 70Z" fill="#120d0c"/>
<path d="M300 70 L300 39 L272 43 L242 51 L230 70Z" fill="#120d0c"/>
<rect y="49" width="300" height="21" fill="url(#hsea)"/>
<path d="M0 49 H300" stroke="#e08a3c" stroke-width=".6" opacity=".55"/>
<g stroke="#6b6f6b" stroke-width=".5" opacity=".4" fill="none"><path d="M44 60 q5 -1 10 0 t10 0"/><path d="M90 65 q5 -1 10 0 t10 0"/><path d="M210 61 q5 -1 10 0 t10 0"/><path d="M250 66 q5 -1 10 0 t10 0"/></g>
<use href="#tkH" transform="translate(100,54) scale(.5)"/>
<use href="#tkH" transform="translate(170,56) scale(.72)"/>
<use href="#tkH" transform="translate(235,53) scale(.4)"/>
<text x="38" y="13" fill="#f2e6d2" font-family="Segoe UI, Arial" font-size="5" font-weight="700" letter-spacing="1.2">STRAIT OF HORMUZ</text>
<text x="262" y="13" fill="#ffce8a" font-family="Segoe UI, Arial" font-size="6" font-weight="700" letter-spacing=".8" text-anchor="end">5 SHIPS</text>
</svg>`,

  // 2 Tianwen-2
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#05070d"/>
<g fill="#fff"><circle cx="44" cy="9" r=".8"/><circle cx="78" cy="18" r=".5"/><circle cx="106" cy="7" r=".9"/><circle cx="130" cy="23" r=".5"/><circle cx="162" cy="10" r=".7"/><circle cx="196" cy="6" r=".5"/><circle cx="226" cy="18" r=".7"/><circle cx="256" cy="9" r=".6"/><circle cx="276" cy="24" r=".5"/><circle cx="30" cy="34" r=".5"/><circle cx="120" cy="48" r=".5"/><circle cx="252" cy="44" r=".5"/></g>
<circle cx="60" cy="26" r="12" fill="#2b6da3"/><path d="M52 20 q9 5 16 -1 q-4 9 -8 11 q-6 -2 -8 -10z" fill="#6fa86a" opacity=".85"/>
<ellipse cx="222" cy="55" rx="54" ry="14" fill="#9a8f7d"/><ellipse cx="222" cy="55" rx="54" ry="14" fill="none" stroke="#c9bfae" stroke-width=".6" opacity=".5"/>
<circle cx="196" cy="52" r="4" fill="#6b6255" opacity=".8"/><circle cx="236" cy="59" r="3" fill="#6b6255" opacity=".7"/><circle cx="252" cy="50" r="2.5" fill="#6b6255" opacity=".7"/>
<g transform="translate(150,30) rotate(-8)">
<rect x="-8" y="-7" width="26" height="14" fill="#d8d2c3"/><rect x="18" y="-5" width="12" height="10" fill="#b9b2a0"/>
<rect x="-46" y="-5" width="38" height="10" fill="#2b4a6b"/><rect x="-46" y="-5" width="38" height="10" fill="none" stroke="#7fa6c9" stroke-width=".6"/>
<rect x="30" y="-1" width="18" height="2" fill="#cfc7b8"/><path d="M48 0 l7 -3 v6z" fill="#e8c98f"/><circle cx="2" cy="0" r="2.2" fill="#b3261e"/>
</g>
<text x="38" y="13" fill="#f2e6d2" font-family="Segoe UI, Arial" font-size="5" font-weight="700" letter-spacing="1.2">TIANWEN-2 · 2016 HO3</text>
<text x="262" y="66" fill="#ffce8a" font-family="Segoe UI, Arial" font-size="5" font-weight="700" letter-spacing=".6" text-anchor="end">RETURN 2027</text>
</svg>`,

  // 3 Ukraine
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<linearGradient id="usky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1222"/><stop offset=".7" stop-color="#1b2a45"/><stop offset="1" stop-color="#51302a"/></linearGradient>
<radialGradient id="uglow"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>
</defs>
<rect width="300" height="70" fill="url(#usky)"/>
<circle cx="205" cy="40" r="30" fill="url(#uglow)"/>
<g fill="#0c111a"><rect x="42" y="38" width="16" height="32"/><rect x="60" y="30" width="12" height="40"/><rect x="74" y="44" width="18" height="26"/><rect x="94" y="32" width="10" height="38"/><rect x="106" y="46" width="20" height="24"/><rect x="128" y="36" width="14" height="34"/><rect x="144" y="48" width="16" height="22"/></g>
<g fill="#e8c98f" opacity=".7"><rect x="63" y="35" width="2" height="3"/><rect x="79" y="49" width="2" height="3"/><rect x="97" y="38" width="2" height="3"/><rect x="111" y="51" width="2" height="3"/><rect x="131" y="41" width="2" height="3"/><rect x="147" y="53" width="2" height="3"/></g>
<path d="M38 7 L118 36" stroke="#ffb347" stroke-width="2"/><path d="M38 7 L118 36" stroke="#ffe0a3" stroke-width=".7"/>
<circle cx="119" cy="36" r="6" fill="#ff5a0a"/><circle cx="119" cy="36" r="2.4" fill="#ffe08a"/>
<path d="M119 30 l1.4 3 3.2 .6 -2.4 2.2 .7 3.2 -2.9 -1.6 -2.9 1.6 .7 -3.2 -2.4 -2.2 3.2 -.6z" fill="#ffd166"/>
<g transform="translate(215,40)"><path d="M-12 20 L0 -16 L12 20Z" fill="#2f7d4f"/><path d="M-9 12 L0 -18 L9 12Z" fill="#3f9a63"/><path d="M-6 4 L0 -20 L6 4Z" fill="#54b57a"/><rect x="-3" y="20" width="6" height="4" fill="#7a4a26"/><circle cx="0" cy="-23" r="2.2" fill="#ffd700"/></g>
<g transform="translate(244,28)"><circle r="3.2" fill="#ff5a0a"/><circle r="1.2" fill="#ffe08a"/><path d="M-6 2 l-3 3 M6 2 l3 3 M-6 -2 l-3 -3 M6 -2 l3 -3" stroke="#ffb347" stroke-width=".8"/></g>
<text x="38" y="13" fill="#f2e6d2" font-family="Segoe UI, Arial" font-size="5" font-weight="700" letter-spacing="1.2">KYIV · 50.4N 30.5E</text>
</svg>`,

  // 4 Israel
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#1b2a4a"/>
<rect x="55" y="36" width="190" height="22" fill="#efe9db"/><rect x="68" y="29" width="164" height="7" fill="#d7d0bf"/>
<g fill="#b9b2a0"><rect x="68" y="39" width="5" height="18"/><rect x="92" y="39" width="5" height="18"/><rect x="116" y="39" width="5" height="18"/><rect x="140" y="39" width="5" height="18"/><rect x="164" y="39" width="5" height="18"/><rect x="188" y="39" width="5" height="18"/><rect x="212" y="39" width="5" height="18"/><rect x="236" y="39" width="5" height="18"/></g>
<path d="M50 64 A100 32 0 0 1 250 64" fill="none" stroke="#5c6f90" stroke-width="4"/>
<path d="M50 64 A100 32 0 0 1 208 34" fill="none" stroke="#ffcf5c" stroke-width="4"/>
<text x="150" y="58" fill="#1b2a4a" font-family="Segoe UI, Arial" font-size="9" font-weight="700" text-anchor="middle">61 / 120</text>
</svg>`,

  // 5 Gambia
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#1f303c"/>
<rect x="84" y="27" width="32" height="38" rx="3" fill="#b02a26"/><rect x="126" y="22" width="32" height="43" rx="3" fill="#1f4f8f"/><rect x="168" y="29" width="32" height="36" rx="3" fill="#2f7d4f"/>
<ellipse cx="100" cy="27" rx="16" ry="2.6" fill="#e0c9a6"/><ellipse cx="142" cy="22" rx="16" ry="2.6" fill="#e0c9a6"/><ellipse cx="184" cy="29" rx="16" ry="2.6" fill="#e0c9a6"/>
<circle cx="100" cy="15" r="3" fill="#f2e6cf"/><circle cx="142" cy="10" r="3" fill="#f2e6cf"/><circle cx="184" cy="17" r="3" fill="#f2e6cf"/>
<path d="M100 3 v9 M142 0 v7 M184 5 v9" stroke="#f2e6cf" stroke-width=".8"/>
<text x="216" y="38" fill="#e8c98f" font-family="Segoe UI, Arial" font-size="6" font-weight="700" letter-spacing=".7">1 MARBLE</text>
<text x="216" y="46" fill="#b9b2a3" font-family="Segoe UI, Arial" font-size="5" letter-spacing=".6">1 VOTE</text>
</svg>`,

  // 6 Azores
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#26343c"/>
<g stroke="#8fb0bd" stroke-width=".9" opacity=".75"><path d="M42 8 l3 5"/><path d="M72 5 l2 5"/><path d="M112 9 l3 5"/><path d="M152 4 l2 5"/><path d="M192 8 l3 5"/><path d="M232 5 l2 5"/><path d="M272 9 l3 5"/></g>
<rect x="208" y="18" width="36" height="28" fill="#e8e2d4"/><path d="M204 18 l22 -13 22 13z" fill="#a33a2a"/><rect x="222" y="28" width="9" height="18" fill="#5a6b72"/>
<path d="M0 45 C 45 41, 75 50, 120 46 C 165 42, 205 52, 250 47 C 275 44, 290 47, 300 45 L300 70 L0 70Z" fill="#6b5436"/>
<path d="M0 57 C 55 53, 90 62, 145 58 C 200 54, 240 63, 300 58 L300 70 L0 70Z" fill="#4a3a27"/>
<g transform="translate(92,40) rotate(-8)"><path d="M0 0 h62 v16 h-62z" fill="#b8c0c4"/><path d="M10 -7 h28 l14 7 h-42z" fill="#d7dde0"/><circle cx="12" cy="18" r="6" fill="#141414"/><circle cx="50" cy="18" r="6" fill="#141414"/></g>
</svg>`,

  // 7 India
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#2a2340"/>
<path d="M150 7 C 119 7, 105 22, 105 38 L105 52 L195 52 L195 38 C 195 22, 181 7, 150 7Z" fill="#efe9db"/>
<rect x="101" y="52" width="98" height="3" fill="#d7d0bf"/>
<path d="M150 7 v45" stroke="#c9c0ad" stroke-width=".8"/>
<g fill="#ff9933"><circle cx="113" cy="30" r="2.6"/><circle cx="123" cy="19" r="2.6"/><circle cx="150" cy="13" r="2.6"/><circle cx="177" cy="19" r="2.6"/></g>
<g fill="#f4f0e6"><circle cx="110" cy="40" r="2.6"/><circle cx="125" cy="28" r="2.6"/><circle cx="150" cy="22" r="2.6"/><circle cx="175" cy="28" r="2.6"/></g>
<g fill="#138808"><circle cx="121" cy="42" r="2.3"/><circle cx="138" cy="36" r="2.3"/><circle cx="162" cy="36" r="2.3"/><circle cx="179" cy="42" r="2.3"/></g>
<text x="212" y="28" fill="#ff9933" font-family="Segoe UI, Arial" font-size="9" font-weight="700">33%</text>
<text x="212" y="38" fill="#d9d2c3" font-family="Segoe UI, Arial" font-size="5.4" letter-spacing=".6">WOMEN'S</text>
<text x="212" y="46" fill="#d9d2c3" font-family="Segoe UI, Arial" font-size="5.4" letter-spacing=".6">SEATS</text>
</svg>`,

  // 8 Australia
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#3a1d12"/>
<circle cx="240" cy="18" r="9" fill="#ffb03a"/><circle cx="240" cy="18" r="16" fill="#ffb03a" opacity=".16"/>
<path d="M0 54 C 45 50, 75 57, 120 53 C 165 49, 205 56, 250 52 L300 50 L300 70 L0 70Z" fill="#7a2617"/>
<path d="M42 56 C 37 44, 52 42, 47 29 C 59 37, 59 49, 57 56Z" fill="#ff6a12"/>
<path d="M55 56 C 52 48, 63 46, 60 36 C 69 42, 69 52, 67 56Z" fill="#ffd166"/>
<path d="M78 56 C 74 47, 86 45, 82 34 C 91 41, 91 51, 89 56Z" fill="#ff8a1e"/>
<rect x="204" y="16" width="9" height="36" rx="4.5" fill="#efe9db"/>
<rect x="206.5" y="28" width="4" height="20" fill="#d2301f"/><circle cx="208.5" cy="58" r="6" fill="#d2301f"/>
<path d="M192 26 h4 M192 36 h4 M192 46 h4" stroke="#efe9db" stroke-width=".8"/>
<path d="M150 18 q10 -3 20 0 M160 26 q10 -3 20 0 M140 34 q10 -3 20 0" stroke="#c9a27a" stroke-width=".8" fill="none" opacity=".7"/>
</svg>`,

  // 9 United States storms
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#1c2b3a"/>
<path d="M48 30 C 48 14, 70 8, 84 16 C 94 4, 124 6, 132 22 C 150 22, 156 32, 152 40 L48 40Z" fill="#8d98a3"/>
<path d="M88 42 C 72 52, 108 56, 92 66" stroke="#c7d0d8" stroke-width="4" fill="none" opacity=".85"/>
<path d="M64 44 l-6 12 h8 l-6 12" stroke="#ffd166" stroke-width="2" fill="none"/>
<path d="M130 44 l-4 9 h6 l-4 11" stroke="#ffd166" stroke-width="1.6" fill="none"/>
<path d="M42 48 l-5 8 M56 52 l-5 8 M148 48 l-5 8 M162 52 l-5 8 M176 48 l-5 8 M190 52 l-5 8" stroke="#8fb0bd" stroke-width=".9" opacity=".7"/>
<text x="216" y="30" fill="#ffd166" font-family="Segoe UI, Arial" font-size="10" font-weight="700">50M</text>
<text x="216" y="40" fill="#b9c3cd" font-family="Segoe UI, Arial" font-size="5.4" letter-spacing=".6">UNDER</text>
<text x="216" y="48" fill="#b9c3cd" font-family="Segoe UI, Arial" font-size="5.4" letter-spacing=".6">THREAT</text>
</svg>`,

  // 10 Formula 1
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#141414"/>
<path d="M0 54 C 70 54, 90 48, 150 48 L300 48" stroke="#3a3a3a" stroke-width="10" fill="none"/><path d="M0 55 C 70 55, 90 49, 150 49 L300 49" stroke="#6b6b6b" stroke-width=".7" fill="none"/>
<g transform="translate(145,38)"><path d="M-50 8 h24 l10 -10 h26 l12 10 h24 l7 6 h-103z" fill="#b3261e"/><path d="M-8 -2 h17 l5 6 h-24z" fill="#e8e2d4"/><circle cx="-31" cy="14" r="6" fill="#111"/><circle cx="29" cy="14" r="6" fill="#111"/><path d="M-53 3 h10 l-5 -6z" fill="#b3261e"/></g>
<g transform="translate(222,18)"><rect width="40" height="24" fill="#fff"/><g fill="#111"><rect width="7" height="7"/><rect x="14" width="7" height="7"/><rect x="28" width="7" height="7"/><rect x="7" y="7" width="7" height="7"/><rect x="21" y="7" width="7" height="7"/><rect y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="28" y="14" width="7" height="7"/></g></g>
<text x="38" y="22" fill="#ffcf5c" font-family="Segoe UI, Arial" font-size="10" font-weight="700">P1</text>
<text x="38" y="32" fill="#b9b2a3" font-family="Segoe UI, Arial" font-size="5.4" letter-spacing=".6">HADJAR</text>
</svg>`,

  // 11 Bitcoin
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#161616"/>
<g stroke="#b3261e" stroke-width="4"><path d="M52 14 v20"/><path d="M78 8 v26"/><path d="M104 18 v22"/><path d="M130 6 v24"/></g>
<g stroke="#2f7d4f" stroke-width="4"><path d="M65 22 v14"/><path d="M91 16 v16"/><path d="M117 24 v12"/></g>
<path d="M148 14 L178 38" stroke="#ffcf5c" stroke-width="1.6" stroke-dasharray="4 4"/>
<circle cx="226" cy="36" r="17" fill="#f2a900"/><circle cx="226" cy="36" r="17" fill="none" stroke="#ffe08a" stroke-width="1"/>
<text x="226" y="42" fill="#5a3a00" font-family="Segoe UI, Arial" font-size="18" font-weight="700" text-anchor="middle">₿</text>

</svg>`,

  // 12 P-256
  `<svg viewBox="0 0 300 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="300" height="70" fill="#1a2438"/>
<rect x="48" y="12" width="92" height="46" rx="3" fill="#e8e2d4"/><rect x="48" y="12" width="92" height="9" rx="3" fill="#b3261e"/>
<rect x="58" y="28" width="64" height="3" fill="#8a8274"/><rect x="58" y="36" width="48" height="3" fill="#8a8274"/><rect x="58" y="44" width="56" height="3" fill="#8a8274"/>
<g transform="translate(196,34)"><path d="M-15 -2 v-7 a15 15 0 0 1 30 0 v7" fill="none" stroke="#e8c98f" stroke-width="4"/><rect x="-21" y="-2" width="42" height="22" rx="3" fill="#e8c98f"/><path d="M-3 2 l6 8 -3 2 -6 -6z" fill="#1a2438"/><circle cx="0" cy="9" r="2" fill="#1a2438"/></g>
<text x="230" y="30" fill="#ffcf5c" font-family="Segoe UI, Arial" font-size="9" font-weight="700">P-256</text>
<text x="230" y="40" fill="#b9b2a3" font-family="Segoe UI, Arial" font-size="5.4" letter-spacing=".6">DROPPED</text>
</svg>`,
];

