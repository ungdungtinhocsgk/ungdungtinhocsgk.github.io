// Illustrations shared by the train, play scenes and sticker board.
export function svg(body, box = "0 0 100 100") {
  return `<svg viewBox="${box}" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

const star = '<path d="M50 6Q54 6 65 33Q97 34 96 40Q97 43 74 62Q81 95 75 93L50 79L25 93Q18 94 26 62Q1 42 4 39Q4 34 35 33Q46 6 50 6Z" fill="currentColor" stroke="var(--edge,#fff)" stroke-width="6"/><path d="M17 42L37 40L44 26" stroke="white" stroke-width="5" fill="none" opacity=".65"/>';
const icons = {
  star,
  sound: '<path d="M10 35H30L53 15V85L30 65H10Z" fill="#9bf5ff" stroke="white" stroke-width="5"/><path d="M67 34Q81 50 67 66M79 21Q104 50 79 79" fill="none" stroke="white" stroke-width="7"/>',
  mute: '<path d="M10 35H30L53 15V85L30 65H10Z" fill="#9bf5ff" stroke="white" stroke-width="5"/><path d="M68 36L93 64M93 36L68 64" stroke="#ffadcf" stroke-width="8"/>',
  parents: '<path d="M3 91V78Q27 49 58 77V91" fill="#57ddeb"/><ellipse cx="30" cy="34" rx="25" ry="26" fill="#422a55"/><rect x="11" y="23" width="39" height="44" rx="18" fill="#ffd3a2"/><path d="M7 33L11 16L44 14L53 32L32 22" fill="#422a55"/><path d="M42 63Q34-4 72 12Q99 17 96 67L83 79H53" fill="#422a55"/><path d="M43 91Q43 66 67 66T92 91" fill="#ff87b6"/><rect x="49" y="27" width="39" height="43" rx="19" fill="#ffc98d"/><path d="M46 44L48 21L83 19L92 42L64 29" fill="#422a55"/><path d="M22 42V45M38 42V45M60 46V49M76 46V49" stroke="#302349" stroke-width="5"/><path d="M25 54Q30 60 35 54M63 58Q68 64 73 58" fill="none" stroke="#963c49" stroke-width="3"/>',
  stickers: '<path d="M15 74L9 23L34 43L50 13L66 43L91 23L85 74Q50 91 15 74Z" fill="#ffbf1b" stroke="#ffef70" stroke-width="6"/><path d="M22 73Q51 81 78 73" stroke="#fff9a8" stroke-width="6" fill="none"/><path d="M50 37L61 51L50 64L39 51Z" fill="#fa4585"/><g fill="#ffef70"><circle cx="9" cy="23" r="7"/><circle cx="91" cy="23" r="7"/><circle cx="50" cy="13" r="8"/></g>',
  back: '<path d="M47 13L7 50L47 87V65H80Q95 50 80 35H47Z" fill="#9ded55" stroke="#ecffb0" stroke-width="5"/>',
  exit: '<path d="M54 17H14V83H54M35 50H88M68 28L90 50L68 72" stroke="white" stroke-width="10" fill="none"/>',
  grid: Array.from({length:9}, (_,i) => `<circle cx="${22+28*(i%3)}" cy="${22+28*Math.floor(i/3)}" r="9" fill="white"/>`).join(""),
  next: '<path d="M10 50H88M55 16L90 50L55 84" stroke="white" stroke-width="11" fill="none"/>',
  left: '<path d="M12 50L79 12L64 50L79 88Z" fill="#63f6ff" stroke="white" stroke-width="4"/>',
  pause: '<path d="M30 20V80M70 20V80" stroke="white" stroke-width="16"/>',
  play: '<path d="M26 12L87 50L26 88Z" fill="white"/>',
  again: '<path d="M82 32A36 36 0 1 0 85 61M84 8V34H57" fill="none" stroke="white" stroke-width="11"/>',
  book: '<path d="M50 26Q30 10 7 18V78Q30 69 50 86Q70 69 93 78V18Q70 10 50 26" fill="#fff8df" stroke="#66ffff" stroke-width="5"/><path d="M50 26V83M16 34L37 38M16 48L37 52M63 38L84 34M63 52L84 48" stroke="#70abde" stroke-width="5"/>',
  rock: '<path fill="#948294" stroke="#ecd3b5" stroke-width="4" d="M6 40L26 12L54 6L90 22L96 63L70 94L21 85Z"/><path fill="#5b536d" d="M9 43Q64 99 89 24L94 63L70 92L22 83Z"/><g fill="#65536a"><ellipse cx="32" cy="36" rx="13" ry="10"/><circle cx="57" cy="55" r="11"/><circle cx="63" cy="23" r="7"/></g>',
  ufo: '<circle cx="50" cy="47" r="27" fill="#a0f4fe" stroke="#4daeff" stroke-width="6"/><path d="M33 30L43 26" stroke="white" stroke-width="6"/><ellipse cx="50" cy="58" rx="47" ry="17" fill="#9569ff" stroke="#96c2ff" stroke-width="5"/><path d="M20 58H21M50 62H51M79 58H80" stroke="#feef74" stroke-width="10"/>',
  astronaut: '<path d="M40 79L31 95M60 79L69 95M32 59L17 65L6 51M67 60L83 53L90 39" stroke="#e8f8ff" stroke-width="13" fill="none"/><rect x="29" y="40" width="42" height="46" rx="10" fill="#cce9ff"/><path d="M43 68H57" stroke="#3581b0" stroke-width="9"/><circle cx="50" cy="32" r="31" fill="white"/><rect x="24" y="17" width="52" height="35" rx="16" fill="#234380"/><path d="M33 34Q33 24 47 24" stroke="#75e0ff" stroke-width="6" fill="none"/><path d="M20 29V40M80 29V40" stroke="#ff834b" stroke-width="8"/>',
  truck: '<path d="M0 73H100V100H0" fill="#506889"/><path d="M1 87H100" stroke="white" stroke-width="2" stroke-dasharray="10"/><rect x="35" y="25" width="59" height="46" rx="8" fill="#0eacc7"/><path d="M42 29H86" stroke="#59ebec" stroke-width="4"/><path d="M6 69V55L17 34H34V69Z" fill="#ffc338"/><path d="M10 55L19 38H31V55Z" fill="#a5fbff"/><path d="M64 31Q40 60 64 63Q88 60 64 31" fill="white"/><path d="M57 52Q57 57 62 57" stroke="#84e7ef" stroke-width="3" fill="none"/><path d="M6 67H94" stroke="#097899" stroke-width="6"/><path d="M23 71H24M76 71H77" stroke="#2a3558" stroke-width="19"/><path d="M23 71H24M76 71H77" stroke="#cee1ea" stroke-width="9"/>',
  drop: '<path d="M50 4C47 14 15 42 15 61A35 35 0 1 0 85 61C85 42 53 14 50 4" fill="#1cbafa" stroke="#097fd2" stroke-width="4"/><path d="M29 60Q28 51 42 36" stroke="white" stroke-width="8" fill="none"/>',
  egg: '<path d="M3 83Q-2 7 97 22Q92 91 3 83Z" fill="#8ed52e" stroke="#458935" stroke-width="3"/><path d="M3 83L78 35M28 67L31 41M44 57L70 61" stroke="#50ac3a" stroke-width="4"/>'+[ [35,39],[55,34],[69,46],[47,53],[29,56],[59,63] ].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#fff7bc" stroke="#dbb956" stroke-width="2"/>`).join(""),
  pupa: '<path d="M25 8Q65 2 87 18" stroke="#46813d" stroke-width="8" fill="none"/><path d="M58 9Q70 23 78 42Q81 74 49 94Q25 81 26 46Z" fill="#93d43d" stroke="#477d37" stroke-width="4"/><path d="M32 52Q45 38 51 21L54 66L47 79" fill="#c8f05e"/><path d="M48 93Q66 60 58 31L75 45Q77 74 48 93" fill="#529d3c"/><path d="M44 30Q60 40 71 32" stroke="#ffda49" stroke-width="5" fill="none"/>',
  larva: '<g stroke="#529039" stroke-width="3" fill="#ace443">'+[ [87,60],[73,66],[58,68],[43,65],[32,55] ].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11"/><path d="M${x} ${y+9}v5" stroke-width="5"/>`).join("")+'<path d="M19 24L13 11M33 25L40 10" stroke="#3a5b41" stroke-width="4"/><circle cx="25" cy="39" r="19" fill="#c4f669"/></g><path d="M18 34V37M32 34V37" stroke="#25334b" stroke-width="5"/><path d="M18 43Q25 53 32 43" stroke="#77363d" stroke-width="3" fill="none"/>',
  adult: ['','translate(100) scale(-1 1)'].map(t=>`<g transform="${t}"><path d="M50 52C30 -6 -20 6 16 53C-1 79 36 105 50 62Z" fill="#ffb723" stroke="#ee7627" stroke-width="4"/><path d="M18 54Q40 49 48 58" stroke="#ff802d" stroke-width="4" fill="none"/><circle cx="22" cy="34" r="10" fill="#ff7736"/><circle cx="29" cy="70" r="7" fill="#fff16e"/><circle cx="35" cy="45" r="4" fill="white"/></g>`).join("")+'<path d="M50 46Q46 22 39 26M50 46Q54 22 61 26" stroke="#693746" stroke-width="3" fill="none"/><path d="M50 45V72" stroke="#673546" stroke-width="10"/>',
};
export const icon = id => svg(icons[id]);
export function character(id) {
  if (id === "cat") return svg(`<path d="M64 104Q101 104 88 73" stroke="#b6a2ed" stroke-width="12" fill="none"/><ellipse cx="48" cy="90" rx="25" ry="30" fill="#9e88d5"/><ellipse cx="48" cy="92" rx="16" ry="24" fill="#fff3ff"/><path d="M16 44L15 12L36 27Q50 24 62 27L84 12L81 49Q84 78 49 78Q10 78 16 44" fill="#c4b4ef"/><path d="M22 35V23L32 30M66 30L77 23V35" fill="#fa91c5"/><path d="M33 47V51M65 47V51" stroke="#322947" stroke-width="8"/><path d="M43 59L49 65L55 59" fill="#d1578c"/><path d="M49 64Q44 71 40 65M49 64Q54 71 58 65" fill="none" stroke="#45375b" stroke-width="2"/><path d="M28 114H39M56 114H67" stroke="#fefcff" stroke-width="12"/>`,"0 0 100 120");
  const girl = id === "mai";
  const top = girl ? "#ff4d89" : "#ff7640";
  return svg(`${girl ? '<path d="M17 62Q-7 94 23 93L40 62M82 62Q107 94 77 93L60 62" fill="#7e4534"/>' : ""}
    <path d="M41 132V163M59 132V163M30 90L15 119M70 90L85 119" stroke="#ffcb91" stroke-width="11"/>
    <path d="M42 165H31M58 165H69" stroke="${girl ? "#ff4087" : "#3e94e8"}" stroke-width="12"/>
    <path d="M30 118H70L69 141H53L50 130L47 141H31" fill="#2868ab"/>
    <path d="M35 79L17 97L27 105L33 100L${girl ? '23 139H77':'29 123H71'}L67 100L73 105L83 97L65 79" fill="${top}"/>
    <path d="M35 94H65M34 106H66M33 118H67" stroke="#fff5aa" stroke-width="5"/>
    <ellipse cx="50" cy="43" rx="45" ry="42" fill="#723e31"/>
    <path d="M11 53H89" stroke="#efaa7a" stroke-width="20"/>
    <rect x="11" y="15" width="78" height="68" rx="32" fill="#ffd09e"/>
    <path d="M8 48Q2 6 51 5Q97 7 92 49Q74 34 69 21Q51 40 19 38L30 30Z" fill="#87452d"/>
    <path d="M31 49V55M69 49V55" stroke="#312139" stroke-width="9"/>
    <path d="M31 48H32M69 48H70" stroke="white" stroke-width="3"/>
    <path d="M40 63Q50 66 60 63Q52 80 40 63" fill="#bf4848"/><path d="M20 62H26M74 62H80" stroke="#ff9380" stroke-width="6"/>
    ${girl ? '<path d="M71 14L58 4V24L72 16L87 25V4Z" fill="#ff4f86"/><circle cx="72" cy="14" r="6" fill="#ffdf3d"/>' : '<path d="M12 28Q21 10 49 10" fill="none" stroke="#b7653e" stroke-width="6"/>'}`,"0 0 100 175");
}

// All four components share one coordinate system, including the dotted templates.
const booster = '<path d="M20 1L32 44V239L39 259H1L8 239V44Z" fill="#e4f9ff"/><path d="M20 1L32 44V239L39 259H24L21 47Z" fill="#97cbdb"/><path d="M6 46H34M7 93H33M7 218H33M7 234H33" stroke="#6288a9" stroke-width="7"/><path d="M11 255H29L34 268H6Z" fill="#657fa1"/>';
const shapes = {
  left: [40,275,booster,'M20 1L32 44V239L39 268H1L8 239V44Z'],
  right: [40,275,booster,'M20 1L32 44V239L39 268H1L8 239V44Z'],
  tank: [80,320,'<path d="M17 274H63L73 318H7Z" fill="#8d8591"/><path d="M6 294V78Q7 23 40 2Q73 23 74 78V294Z" fill="#f9b58e"/><path d="M40 2Q73 23 74 78V294H54V74Q54 24 40 2" fill="#e98e69"/><path d="M6 82Q40 70 74 82" stroke="#85d2e6" stroke-width="19" fill="none"/><path d="M17 119V264" stroke="#ffcea2" stroke-width="8"/>','M6 294V78Q7 23 40 2Q73 23 74 78V294H64L74 318H6L16 294Z'],
  shuttle: [180,210,'<path d="M84 58L48 124L7 143L2 178L90 167L178 178L173 143L132 124L96 58Z" fill="#61cbe2"/><path d="M5 157H175V170H5" fill="#ffdd47"/><path d="M5 170H175" stroke="#fa784a" stroke-width="6"/><path d="M63 190L66 46Q69 8 90 1Q111 8 114 46L117 190Z" fill="#e8fcff"/><path d="M90 1Q111 8 114 46L117 190H90" fill="#aad8ed"/><path d="M69 43Q90 33 111 43L112 59Q90 52 68 59" fill="#375885"/><path d="M58 200L68 144H112L122 200Z" fill="#d7efff"/><path d="M90 167V207" stroke="#3486b9" stroke-width="9"/>','M58 201L63 172L2 178L7 143L48 124L65 88L66 46Q69 8 90 1Q111 8 114 46L115 88L132 124L173 143L178 178L117 172L122 201Z']
};
export function part(id, outline = false) {
  const [w,h,art,path] = shapes[id];
  return svg(outline ? `<path d="${path}" fill="#ffffff08" stroke="currentColor" stroke-width="3" stroke-dasharray="3 8"/>` : art, `-2 -2 ${w+4} ${h+4}`);
}
export function rocket() {
  return `<div class="rocket">${Object.keys(shapes).map(id => `<span class="part ${id}">${part(id)}</span>`).join("")}<b></b></div>`;
}

export function planet(id) {
  const terrain = {
    earth: '<path fill="#7ad76b" d="M1 36L8 14L41 2L58 13L46 28L36 24L27 47L19 41L25 57L34 57L49 68L34 88L30 99L22 65L9 52ZM61 0L92 13L103 54L91 70L80 56L67 72L53 49L65 32L85 34L80 25L62 25L72 14Z"/><path d="M-2 43Q12 33 45 36M56 78Q76 69 115 74M49 25Q89 15 101 26" stroke="white" opacity=".55" stroke-width="4" fill="none"/>',
    mercury: '<g fill="#745e63" opacity=".5"><circle cx="27" cy="27" r="13"/><circle cx="62" cy="19" r="8"/><circle cx="21" cy="66" r="9"/><circle cx="58" cy="58" r="14"/><circle cx="79" cy="38" r="6"/></g>',
    mars: '<path fill="#b73a37" d="M-2 19L42 9L22 32L38 57L0 43ZM60 52L88 27L104 39L93 84L45 93L36 80Z"/><ellipse cx="45" cy="1" rx="25" ry="7" fill="#ffebe2"/>',
    jupiter: '<path d="M-4 21H102M-5 48H110M0 80H101" stroke="#a95f44" stroke-width="10"/><path d="M0 35H100M0 61H100" stroke="#fff5bf" stroke-width="7"/><ellipse cx="69" cy="62" rx="16" ry="8" fill="#c45631" stroke="#fbd193" stroke-width="3"/>',
    saturn: '<path d="M0 17H100M0 32H100M0 64H100M0 85H100" stroke="#ce8247" stroke-width="7"/>',
    uranus: '<path d="M10 0V100M75 0V100" stroke="#92e8e3" stroke-width="15"/>',
    neptune: '<path d="M0 35Q26 20 100 29M0 63Q40 80 100 64" stroke="#235fc9" fill="none" stroke-width="10"/><ellipse cx="35" cy="48" rx="12" ry="5" fill="#1552ae"/>',
    venus: '<path d="M-2 17Q38 2 58 25T110 37M-4 33Q15 19 33 35T105 56M-9 39Q20 71 96 72M0 68Q40 88 86 83" fill="none" stroke="#ffca55" stroke-width="10"/><path d="M8 16Q28 9 45 24M12 45Q21 55 60 53M28 71Q69 86 83 78" fill="none" stroke="#fff099" stroke-width="4"/>',
    sun: "",
  };
  return `<span class="planet ${id}">${svg(terrain[id])}</span>`;
}
