// Original stage drawings. All actors face right and turn around their centre.
const eyes='<circle cx="13" cy="-10" r="3" fill="#20314d"/><circle cx="14" cy="-11" r="1" fill="white"/>';
function pet(dog){
  const fur=dog?"#fff8e4":"#f8a242",patch=dog?"#374560":"#d46832";
  return `<g stroke="#502f2e" stroke-width="1.8" fill="${fur}" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-12 3Q-31 9-29-10Q-27-18-23-11Q-22-2-13-4" fill="${patch}"/>
    <path d="M-13 0L-23 14Q-26 23-16 20L-6 10L7 12L18 21Q26 22 22 15L13 2Z" fill="${patch}"/>
    <path d="M11-9Q-10-11-17-3Q-23 4-15 10L-10 20Q-1 24-3 16L-5 11H6L1 18Q-1 23 8 21L18 8Z"/>
    <path d="M-14-5Q-7 8-3-8" fill="${patch}" stroke="none"/>
    <path d="M2-6L10 6L20 2L7-11Z" fill="#41c8bc"/>
    <path d="M-1-13Q1-24 15-23L21-28L24-13L31-10Q35 0 22 2Q0 4-1-13Z"/>
    ${dog?'<path d="M9-19Q3-28-8-16Q-13-1-4 0Q6 1 9-19" fill="#36455f"/>':'<path d="M2-13L-3-28L13-20" fill="#f59e44"/><path d="M5-17L2-23L9-19" stroke="none" fill="#ef8471"/>'}
    <path d="M19-4Q22 0 26-5" fill="none"/>
    <path d="M29-10h4l-2 3Z" fill="#282f3a"/>
    </g>${eyes}`;
}
const fish=(a,b)=>`<path d="M-13 0L-33-20Q-30 0-33 20ZM-11-9L-7-23L9-13M-12 9L3 23L12 10" fill="${b}"/>
  <ellipse rx="25" ry="16" fill="${a}"/><path d="M-11-14Q-18 0-11 14M2-15Q-5 0 2 15" stroke="white" stroke-width="5" fill="none"/>
  <circle cx="14" cy="-4" r="6" fill="white"/><circle cx="16" cy="-4" r="3" fill="#212f48"/>
  <path d="M15 6q3 4 7-1" fill="none" stroke="#222f46" stroke-width="2"/>`;
function insect(bug){
  if(!bug)return `<g transform="rotate(-18)">${[1,-1].map(i=>`<g transform="scale(${i} 1)">
    <path d="M0 0C45-66 41 8 18 5C41 6 20 49 0 6Z" stroke="#662a77" stroke-width="3" fill="#f677b5"/>
    <circle cx="19" cy="-8" r="7" fill="#fff085"/><circle cx="14" cy="13" r="5" fill="#8b429a"/>
    <path d="M0-7Q1-23 12-22" stroke="#332349" stroke-width="2" fill="none"/></g>`).join("")}
    <ellipse ry="13" rx="4" fill="#392250"/></g>`;
  return `<g stroke="#21334b" stroke-width="3" fill="#24344d"><path d="M-16-25L0 0L-16 25M0-26V26M18-24L0 0L18 24"/>
    <circle cx="19" r="12"/><ellipse cx="-4" rx="23" ry="20" fill="${bug===1?"#ff5545":"#8162ce"}"/>
    <path d="M-25 0H19"/>${[1,-1].map(i=>`<circle cx="-10" cy="${9*i}" r="3"/><circle cx="6" cy="${9*i}" r="3"/><circle cx="24" cy="${4*i}" fill="white" stroke="none" r="2"/>`).join("")}</g>`;
}
export const actors={cat:"Mèo",dog:"Chó",butterfly:"Bướm",fish:"Cá hề",blue:"Cá xanh",lady:"Bọ dừa",beetle:"Bọ cánh cứng"};
export const scenery={white:"Nền trắng",garden:"Khu vườn",sea:"Dưới nước"};
const shapes={cat:pet(false),dog:pet(true),butterfly:insect(0),fish:fish("#ff8739","#e44b22"),blue:fish("#4599f1","#ffde51"),lady:insect(1),beetle:insect(2)};
export function sprite(type){return `<svg viewBox="-36 -34 72 68" aria-label="${actors[type]}">${shapes[type]}</svg>`}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
export function backdrop(name){
  if(name==="white")return "";
  const sea=name==="sea";
  return `<svg viewBox="0 0 480 360"><defs><linearGradient id="sky4" x2="0" y2="1"><stop stop-color="${sea?"#89eafb":"#8edffc"}"/><stop offset="1" stop-color="${sea?"#0b609c":"#ffffcc"}"/></linearGradient></defs>
  <rect width="480" height="360" fill="url(#sky4)"/>${sea?
    `<path fill="#ffde9e" d="M0 277Q76 320 212 287T480 287V360H0Z"/>
    ${repeat(18,i=>`<circle cx="${i*117%480}" cy="${i*67%315}" r="${i%7+2}" fill="none" stroke="#adf4ff" opacity=".6" stroke-width="2"/>`)}
    ${repeat(38,i=>`<path transform="translate(${i*87%500} ${305+i*23%60}) scale(${.2+i%6*.18})" d="M0 0Q-44-33-12-96Q-12-45 4-33Q23-57 13-123Q47-63 10 0" fill="${["#198574","#1aafa1","#ff816b"][i%3]}"/>`)}`:
    `<circle cx="365" cy="68" r="37" fill="#fff897"/>
    <path d="M0 150Q76 55 222 136T480 115V270H0Z" fill="#68b985"/>
    <path d="M0 204Q339 103 480 174V360H0Z" fill="#96d75c"/>
    <path d="M0 280Q154 210 480 241V360H0Z" fill="#74c66a"/>
    <path d="M0 150H480M0 180H480" stroke="#ffeac3" stroke-width="10"/>
    ${repeat(15,i=>`<path transform="translate(${i*34} 128)" d="M0 80V0L8-9L16 0V80" fill="#fffae2"/>`)}
    <path d="M45 222Q81 134 56 62H99L106 222" fill="#965c40"/>
    ${repeat(11,i=>`<circle cx="${i*41%145}" cy="${i*67%100}" r="50" fill="${["#278564","#35a767","#5fbd67"][i%3]}"/>`)}
    <path d="M54 251Q59 207 92 205Q101 149 152 182L196 246Z" fill="#879799"/>
    ${repeat(28,i=>`<g transform="translate(${i*43%475} ${228+i*49%127})"><path d="M0 0v14" stroke="#428541" stroke-width="2"/><circle r="6" fill="${["#ff8877","#fff","#ffd339"][i%3]}"/><circle r="2" fill="#dd7731"/></g>`)}`}</svg>`;
}
