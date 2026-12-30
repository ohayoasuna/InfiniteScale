const T=THREE,V=T.Vector3,P=Math.PI,D=P*2,sin=Math.sin,cos=Math.cos,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(v,a)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),smooth=(a,b,t)=>ease(clamp((t-a)/(b-a))),$=id=>document.getElementById(id),vec=(...a)=>new V(...a);
let seed=724197;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),nrm=()=>Math.sqrt(-2*Math.log(.000001+rand()))*cos(D*rand()),rnd=(a,b)=>lerp(a,b,rand());
const sky=$('sky'),R=new T.WebGLRenderer({canvas:sky,powerPreference:'high-performance',antialias:false,alpha:false});
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.autoClear=true;
let W=1,H=1,ratio=1,compact=false,angle=0,tilt=0,at=10,goal=10,time=0,dt=0;
function texture(w,h,f,srgb=true){let c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);let m=new T.CanvasTexture(c);if(srgb)m.encoding=T.sRGBEncoding;m.anisotropy=4;return m}
const glowMap=texture(128,128,g=>{let v=g.createRadialGradient(64,64,0,64,64,64);for(let [r,o] of [[0,1],[.1,.83],[.28,.45],[.59,.11],[1,0]])v.addColorStop(r,'rgba(255,255,255,'+o+')');g.fillStyle=v;g.fillRect(0,0,128,128)},false);
const dotMap=texture(64,64,g=>{let v=g.createRadialGradient(32,32,0,32,32,32);for(let [r,o] of [[0,1],[.14,.96],[.3,.45],[.55,.11],[1,0]])v.addColorStop(r,'rgba(255,255,255,'+o+')');g.fillStyle=v;g.fillRect(0,0,64,64)},false);
function put(o,p,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function group(p,...a){return put(new T.Group,p,...a)}
function light(p,c,i,x,y,z){return put(new T.DirectionalLight(c,i),p,x,y,z)}
function basic(c,more={}){return new T.MeshBasicMaterial({color:c,...more})}
function std(c,metalness=0,roughness=.56,more={}){return new T.MeshStandardMaterial({color:c,metalness,roughness,...more})}
function make(p,g,m,...a){return put(new T.Mesh(g,m.isMaterial?m:std(m)),p,...a)}
const sphereG=new T.SphereGeometry(1,48,32),pearlG=new T.SphereGeometry(1,14,10),boxG=new T.BoxGeometry(1,1,1),axis=vec(0,1,0);
function ball(p,m,x,y,z,r,h=r,d=r,geo=sphereG){let a=make(p,geo,m,x,y,z);a.scale.set(r,h,d);return a}
function box(p,m,x,y,z,w,h,d,r=0){if(!r){let a=make(p,boxG,m,x,y,z);a.scale.set(w,h,d);return a}
r=Math.min(r,w*.499,h*.499,d*.499);let g=new T.BoxGeometry(w,h,d,8,8,8),b=g.attributes.position,n=g.attributes.normal,v=vec(),c=vec(),l=vec(w*.5-r,h*.5-r,d*.5-r),j=l.clone().negate();
for(let i=0;i<b.count;i++){v.fromBufferAttribute(b,i);c.copy(v).clamp(j,l);v.sub(c).normalize();c.addScaledVector(v,r);b.setXYZ(i,c.x,c.y,c.z);n.setXYZ(i,v.x,v.y,v.z)}
return make(p,g,m,x,y,z)}
function cyl(p,m,x,y,z,r,h,rb=r,N=56){return make(p,new T.CylinderGeometry(r,rb,h,N),m,x,y,z)}
function ring(p,m,x,y,z,r,t,arc=D){let a=make(p,new T.TorusGeometry(r,t,10,96,arc),m,x,y,z);a.rotation.x=-P/2;return a}
function rod(p,m,a,b,r,r2=r,N=12){let d=b.clone().sub(a),c=a.clone().lerp(b,.5),o=cyl(p,m,...c.toArray(),r2,d.length(),r,N);o.quaternion.setFromUnitVectors(axis,d.normalize());return o}
function lathe(p,m,path,x=0,y=0,z=0,seg=80,start=0,arc=D){return make(p,new T.LatheGeometry(path.map(v=>new T.Vector2(...v)),seg,start,arc),m,x,y,z)}
function tube(p,m,points,r,seg=50,n=8,closed=false){return make(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>a.isVector3?a:vec(...a)),closed),seg,r,n,closed),m)}
function glow(p,col,x,y,z,w,alpha=1,h=w){let a=put(new T.Sprite(new T.SpriteMaterial({map:glowMap,color:col,blending:T.AdditiveBlending,transparent:true,opacity:alpha,depthWrite:false})),p,x,y,z);a.scale.set(w,h,1);return a}
function shadow(p,x,y,z,w,d,k=.72){let a=make(p,new T.PlaneGeometry(w,d),basic(0x090407,{map:glowMap,transparent:true,opacity:k,depthWrite:false}),x,y,z);a.rotation.x=-P/2;return a}
function batch(p,g,m){let arr=[],o=new T.Object3D,colors=[];return {add(x,y,z,w,h=w,d=w,rot=null,col=null){o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,0,0);if(rot)rot.isQuaternion?o.quaternion.copy(rot):o.rotation.set(...rot);o.updateMatrix();arr.push(o.matrix.clone());if(col!==null)colors.push(new T.Color(col))},end(){let a=put(new T.InstancedMesh(g,m,arr.length),p);arr.forEach((mt,i)=>{a.setMatrixAt(i,mt);if(colors[i])a.setColorAt(i,colors[i])});a.frustumCulled=false;return a}}}
function particles(p,poss,colors,size,opacity=.9,add=true,map=dotMap){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(poss,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));return put(new T.Points(g,new T.PointsMaterial({map,vertexColors:true,size,opacity,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending})),p)}
function atmosphere(s,n=280,rad=10,color=0x45e7e3,sz=.085){let v=[],c=[];for(let i=0;i<n;i++){v.push(rnd(-rad,rad),rnd(-rad*.7,rad*.7),rnd(-rad,rad*.5));c.push(...new T.Color(color).multiplyScalar(rnd(.15,1)).toArray())}return particles(s,v,c,sz,.6)}
function world(color=0x03111b){let s=new T.Scene;s.background=new T.Color(color);let c=new T.PerspectiveCamera(34,1,.005,130),o=group(s);return{s,c,o,focus:o}}
function pose(a,target,dist,az=.18,el=.1,near=.005,far=120,fov=34,free=true){
let c=a.c,flat=compact?Math.max(1,.721*H/W):1;dist*=flat;
az+=angle*(free?1:0);el=clamp(el+tilt*(free?1:0),-1.5,1.5);c.position.set(sin(az)*cos(el)*dist,sin(el)*dist,cos(az)*cos(el)*dist).add(target);c.lookAt(target);c.aspect=W/H;c.near=near;c.far=far;c.fov=fov;
let px=compact?.49:W/H<1.37?.59:.60,py=compact?.338:.447;
c.setViewOffset(W,H,(.5-px)*W,(.5-py)*H,W,H);c.updateProjectionMatrix();c.updateMatrixWorld()
}
function studio(a,col=0x9cdfff){a.s.add(new T.HemisphereLight(0xdef6ff,0x486e97,.27));light(a.s,0xfff1d7,.78,-4,6,4);light(a.s,col,.94,4,3,-4);light(a.s,0x65adff,.24,-1,-4,1)}
function ink(text,font='bold 42px Arial',color='#e3f6ff',bg=null,w=512,h=128){return texture(w,h,g=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}g.font=font;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,h/2,w-18)})}
function label(p,text,x,y,z,w,col='#ebfaff'){let m=ink(text,'500 49px "Microsoft YaHei"',col,null,384,100),a=put(new T.Sprite(new T.SpriteMaterial({map:m,transparent:true,depthWrite:false})),p,x,y,z);a.scale.set(w,w*.26,1);return a}
function filmTarget(){let a=new T.WebGLRenderTarget(8,8,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true});a.texture.encoding=T.sRGBEncoding;return a}
let A=filmTarget(),B=filmTarget(),film=new T.Scene,screenCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
let uniforms={a:{value:A.texture},b:{value:B.texture},k:{value:0},size:{value:new T.Vector2(1,1)},soft:{value:0}};
let screenQuad=make(film,new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
uniform sampler2D a,b;uniform float k,soft;uniform vec2 size;varying vec2 v;
vec3 get(vec2 p){vec3 x=texture2D(a,p).rgb;if(k>0.)x=mix(x,texture2D(b,p).rgb,k);return x;}
void main(){
vec3 x=get(v),halo=vec3(0.);vec2 d=1./size;
vec3 lum=vec3(.299,.587,.114);vec3 n=get(v+vec2(0.,d.y)),s=get(v-vec2(0.,d.y)),e=get(v+vec2(d.x,0.)),w=get(v-vec2(d.x,0.));
vec2 grad=vec2(dot(e-w,lum),dot(n-s,lum));float contrast=length(grad);
if(contrast>.087){vec2 shift=normalize(vec2(-grad.y,grad.x))*d*.765;vec3 aa=(get(v+shift)+get(v-shift))*.5;x=mix(x,aa,.47);}
for(int i=0;i<6;i++){float j=float(i),r=2.4*j;vec2 dir=vec2(cos(r),sin(r))*d;vec3 y=get(v+dir*(2.+j*2.94));halo+=max(y-.69,vec3(0.))*smoothstep(.52,1.,max(y.r,max(y.g,y.b)));}
x=x*1.032-.017+halo*.097;float grain=fract(sin(dot(v*size,vec2(12.9898,78.233)))*43758.5453);x+=.013*(grain-.5);gl_FragColor=vec4(x,1.);
}`}));
function resize(){W=innerWidth;H=innerHeight;compact=matchMedia('(max-width:740px),(max-aspect-ratio:4/5)').matches&&!(H<=520&&W>H);ratio=Math.min(2,Math.max(1.35,devicePixelRatio),Math.sqrt(2750000/(W*H)));R.setPixelRatio(ratio);R.setSize(W,H,false);let w=Math.round(W*ratio),h=Math.round(H*ratio);A.setSize(w,h);B.setSize(w,h);uniforms.size.value.set(w,h);drawTicks()}
function present(k){uniforms.k.value=k;R.setRenderTarget(null);R.render(film,screenCam)}
function display(a,buffer){R.setRenderTarget(buffer);R.render(a.s,a.c)}

