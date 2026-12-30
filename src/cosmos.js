const earthMap=new T.TextureLoader().load('data:image/jpeg;base64,@PLANET@');earthMap.anisotropy=4;
function stars(p,count=3500,rad=48,sz=.21){let x=[],colors=[];for(let i=0;i<count;i++){let v=direction().multiplyScalar(rad*rnd(.65,1.2));x.push(...v.toArray());colors.push(...new T.Color([0xffcea1,0xdce9ff,0x96b3fc,0xf2e9de][i%4]).multiplyScalar(rnd(.12,1.4)).toArray())}let dots=particles(p,x,colors,sz,.87);dots.material.size=sz*(rad>20?2.15:1.25);return dots}
function orbitLine(p,r,color,opacity=.39,cen=vec()){let path=[];for(let j=0;j<200;j++){let t=D*j/200;path.push(vec(r*cos(t),0,r*sin(t)).add(cen))}return put(new T.LineLoop(new T.BufferGeometry().setFromPoints(path),new T.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false})),p)}
function metropolis(){
let a=world(0x0a1c32),{s,o}=a;s.fog=new T.FogExp2(0x112640,.030);s.add(new T.HemisphereLight(0x9cc9ff,0x273d5c,.38));light(s,0xffc389,.8,-3,2,-1);
box(o,0x132235,0,-.06,0,65,.1,65);
let lit=batch(o,boxG,basic(0xffffff)),roofs=batch(o,boxG,std(0x75849a,.3,.64));
let tower=texture(256,512,(g,w,h)=>{g.fillStyle='#141f32';g.fillRect(0,0,w,h);for(let i=0;i<10;i++)for(let j=0;j<24;j++){g.fillStyle=rand()>.63?['#faa651','#296381','#ffe4a9','#a9dfff'][Math.floor(rand()*4)]:'#243647';g.fillRect(5+i*25,4+j*21,17,12)}});
let buildings=batch(o,boxG,std(0xc6d7ee,.25,.45,{map:tower,emissiveMap:tower,emissive:0xffe8c4,emissiveIntensity:.86}));
for(let x=-13;x<=13;x++)for(let z=-13;z<=13;z++){
let X=2.04*x,Z=2.04*z;if(Math.abs(X+Z*.35-8)<1.36)continue;
roofs.add(X,.017,Z,1.79,.04,1.79,null,0x2a3845);
for(let dx of [-.42,.42])for(let dz of [-.42,.42]){let h=rnd(.3,1.16)+3.25*rand()**5;if(x===0&&z===0)h=dx+dz>0?2.64:.67;
if(Math.abs(X)<3&&Z>0&&Z<6)h*=.4;
let w=rnd(.43,.77),d=rnd(.43,.72);buildings.add(X+dx,h*.5,Z+dz,w,h,d);
roofs.add(X+dx,h+.025,Z+dz,w+.017,.05,d+.017,null,0x6a7385);
roofs.add(X+dx,h+.11,Z+dz,w*.49,.14,d*.39,null,0x647487);
if(h>2)lit.add(X+dx,h+.194,Z+dz,.041,.028,.041,null,0xff594a)}
for(let k=0;k<10;k++){let l=-1+k*.21;lit.add(X+.945,.046,Z+l,.029,.018,.119,null,rand()>.35?0xffc26b:0xf77248);lit.add(X+l,.046,Z+.93,.116,.016,.028,null,rand()>.3?0xffc886:0xb4dfea)}
}
buildings.end();lit.end();roofs.end();
let river=box(o,std(0x0b4163,.7,.2),8,0,0,2.25,.008,70);river.rotation.y=-.34;
a.focus=group(o,.42,2.69,.42);glow(o,0xffb555,.42,2.69,.42,1.36,.95);a.draw=(i,q)=>{pose(a,vec(.42,.72,.42),15*Math.exp(q*2.16),.3,.60+.72*q,.018,130)};return a}
function noiseMap(n=256){let v=Float32Array.from({length:n*n},()=>rand());return (x,y)=>{let a=Math.floor(x),b=Math.floor(y),u=ease(x-a),w=ease(y-b),i=a&(n-1),j=b&(n-1),k=(i+1)%n,l=(j+1)%n;return lerp(lerp(v[j*n+i],v[j*n+k],u),lerp(v[l*n+i],v[l*n+k],u),w)}}
function globe(){
let a=world(0x010613),{s,o}=a,earth=group(o);stars(s,9600,48,.132);stars(s,470,52,.36);
let noise=noiseMap(),cloud=texture(1024,512,(g,w,h)=>{let img=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let u=x/64,v=y/51,c=0;u+=1.29*noise(u*.85,v*.75);v+=.74*noise(u*.76,v*1.5);for(let j=0;j<6;j++){let m=2**j;c+=(noise(u*m,v*m)-.5)*.56**j}let val=255*smooth(-.06,.5,c),idx=4*(y*w+x);img.data[idx]=img.data[idx+1]=img.data[idx+2]=val;img.data[idx+3]=255}g.putImageData(img,0,0)},false);
let shader=new T.ShaderMaterial({uniforms:{tex:{value:earthMap},cloud:{value:cloud},time:{value:0}},vertexShader:`
varying vec3 N,V;varying vec2 U;void main(){N=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);V=-p.xyz;U=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`
varying vec3 N,V;varying vec2 U;uniform sampler2D tex,cloud;uniform float time;
void main(){vec3 n=normalize(N),v=normalize(V),l=normalize(vec3(-.74,.49,.46));float sun=dot(l,n);float d=max(0.,sun),edge=pow(1.-max(0.,dot(n,v)),2.2);vec3 c=texture2D(tex,U).rgb;float cover=texture2D(cloud,vec2(fract(U.x+time*.00043),U.y)).r;
float sea=smoothstep(.03,.24,c.b-c.r);c=mix(c,c*vec3(.36,.75,1.29),sea);c=mix(c,vec3(.97,1.,1.),cover*.91);float shine=pow(max(dot(reflect(-l,n),v),0.),28.)*sea;c=c*(.055+1.12*sqrt(d))+vec3(.13,.39,.78)*(.07+edge)*smoothstep(-.4,.15,sun)+vec3(.39,.52,.57)*shine+vec3(.002,.015,.043);gl_FragColor=vec4(c,1.);}`});
let planet=make(earth,new T.SphereGeometry(1,128,96),shader);planet.rotation.order='YXZ';planet.rotation.y=-3.52;earth.rotation.x=.43;
let air=ball(earth,frost(0x2181ff,3.8,.003,.56),0,0,0,1.018);glow(earth,0x0754c9,0,0,0,3.45,.31);
let moon=group(o),mMap=texture(512,256,(g,w,h)=>{g.fillStyle='#bab8b5';g.fillRect(0,0,w,h);for(let i=0;i<2200;i++){let r=22*rand()**6+.5;g.fillStyle=rand()<.56?'#39323024':'#efefea33';g.beginPath();g.arc(rand()*w,rand()*h,r,0,D);g.fill()}});
ball(moon,std(0xece5de,.05,.94,{map:mMap,bumpMap:mMap,bumpScale:.012}),0,0,0,.274);light(s,0xfffade,1.13,-.74,.5,.46);s.add(new T.AmbientLight(0x96b4e5,.12));let orbit=orbitLine(o,4.45,0xa3b8db,.5);orbit.rotation.z=.23;
a.focus=group(earth,.36,.43,.80);
a.draw=(i,q)=>{let n=i+q-14,b=smooth(.04,1.15,n),t=clamp(-n),x=4.45*cos(.26)*cos(.23),y=4.45*cos(.26)*sin(.23);moon.position.set(x,y,-4.45*sin(.26));moon.visible=orbit.visible=n>.05;orbit.material.opacity=.42*b;planet.rotation.y=-3.52+time*.016;shader.uniforms.time.value=time;air.material.uniforms.rim.value=.44-.22*t;
let d=n<=0?1+4.48*Math.exp(n*1.67):5.48*Math.exp(n*.77);
pose(a,vec(x*.42*b,y*.45*b,-.15*b),d,.115-.03*t,.09+.34*b-.25*t,.002,130);let horizon=smooth(.08,.957,-n);a.c.rotateX(horizon*(Math.asin(1/Math.max(1.005,d))-.126));a.c.updateMatrixWorld();a.focus=n>.52?moon:earth};
return a}
function solar(){
let a=world(0x020612),{s,o}=a;stars(s,9500,44,.15);stars(s,800,47,.28);
s.add(new T.AmbientLight(0xabbddd,.39));put(new T.PointLight(0xffefd9,1.4,0),s);
let sun=group(o),material=new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'varying vec3 pt;void main(){pt=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);}',fragmentShader:'varying vec3 pt;uniform float t;void main(){vec3 p=pt*41.;float a=sin(p.y+cos(p.z*2.+t)*3.)*sin(p.x+sin(p.y*2.)*5.);gl_FragColor=vec4(1.,.75+.15*a,.26+.18*a,1.);}'});
ball(sun,material,0,0,0,.284);glow(sun,0xffc86a,0,0,0,1.19,1.26);glow(sun,0xff6812,0,0,0,2.86,.71);let disk=glow(sun,0xffb032,0,0,0,6.2,.15);
let items=[],names=['水星','金星','地球','火星','木星','土星','天王星','海王星'],radii=[.58,.89,1.26,1.69,2.49,3.39,4.23,5.04],phase=[-1.8,2.18,-.32,3.95,.97,3.37,-.85,2.27];
for(let j=0;j<8;j++){let r=radii[j],col=[0xb0998b,0xf3bd6e,0x58aeff,0xe78358,0xfbc894,0xffddab,0x83e5ee,0x527aff][j],size=[.043,.071,.078,.056,.19,.156,.11,.11][j],orb=orbitLine(o,r,0x89b5dc,.44),p=group(o),m=std(col,.04,.56);
if(j===2){m=std(0xffffff,.09,.37,{map:earthMap})}
if(j===4||j===5){let tex=texture(512,256,(g,w,h)=>{for(let y=0;y<h;y++){g.fillStyle='hsl('+(j===4?27:38)+',52%,'+(71+13*sin(.21*y+sin(.073*y)*4)+8*rand())+'%)';g.fillRect(0,y,w,1)}if(j===4){g.fillStyle='#a95c37';g.beginPath();g.ellipse(152,152,37,12,0,0,D);g.fill()}});m=std(0xffffff,.04,.57,{map:tex})}
ball(p,m,0,0,0,size);if(j===5){for(let h=0;h<5;h++){let x=make(p,new T.RingGeometry(.219+.018*h,.234+.018*h,96),basic(h%2?0xdcd4bc:0xffdeb0,{side:T.DoubleSide,transparent:true,opacity:h%2?.46:.74}));x.rotation.set(1.67,.03,.24);x.rotation.y=.37}}
let title=label(p,names[j],0,-size-.135,0,.82);items.push({p,r,orb,title,size})}
let pp=[],cc=[];for(let j=0;j<2200;j++){let t=rand()*D,r=2.06+nrm()*.089;pp.push(cos(t)*r,nrm()*.024,sin(t)*r);cc.push(.75,.68,.63)}particles(o,pp,cc,.017,.82);
a.draw=(id,q)=>{let f=id+q-16,d=7.6*Math.exp(f*.91)*(compact?1.07+.32*clamp(f):1);pose(a,vec(),d,.16,.61-.103*f,.008,125);material.uniforms.t.value=time*.31;
for(let [j,it] of items.entries()){let t=phase[j]+time*.047/(1+j*.6);it.p.position.set(cos(t)*it.r,0,sin(t)*it.r);it.title.visible=f<.37?j<4:j>3||j===2;it.title.scale.set(.098*d,.0255*d,1);it.title.position.y=-it.size-.022*d}
a.focus=f<.5?items[2].p:items[5].p};
return a}
function neighborhood(){
let a=world(0x030716),{s,o}=a;stars(s,13000,52,.17);stars(o,2300,8,.041);glow(o,0x274b96,0,0,-2.2,13,.24);
for(let [x,y,z,w,c,n] of [[0,0,0,.044,0xffdb98,'太阳'],[1.23,.29,-.31,.025,0xf49266,'比邻星'],[1.4,.89,-.37,.027,0xffde9a,'南门二'],[-1.66,-.48,-.53,.024,0xff9374,'巴纳德星'],[-.91,.99,1.93,.051,0x95cfff,'天狼星']]){ball(o,basic(0xfff8ed),x,y,z,w);glow(o,c,x,y,z,w*18,.71);glow(o,c,x,y,z,w*8,.83);label(o,n,x,y-.196,z,.72)}
a.draw=(id,q)=>{pose(a,vec(),8.38*Math.exp(q*1.25),time*.016,.14)};return a}
function milkyWay(){
let a=world(0x020514),{s,o}=a;stars(s,11000,53,.134);stars(s,560,51,.245);
function spiral(count,size,intensity,fuzzy){
let pos=[],colors=[];for(let j=0;j<count;j++){let r=Math.pow(rand(),1.22)*3.69+.05,arm=Math.floor(rand()*4),t=arm*P/2+1.92*Math.log(r+.36)+nrm()*(.091+.14/r)+(rand()<.23?rnd(0,1.24):0),x=cos(t)*r,z=sin(t)*r*.92;
let y=nrm()*(.045+.116*Math.exp(-r*1.52));pos.push(x+nrm()*.052,y,z+nrm()*.06);
let c=new T.Color([0x1e5bff,0x3546f5,0x5ca0ff,0xe7eaff,0x3766ff,0xf068cd][j%6]);if(r<1.35)c.lerp(new T.Color(0xffc58c),1-smooth(.47,1.35,r));if(j%19===0)c.set(0xff818e);colors.push(...c.multiplyScalar(.34+rand()*.87).toArray())}
return particles(o,pos,colors,size,intensity,true,fuzzy?glowMap:dotMap)}
spiral(61100,.055,.77,false);spiral(21800,.189,.095,true);spiral(6200,.103,.65,false);
let bulge=[],gold=[];for(let i=0;i<5800;i++){bulge.push(.49*nrm(),.17*nrm(),.37*nrm());gold.push(1,.73,.46)}particles(o,bulge,gold,.036,.21);
glow(o,0xff9a48,0,0,0,3.6,.4);glow(o,0xffbd76,0,0,0,1.52,.67);glow(o,0xffe3ac,0,0,0,.69,1.01);glow(o,0x1b47ab,0,0,0,11,.21);
let sun=group(o,1.64,.13,.93);glow(sun,0xffc263,0,0,0,.36,.98);ball(sun,basic(0xffecb1),0,0,0,.029);a.focus=sun;
a.draw=(id,q)=>{o.rotation.y=.007*time;o.rotation.z=.22;pose(a,vec(1.23*Math.max(-q,0),0,.8*Math.max(-q,0)),13.42*(compact?1.32:1)*Math.exp(q*1.58),-.033,.76+.25*q)};
return a}

