const AU=149597870700,LY=9.46073047258e15;
const steps=[
[1e-10,'原子','原子尺度','氢原子','蓝色光点描绘基态电子的概率分布。中心的质子已放大，方便观察。','原子核'],
[1e-9,'分子','分子尺度','水分子','一个氧原子与两个氢原子组成水分子。红色代表氧，白色代表氢。','氢原子'],
[1e-8,'蛋白质','分子尺度','蛋白质折叠','彩带沿着多肽链的走向卷曲。螺旋与连接它们的环区共同构成空间结构。','螺旋结构'],
[1e-7,'病毒','纳米世界','病毒的剖面','从刺突之间望进去，外层包膜的一部分已移开，露出内部的遗传物质。','遗传物质'],
[1e-6,'细菌','微观世界','杆状细菌','细长的鞭毛从菌体末端伸出。透过表层，可以看到卷曲的遗传物质。','菌体表面'],
[1e-5,'细胞','微观世界','细胞内部','透过半透明的细胞膜，观察紫色的细胞核和散布在周围的橙色线粒体。','细胞核'],
[1e-4,'水样','微观世界','一滴水的世界','视角从镜片移向载玻片。水样中漂浮着形态各异的微小生物。','水中微生物'],
[1e-3,'镜片','精密光学','镜片边缘','玻璃边缘与金属镜座在这里相接。沿着剖面，观察压圈如何固定镜片。','镜片与压圈'],
[1e-2,'物镜','精密光学','物镜内部','镜筒沿光轴剖开，露出多组曲面透镜和金属隔圈。青色细线表示光路。','透镜组'],
[1e-1,'转换器','精密光学','物镜转换器','沿着带绿色标识的 20× 物镜继续靠近，观察镜筒内的光学结构。','20× 物镜'],
[1,'书桌','日常世界','桌面显微镜','从窗边的书桌出发，沿物镜深入微观世界，或拉远视角，飞到银河系之外。','20× 物镜'],
[10,'房间','日常世界','窗边的次卧','显微镜留在书桌上。继续向上，整个房间逐渐缩成城市里的一点光。','窗边书桌'],
[1000,'城市','地表视野','城市的灯火','屋顶和路口逐渐连成网格。沿着街道的灯光，向更高处飞去。','街区'],
[2e5,'近地','行星尺度','地球上空','海岸、云带与海洋在脚下铺开。继续拉远，弧形的地平线渐渐合拢。','大气边缘'],
[1.2742e7,'地球','行星尺度','蓝色星球','地球的平均直径约为 12,742 千米。薄薄的蓝色辉光勾勒出大气层。','地球'],
[3.844e8,'地月','行星尺度','地月之间','月球到地球的平均距离约为 38.44 万千米。图中放大了两颗天体。','月球'],
[AU,'日地','恒星尺度','内太阳系','地球与太阳的平均距离约为一个天文单位。四颗岩石行星环绕太阳运行。','地球'],
[60*AU,'太阳系','恒星尺度','太阳系','越过小行星带，寻找木星的条纹和土星的光环。轨道间距已压缩。','土星'],
[10*LY,'近邻恒星','星际空间','太阳的邻居','离开太阳系，太阳也成了一颗星。这里示意了近邻恒星，位置和亮度经过调整。','太阳'],
[100000*LY,'银河系','星系尺度','银河系','旋臂环绕着明亮的银心。银河系的恒星盘横跨约十万光年，太阳位于其中。','太阳系'],
[1e7*LY,'本星系群','星系群尺度','本星系群','银河系、仙女座星系和三角座星系同属本星系群。仙女座星系距离我们约 250 万光年。','银河系'],
[5.4e7*LY,'星系团','星系团尺度','室女座星系团','本星系群之外，数千个星系聚集在室女座。中心附近的巨型椭圆星系 M87 距我们约 5400 万光年。','M87'],
[5.2e8*LY,'超星系团','超星系团尺度','拉尼亚凯亚','银河系所在的超星系团横跨约 5.2 亿光年。流线示意星系相对于宇宙膨胀的运动趋势。','巨引源方向'],
[5e9*LY,'宇宙网','大尺度结构','宇宙网','星系团聚在长丝交汇处，长丝之间是广阔的空洞。继续拉远，看看我们能观测到多远。','长丝交汇处'],
[9.3e10*LY,'宇宙','观测视界','可观测宇宙','球面标出以我们为中心的可观测范围，直径约 930 亿光年。整个宇宙有多大，仍是未知数。','银河系']
];
const galaxyIndex=19;
const logs=steps.map(s=>Math.log10(s[0])),end=steps.length-1;
const icons={
home:'<path d="M3 10.5 12 3l9 7.5M5.5 9.2V21H10v-6h4v6h4.5V9.2"/>',
sound:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM16 9l6 6m0-6-6 6"/>',
soundOn:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM15 8a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.4 2.6c-1.2.7-1.4 1-1.4 2.3M12 17h.01"/>',
full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
quiet:'<path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.1"/>',
quietExit:'<path d="M4 8q-1.5 1.5-2 4c3 5 8 9 14 6M9 5.5q8-2 13 6.5l-3 4M3 3l18 18"/>',
closer:'<path d="M4.5 12h15M12 4.5v15"/>',farther:'<path d="M4.5 12h15"/>',choice:'<path d="m6 9 6 6 6-6"/>',closeGuide:'<path d="M6 6l12 12M18 6 6 18"/>',
play:'<path d="M6 4 20 12 6 20Z" stroke-width="2.5"/>',pause:'<path d="M6 5h3v14H6zm9 0h3v14h-3z"/>',
wheelHint:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
dragHint:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7q0 7-6 7h-2c-2 0-4-1-6-4l-3-5q0-3 3-1l2 2"/>',
jumpHint:'<path d="M3 6v12m4-9v6m5-10v14m5-10v6m4-9v12"/>',
atom:'<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"/>',
planet:'<circle cx="12" cy="12" r="7"/><ellipse cx="12" cy="12" rx="12" ry="3.5" transform="rotate(-30 12 12)"/>',
loop:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8m0-6v6h-6"/>'};
const svg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>';
for(let id of 'home sound help full quiet quietExit closer farther choice closeGuide wheelHint dragHint jumpHint'.split(' ')){let el=$(id);el.innerHTML=svg(id)+el.textContent;if(el.title)el.setAttribute('aria-label',el.title)}
let here=-1,auto=false,mode=-1,sign=-1,hold=0,stopAt=0,jumping=false,going=false,from=10,elapsed=0,travel=0,finalLeg=false,paused=false,pilotFrom=10;
let cache={},glitch=false;
function indexKey(i){if(i===24)return 23;if(i>=7&&i<=11)return 10;if(i===13||i===14||i===15)return 14;if(i===16||i===17)return 17;return i}
function get(i){let key=indexKey(i);if(cache[key])return cache[key];seed=5427+key*8135;let m=(key<7?localSpace(key):({10:buildScope,12:metropolis,14:globe,17:solar,18:neighborhood,19:milkyWay,20:localGroup,21:virgo,22:laniakea,23:largeScale})[key]());cache[key]=m;return m}
function atLog(t){let j=Math.min(end-1,Math.floor(t));return lerp(logs[j],logs[j+1],t-j)}
function fmt(x){let m=10**x,v=1,unit='m';if(m<.999999e-6){v=1e-9;unit='nm'}else if(m<.999999e-3){v=1e-6;unit='μm'}else if(m<.00999999){v=1e-3;unit='mm'}else if(m<.999999){v=.01;unit='cm'}else if(m<999.999){}else if(m<9.99999e6){v=1e3;unit='km'}else if(m<AU*.999999){v=1e7;unit='万 km'}else if(m<LY*.999999){v=AU;unit='AU';if(m>=1e4*AU){v*=1e4;unit='万 AU'}}else if(m<LY*9999.99){v=LY;unit='光年'}else if(m<LY*9.99999e7){v=LY*1e4;unit='万光年'}else{v=LY*1e8;unit='亿光年'}
let q=m/v;return [String(Number(q.toFixed(q>=100?0:q>=10?1:q>=1?2:3))),unit]}
let marks=[],lastWidth=0;
function drawTicks(){
let bar=$('ruler'),w=bar.clientWidth,h=bar.clientHeight;bar.width=Math.round(w*2);bar.height=h*2;let ctx=bar.getContext('2d');ctx.scale(2,2);
for(let i=0;i<=end*5;i++){let x=i/(end*5)*w,l=i%5===0?h*.78:i%5===2?h*.36:h*.22;ctx.fillStyle=i%5?'#ccdae366':'#d1e6f2b8';ctx.fillRect(x-.5,h-l,1,l)}
let ids=w>1540?[0,1,3,4,5,7,8,10,11,12,14,15,17,19,20,21,22,23,24]:w>1090?[0,1,3,4,5,7,8,10,11,12,14,17,19,21,23,24]:w>825?[0,3,5,8,10,12,14,17,19,21,24]:w>594?[0,3,5,8,10,12,14,17,19,21,24]:w>410?[0,3,6,10,14,17,20,24]:w>305?[0,3,6,10,14,19,24]:[0,5,10,14,19,24];
$('landmarks').replaceChildren();marks=ids.map(i=>{let btn=document.createElement('button');btn.style.left=i/end*100+'%';btn.textContent=steps[i][1];btn.title=steps[i][3]+' · '+fmt(logs[i]).join(' ');btn.onclick=()=>fly(i);$('landmarks').append(btn);return [btn,i]});here=-1;
}
function annotate(m,j,visible){
let anchor=$('hot'),l=$('pinline');let show=visible&&!compact&&!document.body.classList.contains('quiet')&&W>=880&&H>=570;
l.style.visibility=anchor.style.visibility=show?'visible':'hidden';if(!show)return;
let v=m.focus.getWorldPosition(vec()).project(m.c),x=(v.x*.5+.5)*W,y=(.5-v.y*.5)*H;
if(!Number.isFinite(x+y)||x<W*.31||x>W*.81||y<H*.118||y>H*.768){anchor.style.visibility=l.style.visibility='hidden';return}
let X=Math.max(x+44,Math.min(.779*W,W*.917-anchor.offsetWidth)),Y=clamp(y+(y>H*.5?-.135:.127)*H,H*.18,H*.71);
if(j===10)Y=H*.319;if(Math.abs(Y-H*.46)<65&&X+anchor.offsetWidth>W*.89)Y=H*.31;
let e=X-22;anchor.style.left=X+'px';anchor.style.top=Y+'px';
$('linkpath').setAttribute('d','M'+x+','+y+' L'+e+','+Y+' H'+X);
for(let id of ['halo','pin']){$(id).setAttribute('cx',x);$(id).setAttribute('cy',y)}
}
function hud(m){
let j=Math.round(at),log=atLog(at),s=steps[j],step=Math.abs(at-j),[val,unit]=fmt(log),u=val+' '+unit;
if(j!==here){here=j;
$('story').classList.toggle('outer',j>=19);
$('deepAction').hidden=j!==10&&j!==end;
if(j!==end){altObserver=false;observerSlide=0}
$('deepAction').lastElementChild.textContent=j===10?'银河系之外':altObserver?'回到原观测点':'换个观测点';
$('band').textContent=s[2];$('subject').textContent=s[3];$('caption').textContent=s[4];
$('hot').innerHTML=(j===end&&altObserver?'原观测点':s[5])+svg(hotNext(j)>j?'farther':'closer');$('hot').title='前往'+steps[hotNext(j)][3];if(j===end&&altObserver)$('caption').textContent='蓝点标记原来的位置。观察者移动时，视界随之平移，两处能看到的区域只有一部分重合。';for(let [b,k] of marks)b.classList.toggle('active',k===j)}
$('number').textContent=val;$('unit').textContent=unit;$('number').style.fontSize=val.length>4?(compact?'min(8.25vw,36px)':'clamp(47px,5vw,81px)'):'';
let p=+log.toFixed(2);$('power').innerHTML='<span style="opacity:.48;margin-right:6px">/</span>10<sup>'+String(p).replace('-','−')+'</sup> m';$('power').style.display=compact||val.length+unit.length>6||W<1120&&val.length>2?'none':'';
$('cursor').style.left=at/end*100+'%';$('cursor').firstElementChild.textContent=u;$('cursor').firstElementChild.style.marginLeft=compact?(at<1?'9px':at>end-.84?'-10px':'0'):'0';
$('track').setAttribute('aria-valuenow',at.toFixed(2));$('track').setAttribute('aria-valuetext',s[3]+' '+u);
$('closer').disabled=goal<=.0001;$('farther').disabled=goal>=end-.0001;
annotate(m,j,step<.23&&!jumping&&!(j===13||j===14||j===12||j>=20&&j<end)&&Math.abs(angle)<1.53)
}
function hotNext(i){return i===0?1:i===end||i===20?galaxyIndex:i===19?17:i===10?8:i>10?i+1:i-1}
function render(){
let i=Math.floor(at),j=Math.min(end,i+1),q=at-i,k=indexKey(i)===indexKey(j)?0:smooth(.22,.78,q),visible;
if(k<1){let m=get(i);m.draw(i,q);display(m,A);visible=m}
if(k>0){let m=get(j);m.draw(j,q-1);display(m,k===1?A:B);if(k>.5)visible=m}
present(k===1?0:k);hud(visible)
}
function menu(open=false){$('routes').hidden=!open;$('choice').setAttribute('aria-expanded',open)}
function playText(){$('play').innerHTML=svg(auto?'pause':'play')+(auto?'暂停探索':paused?'继续探索':'自动探索')}
function halt(pause=false){if(jumping&&Math.abs(at-goal)<.015)at=goal;auto=false;paused=pause;goal=at;jumping=false;playText();menu()}
function fly(n,reset=true){let start=at;halt();goal=clamp(n,0,end);jumping=true;elapsed=0;travel=clamp(.64+Math.abs(goal-start)*.225,.45,4.8);from=start;if(reset)angle=tilt=0;queueFrame()}
function instant(n){halt();at=goal=clamp(n,0,end);queueFrame()}
function moveBy(q){let k=jumping||auto?at:goal;halt();goal=clamp(k+q,0,end);queueFrame()}
function nearest(k){return Math.abs(k-Math.round(k))<.02?Math.round(k):k}
function next(d){let k=nearest(auto?at:goal);fly(d<0?Math.ceil(k-.0001)-1:Math.floor(k+.0001)+1)}
function start(route=mode,restart=false){
if(auto&&!restart){halt(true);return}
if(restart||!paused){at=nearest(at);mode=route;sign=route===1?1:-1;finalLeg=route===0;if(at<.0001&&sign<0){sign=1;finalLeg=false}if(at>end-.0001&&sign>0)sign=-1;stopAt=sign>0?Math.floor(at+.0001)+1:Math.ceil(at-.0001)-1;hold=.075}
paused=false;auto=true;jumping=false;angle=tilt=0;goal=at;menu();playText();queueFrame()
}
function advance(delta){
dt=Math.min(delta,.24);time+=dt;
if(auto){if(hold>0)hold-=dt;if(hold<=0){
let d=Math.abs(stopAt-at),v=.52*(.43+.57*smooth(0,.29,d));let inc=Math.min(d,v*dt);
at=goal=clamp(at+sign*inc,0,end);
if(Math.abs(stopAt-at)<.00001){at=goal=stopAt;hold=at>=19?2.08:1.22;if(stopAt===0&&finalLeg){sign=1;finalLeg=false;hold=2.35}else if(stopAt===end||stopAt===0){halt();return}stopAt+=sign}
}}
else if(jumping){elapsed+=dt;let f=clamp(elapsed/travel);at=lerp(from,goal,ease(f));if(f>=1||Math.abs(at-goal)<.0009){at=goal;jumping=false}}
else if(at!==goal){at=lerp(at,goal,1-Math.exp(-dt*12));if(Math.abs(at-goal)<.00038)at=goal}
}
let contacts=new Map(),lastSpan=0;
function distance(){let [x,y]=contacts.values();return Math.hypot(x.x-y.x,x.y-y.y)}
sky.onpointerdown=e=>{if(e.button>0)return;sky.setPointerCapture(e.pointerId);contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});halt();if(contacts.size===2)lastSpan=distance()};
sky.onpointermove=e=>{let prev=contacts.get(e.pointerId);if(!prev)return;let x=e.clientX,y=e.clientY;contacts.set(e.pointerId,{x,y});
if(contacts.size===2){let d=distance();if(lastSpan>1&&d>1)moveBy(-Math.log(d/lastSpan)*1.64);lastSpan=d}
else if(contacts.size===1){let s=at>6.55&&at<11.5;angle=clamp(angle-(x-prev.x)*.006,s?-.52:-6.3,s?.52:6.3);tilt=clamp(tilt+(y-prev.y)*.004,s?-.17:-1.35,s?.64:1.35)}queueFrame()};
sky.onlostpointercapture=sky.onpointercancel=sky.onpointerup=e=>contacts.delete(e.pointerId);
sky.ondblclick=()=>{angle=tilt=0;queueFrame()};
window.addEventListener('wheel',e=>{if($('guide').open)return;e.preventDefault();let dp=e.deltaY*(e.deltaMode===1?31:e.deltaMode===2?500:1);if(dp)moveBy(clamp(dp*.00193,-.6,.6))},{passive:false});
$('track').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);scrub(e)};
function scrub(e){let b=$('track').getBoundingClientRect(),x=clamp((e.clientX-b.left)/b.width)*end;angle=tilt=0;instant(x)}
$('track').onpointermove=e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))scrub(e)};
$('track').onpointerup=e=>{scrub(e);if(Math.abs(at-Math.round(at))<.26)goal=Math.round(at)};
$('closer').onclick=()=>next(-1);$('farther').onclick=()=>next(1);$('home').onclick=()=>{mode=-1;fly(10)};
$('deepAction').onclick=()=>{
 if(here===10){instant(galaxyIndex);angle=tilt=0;start(1,true);hold=1.86}
 else if(here===end){instant(end);altObserver=!altObserver;here=-1;queueFrame()}
};
$('hot').onclick=()=>fly(hotNext(here));$('choice').onclick=()=>menu($('routes').hidden);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#playbox,#routes'))menu()});
for(let b of $('routes').children){let k=Number(b.dataset.route);b.innerHTML=svg(k===-1?'atom':k===1?'planet':'loop')+b.innerHTML;b.onclick=()=>start(k,true)}
$('play').onclick=()=>start();playText();
$('help').onclick=()=>{if(auto)halt(true);$('guide').showModal()};$('closeGuide').onclick=()=>$('guide').close();
$('guide').onclick=e=>{if(e.target===$('guide')){let b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}};
$('quiet').onclick=$('quietExit').onclick=()=>{document.body.classList.toggle('quiet');queueFrame()};
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('quiet').click()}};
document.onkeydown=e=>{if($('guide').open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Space'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return;
let k=e.key.toLowerCase(),act=({'arrowleft':()=>next(-1),'arrowright':()=>next(1),'arrowup':()=>next(-1),'arrowdown':()=>next(1),'+':()=>next(-1),'=':()=>next(-1),'-':()=>next(1),' ':()=>start(),home:()=>$('home').click(),end:()=>fly(end),h:()=>$('quiet').click(),f:()=>$('full').click(),'?':()=>$('help').click(),escape:()=>{halt();document.body.classList.remove('quiet');queueFrame()}})[k];if(act){e.preventDefault();act()}};
let audio=null,master=null,tones=[],on=false;
$('sound').onclick=async()=>{try{if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();master=audio.createGain();master.gain.value=0;master.connect(audio.destination);for(let [i,f] of [110,164.8138,220,277.18,329.6276,493.88].entries()){
let node=audio.createOscillator(),g=audio.createGain(),lfo=audio.createOscillator(),amount=audio.createGain();node.frequency.value=f;g.gain.value=.085/(1+i*.52);amount.gain.value=g.gain.value*.79;lfo.frequency.value=.031+i*.013;lfo.connect(amount).connect(g.gain);node.connect(g).connect(master);lfo.start();node.start();tones.push(node)}}
await audio.resume();on=!on;master.gain.setTargetAtTime(on?.44:0,audio.currentTime,.21);$('sound').innerHTML=svg(on?'soundOn':'sound');$('sound').classList.toggle('on',on);$('sound').title=on?'关闭环境音':'开启环境音';$('sound').setAttribute('aria-label',$('sound').title);$('sound').setAttribute('aria-pressed',on);if(!on)setTimeout(()=>{if(!on)audio.suspend()},1300)}catch{$('sound').hidden=true}};
let last=0,raf=0,lastIdle=0,dirty=true;
function queueFrame(){dirty=true;if(!raf)raf=requestAnimationFrame(tick)}
function tick(now){raf=0;if(document.hidden)return;
let moving=auto||jumping||at!==goal,rest=at>=7&&at<=12;
if(!dirty&&!moving&&now-lastIdle<(rest?110:33)){raf=requestAnimationFrame(tick);return}
let delta=last?Math.max(0,(now-last)/1000):0;last=lastIdle=now;advance(delta);dirty=false;render();
if(on&&audio)tones.forEach((m,i)=>m.detune.setTargetAtTime((10-at)*(i%2?6:3),audio.currentTime,.63));
if(!rest||auto||jumping||at!==goal)raf=requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden)queueFrame()});
window.addEventListener('resize',()=>{resize();queueFrame()});
sky.addEventListener('webglcontextlost',e=>{e.preventDefault();$('loading').hidden=false;$('loading').style.opacity=1;$('loading').lastElementChild.textContent='图形设备已暂停，正在等待恢复'});sky.addEventListener('webglcontextrestored',()=>location.reload());
resize();requestAnimationFrame(()=>{render();$('loading').style.opacity=0;setTimeout(()=>$('loading').hidden=true,420);queueFrame()})
