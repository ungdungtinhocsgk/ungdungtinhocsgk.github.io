export function media({root,signal,task,notify,finish,img}){
  const tet=task.mode==="tet";
  root.innerHTML=`<div class="cinema"><div class="media-files">
    <button class="movie">${img("picture")}${task.label}.mp4</button>
    <button class="openwith">Open with ▸</button>
    <button class="player" hidden>Windows Media Player</button></div>
    <div class="theatre"><div class="poster">${img("slides")}<h2>${task.label}</h2><p>Nháy phải vào tệp hoặc chọn Open with.</p></div>
    <video hidden playsinline preload="metadata" aria-label="${task.label}" ></video>
    <div class="screen-tools" hidden>
      <input type="range" aria-label="Vị trí phát" value="0" min="0" max="30" step=".1">
      <div><button data-act="loop" aria-pressed="false" title="Tự động lặp lại">↻</button>
      <button data-act="stop" title="Dừng">■</button><button data-act="back" title="Lùi 5 giây">◀◀</button>
      <button data-act="play" title="Phát">▶</button><button data-act="forward" title="Tiến 5 giây">▶▶</button>
      <button data-act="mute" title="Bật, tắt âm thanh">🔊</button><input type="range" min="0" max="1" step=".05" aria-label="Âm lượng" value=".5"><output>0:00</output></div>
    </div></div></div>`;
  const $=s=>root.querySelector(s),video=$("video"),tools=$(".screen-tools"),range=$("input"),play=$("[data-act=play]");
  // Loading the short clip as a blob also allows seeking on servers without byte ranges.
  let source;
  const ready=fetch("/desktop/grade4/"+task.mode+".mp4",{signal}).then(response=>{
    if(!response.ok)throw Error();
    return response.blob();
  }).then(blob=>{
    if(signal.aborted)return;
    source=URL.createObjectURL(blob);
    video.src=source;
  }).catch(()=>notify("Không tải được phim. Em hãy mở lại bài.","no"));
  video.volume=.5;
  const menu=()=>{$(".player").hidden=false};
  $(".movie").oncontextmenu=e=>{e.preventDefault();menu()};
  $(".movie").onclick=$(".openwith").onclick=menu;
  function run(){video.play().catch(()=>{if(signal.aborted)return;video.controls=true;notify("Nhấn Phát trong khung phim để xem.")})}
  $(".player").onclick=$(".movie").ondblclick=()=>{
    $(".poster").hidden=$(".player").hidden=true;
    tools.hidden=video.hidden=false;ready.then(()=>{if(source&&!signal.aborted)run()});
  };
  function toggle(){if(video.paused)run();else video.pause()}
  video.onclick=toggle;
  video.onplay=()=>{play.textContent="Ⅱ";play.title="Tạm dừng"};
  video.onpause=()=>{play.textContent="▶";play.title="Phát"};
  video.ontimeupdate=()=>{
    range.value=video.currentTime;
    $("output").textContent="0:"+String(Math.floor(video.currentTime)).padStart(2,"0");
    if(video.currentTime>=29.7)finish(tet?"Em hãy kể tên một món ăn ngày Tết ở mỗi miền.":"Em hãy kể lại cách Mai An Tiêm tìm được giống dưa.");
  };
  range.oninput=()=>video.currentTime=+range.value;
  $("[aria-label='Âm lượng']").oninput=e=>{video.volume=+e.target.value;video.muted=false};
  video.onvolumechange=()=>$("[data-act=mute]").textContent=video.muted||!video.volume?"🔇":"🔊";
  tools.onclick=e=>{
    switch(e.target.dataset.act){
      case "stop": video.pause();video.currentTime=0;break;
      case "play": toggle();break;
      case "loop": video.loop=!video.loop;e.target.setAttribute("aria-pressed",video.loop);break;
      case "back": video.currentTime=Math.max(0,video.currentTime-5);break;
      case "forward": video.currentTime=Math.min(video.duration,video.currentTime+5);break;
      case "mute": video.muted=!video.muted;break;
    }
  };
  signal.addEventListener("abort",()=>{video.pause();video.removeAttribute("src");video.load();if(source)URL.revokeObjectURL(source)});
}
