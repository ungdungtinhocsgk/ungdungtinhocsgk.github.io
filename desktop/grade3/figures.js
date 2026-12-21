// Small vector illustrations in the exercises, shared by draggable cards and answers.
const paths={
  tower:'<rect x="22" y="5" width="56" height="90" rx="4" fill="#303844"/><path d="M29 18h42m-42 13h42" stroke="#697783" stroke-width="8"/><circle cx="50" cy="62" r="11" fill="#82d5ff"/><path d="M50 55v9" stroke="#fff" stroke-width="3"/>',
  bank:'<rect x="2" y="20" width="96" height="60" rx="8" fill="#12649c"/><path d="M2 33h96v11H2z" fill="#103953"/><rect x="12" y="51" width="17" height="12" rx="3" fill="#ffdc76"/><text x="35" y="62" fill="white" font-size="12">••••  ••••</text>',
  usb:'<g transform="rotate(35 50 50)"><path d="M35 7h30v35H35z" fill="#a4b2bf"/><path d="M43 15v9m14-9v9" stroke="#42515a" stroke-width="6"/><rect x="29" y="32" width="42" height="64" rx="9" fill="#38475b"/><circle cx="50" cy="80" r="6" fill="#72d7f7"/></g>',
  clean:'<g transform="rotate(25 50 50)"><rect x="41" y="4" width="18" height="48" rx="9" fill="#f4bd49"/><path d="M29 48h42l15 41H15Z" fill="#ffdb82"/><path d="M31 40h38v16H31Z" fill="#4d97ba"/><path d="M32 89l5-18m12 17V70m17 19-5-14" stroke="#d88925" stroke-width="4"/></g>',
  bottle:'<path d="M40 18v11Q24 39 28 54v34q22 12 44 0V54q4-15-12-25V18Z" fill="#a7e9f8" stroke="#2f93ae" stroke-width="3"/><path d="M38 7h24v14H38zM28 51h44v20H28z" fill="#ef5360"/>',
  longan:'<path stroke="#8c6027" stroke-width="4" d="M20 4l40 58M36 28l-13 22M40 36l28-9"/><path d="M24 12Q72-6 77 15Q59 32 24 12" fill="#5da037"/>'+[[23,56],[45,46],[70,47],[40,73],[66,75]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#dfad69" stroke="#ab7d43" stroke-width="2"/>`).join(""),
  turnip:'<path d="M47 58Q9 9 6 20Q18 42 47 58M45 54Q24-6 48 5Q67 8 45 54M50 58Q59 8 87 18Q88 38 50 58" fill="#489737"/><ellipse cx="50" cy="67" rx="36" ry="27" fill="#a1d658"/><path d="M28 65l-9-8m40 3 9-6M37 80l-7-4" stroke="#70b144" stroke-width="4"/>',
  jack:'<ellipse cx="49" cy="55" rx="37" ry="43" fill="#9cb529"/><path d="M46 19l8-15" stroke="#675321" stroke-width="8"/>'+Array.from({length:6},(_,i)=>`<path d="M24 ${30+10*i}l6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4" stroke="#d9dd57" stroke-width="3" fill="none"/>`).join(""),
  cabbage:'<circle cx="50" cy="53" r="38" fill="#ade17d"/><path d="M46 94Q-2 90 7 30Q49 38 54 83Q60 37 94 32Q95 92 46 94" fill="#5db648"/><path d="M24 55l24 31 30-32M48 52L32 33m16 19 16-22" stroke="#cff7ad" stroke-width="4" fill="none"/>',
  aubergine:'<path d="M72 14Q91 24 79 49C71 92-1 108 9 70Q13 57 31 54Q50 49 55 31Z" fill="#8252b3"/><path d="M49 34l17-20 10-12 9 3-8 12 14 21-15-6-4 10-8-13Z" fill="#5c9d35"/><path d="M22 71Q43 69 51 57" stroke="#bc97ed" stroke-width="6" fill="none"/>',
  cup:'<path d="M23 28h57l-6 64H29Z" fill="#48b585"/><ellipse cx="51" cy="28" rx="28" ry="7" fill="#147d57"/><path d="M45 28L36 5" stroke="#f45d93" stroke-width="6"/><path d="M37 10l11-4" stroke="#49b5eb" stroke-width="9"/>',
  paste:'<path d="M4 62h87v9H4z" fill="#3baddf"/><path d="M59 46h31v17H59z" fill="#89dbdb"/><path d="M60 45Q72 35 88 44" stroke="#25a492" stroke-width="5"/><path d="M19 5l43 24-7 12L9 25Z" fill="#c4dcf7" stroke="#4e6fa8" stroke-width="3"/>',
  rinse:'<path d="M17 23h66L74 91H26Z" fill="#d0f0ff" stroke="#5cacca" stroke-width="4"/><path d="M25 48Q43 40 57 47T76 46L70 86H31Z" fill="#47c4f8"/>',
  wash:'<path d="M8 12h44q22 0 22 22v5H58v-8H8Z" fill="#91a2ab"/><path d="M64 44v19m8-17v18" stroke="#46c0f0" stroke-width="4"/><path d="M8 79h83" stroke="#fa6574" stroke-width="9"/><path d="M52 61h31v15H52Z" fill="#8db8ec"/>',
  pot:'<path d="M14 25h72L72 92H28Z" fill="#ce653d"/><rect x="7" y="16" width="86" height="21" rx="3" fill="#ff995e"/><ellipse cx="50" cy="20" rx="35" ry="8" fill="#774526"/>',
  water:'<path d="M28 28Q-7 15 14 64L38 69M41 49l45-25 4 5-41 39" fill="none" stroke="#17a39a" stroke-width="10"/><path d="M21 26h45v59H21Z" fill="#49bcb3"/><path d="M85 28l9 15" stroke="#188d87" stroke-width="10"/><path d="M81 49l-3 10m10-13-2 15m8-13v12" stroke="#46beef" stroke-width="3"/>',
};
export function art(name,alt=""){
  if(paths[name])return `<svg viewBox="0 0 100 100" class="drawing" aria-hidden="true" stroke-linejoin="round">${paths[name]}</svg>`;
  return `<img draggable="false" src="/desktop/grade3/art/${name}.svg" alt="${alt}">`;
}
export const waste = ["Rác hữu cơ","Giấy loại","Rác khác"];
export const binIcon=i=>`<span class="waste-bin waste-${i}"><strong>${waste[i]}</strong>${art(["leaf","paper","bottle"][i])}</span>`;
export function house(i){
  return `<svg viewBox="0 0 140 100" class="house-picture" stroke="#242530" fill="white" stroke-width="2" aria-hidden="true">
    <path d="M15 40H125V95H15ZM4 40L70 4L136 40Z"/>
    ${i>=1?'<path d="M55 95V59H85V95"/>':""}
    ${i>=2?'<path d="M55 59L76 64V98L55 95Z"/><circle cx="71" cy="80" r="1"/>':""}
    ${i>=3?'<path d="M24 61H44V80H24ZM96 61H116V80H96ZM34 61V80M106 61V80"/>':""}
  </svg>`;
}
export function picture(key){
  if(key==="motto")return '<div class="motto">Muốn biết thì hỏi,<br>Muốn giỏi thì học.</div>';
  if(key==="trash")return '<div class="trash">'+waste.map((_,i)=>binIcon(i)).join("")+'</div>';
  if(key==="scarf")return `<div class="scarf"><svg viewBox="0 0 240 72" aria-hidden="true"><path d="M4 8H80L42 61ZM92 17l31 20-16 29 12-3 10-20 15 20 9-5-18-22 26-20-9-6-23 19-29-20Z" fill="#ee283b"/><path d="M211 34C142-10 271-10 211 34l-14 32m14-32 17 32" stroke="#f32a33" stroke-width="9" fill="none"/></svg>Hướng dẫn thắt khăn quàng đỏ</div>`;
  if(key==="forecast")return `<div class="forecast">${["Hai","Ba","Tư","Năm","Sáu"].map((day,i)=>`<span>Thứ ${day}${i===1?'<b>☀</b>':art("rain")}${["22° – 26°","26° – 30°","24° – 28°","23° – 27°","22° – 26°"][i]}<small>${i===1?"Trời nắng":"Mưa dông"}</small></span>`).join("")}</div>`;
  return art(key);
}
