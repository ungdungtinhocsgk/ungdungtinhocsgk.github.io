// Each block is [opcode, optional number]. Only the listed instructions can run.
export const groups=["Chuyển động","Hiển thị","Âm thanh","Sự kiện","Điều khiển","Bút vẽ"];
export const blocks={
  move:[0,"di chuyển # bước",10],right:[0,"xoay ↻ # độ",15],left:[0,"xoay ↺ # độ",15],
  random:[0,"đi tới vị trí ngẫu nhiên"],glide:[0,"lướt trong # giây tới vị trí ngẫu nhiên",1],
  follow:[0,"đi tới Bướm"],bounce:[0,"bật lại nếu chạm cạnh"],flip:[0,"đặt kiểu xoay trái – phải"],
  say:[1,"nói “Xin chào các bạn!”"],bark:[2,"phát âm thanh dog1 đến hết"],drop:[2,"phát âm thanh Water drop đến hết"],
  flag:[3,"Khi bấm vào ⚑"],wait:[4,"đợi # giây",1],clear:[5,"Xóa tất cả"],down:[5,"đặt bút"],color:[5,"chọn bút màu 🔵"],up:[5,"nhấc bút"],
  chase:[4,"nhặt sao bằng phím mũi tên"]
};
const dog=["flag","random","bounce","bark"];
const fish=["flag","random","bounce","drop","flip"];
const butterfly=["flag",["glide",1],"bounce","flip"];
const pen=["flag","clear","down","color"];
const greeting=["say","up"];
const path=(lengths,angle)=>[...pen,...lengths.flatMap(n=>[["move",n],["right",angle],["wait",1]]),...greeting];
const square=path([100,100,100,100],90);
const rect=path([150,100,150,100],90);
const steps=[...pen,["right",90],...[0,1,2,3].flatMap((n)=>[["move",60],[(n%2?"right":"left"),90]]),["move",60],"up"];
export const examples={
  Robot:["white",["cat",square]],
  Trochoi:["garden",["cat",["flag","chase"]]],
  "Robot 2":["white",["cat",square]],
  TamGiac:["white",["cat",path([120,120,120],120)]],
  ChuCho:["garden",["dog",dog]],
  ChuCa:["sea",["fish",fish]],
  DuoiBat:["garden",["dog",["flag","follow","bounce","bark","flip"]],["butterfly",butterfly]],
  DanCa:["sea",["fish",fish],["blue",fish],["fish",fish]],
  ChuNhat:["white",["lady",rect]],
  BacThang:["white",["beetle",steps]]
};
export function example(name){
  const [scene,...actors]=examples[name];
  return {scene,cast:actors.map(([type,list])=>({type,script:list.map(b=>typeof b==="string"?[b]:[...b])}))};
}
export const bases={DuoiBat:"ChuCho",DanCa:"ChuCa",ChuNhat:"Robot 2"};
export function meets(mode,{scene,cast},drawings){
  const has=(type,keys)=>cast.some(a=>a.type===type&&keys.every(k=>a.script.some(b=>b[0]===k))&&a.script[0]?.[0]==="flag");
  const swims=a=>["fish","blue"].includes(a.type)&&a.script[0]?.[0]==="flag"&&["bounce","drop"].every(k=>a.script.some(b=>b[0]===k))&&a.script.some(b=>["glide","random"].includes(b[0]));
  switch(mode){
    case "ChuCho":return scene==="garden"&&has("dog",["random","bounce","bark"])&&!cast.some(a=>a.type==="cat");
    case "ChuCa":case "DanCa":return scene==="sea"&&cast.filter(swims).length>=(mode==="DanCa"?2:1)&&!cast.some(a=>a.type==="cat");
    case "DuoiBat":return scene==="garden"&&has("butterfly",["glide","bounce","flip"])&&has("dog",["follow","bounce","bark","flip"]);
    case "Trochoi":return false;
    case "ChuNhat":if(cast.some(a=>a.type==="cat"))return false;
  }
  return drawings.some(({type,lines})=>{
    const required=mode==="BacThang"?"beetle":mode==="ChuNhat"?"lady":"cat";
    if(type!==required||lines.length!==(mode==="TamGiac"?3:mode==="BacThang"?5:4))return false;
    const close=(a,b)=>Math.abs(a-b)<.01;
    const edges=lines.map(([x,y,u,v])=>[u-x,v-y]);
    if(mode==="BacThang")return edges.every(([x,y],i)=>close(x,i%2?60:0)&&close(y,i%2?0:60));
    if(!lines.every(([x,y],i)=>{const prev=lines[(i+lines.length-1)%lines.length];return close(x,prev[2])&&close(y,prev[3])}))return false;
    const len=edges.map(([x,y])=>Math.hypot(x,y));
    if(Math.min(...len)<5)return false;
    if(mode==="TamGiac")return len.every(n=>close(n,len[0]));
    if(!edges.every(([x,y],i)=>close(x*edges[(i+1)%4][0]+y*edges[(i+1)%4][1],0)))return false;
    return mode==="ChuNhat"?!close(len[0],len[1]):len.every(n=>close(n,100));
  });
}
