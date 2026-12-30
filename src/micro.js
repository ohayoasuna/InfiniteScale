// Fractional zoom moves the camera in each local coordinate system.
function frost(color,power=2,base=.07,rim=.8,density=1){return new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{tint:{value:new T.Color(color)},power:{value:power},base:{value:base},rim:{value:rim},density:{value:density}},vertexShader:`
varying vec3 N,L,X;
void main(){vec4 p=modelViewMatrix*vec4(position,1.);L=-p.xyz;N=normalMatrix*normal;X=position;gl_Position=projectionMatrix*p;}`,fragmentShader:`
uniform vec3 tint;uniform float power,base,rim,density;varying vec3 N,L,X;
void main(){vec3 n=normalize(N),v=normalize(L);float f=1.-abs(dot(n,v));float g=pow(f,power);float l=max(0.,dot(n,normalize(vec3(-.55,.48,.72))));vec3 p=X*29.*density;float noise=.5+.23*sin(2.3*p.x+3.*sin(p.y))*sin(1.3*p.z)+.14*cos(2.*p.y+4.*p.z+2.*sin(2.*p.x));
float spec=pow(max(0.,dot(n,normalize(vec3(-.4,.52,.79)))),38.);gl_FragColor=vec4(tint*(.56+.45*l+.38*noise)+vec3(.66,.8,.95)*(g*.6+spec),base*(.29+noise*.7)+g*rim*.77+.18*spec);}`})}
function roughSphere(freq,strength,stretch=1){
let g=new T.SphereGeometry(1,112,80),p=g.attributes.position;
for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+strength*(sin(freq*x+z)*cos(freq*y-2*z)+.4*sin(2*freq*z+y*4)*cos(freq*x*2)+.14*cos(y*19+z*11));p.setXYZ(i,x*n,y*n*stretch,z*n)}
g.computeVertexNormals();return g}
function direction(){let z=rnd(-1,1),r=Math.sqrt(1-z*z),t=rand()*D;return vec(r*cos(t),r*sin(t),z)}
function localSpace(i){
let a=world([0x061023,0x07172b,0x081423,0x120e26,0x041d27,0x041c26,0x062936][i]),{s,o}=a,animate=()=>{},distance=[6.9,6.2,6.8,7.7,6.9,7.1,7.6][i];studio(a,i===3?0xf9ac70:0x34ebfb);
let bg=group(s),plume=[0x1f4dff,0x0c88bb,0x163072,0x642f82,0x057772,0x047a83,0x0b7d96][i];
glow(bg,plume,0,0,-2.9,11,.32);glow(bg,i===3?0xec672b:0x1190bc,3,2,-4,9,.19);
let dust=atmosphere(s,1200,9,i===3?0xffab7f:0x95fff9,.064);
let specks=atmosphere(s,150,8,i===3?0xb475ff:0x65d2ee,.28);specks.material.opacity=.19;
if(i===0){
// Hydrogen 1s. r / a0 is Gamma(shape=3, scale=1/2), angles isotropic.
let pts=[],cols=[],samples=19600;
for(let j=0;j<samples;j++){let r=-.5*Math.log(Math.max(1e-13,rand()*rand()*rand())),p=direction().multiplyScalar(.756*r),c=new T.Color(0x239fff).lerp(new T.Color(0x2044ff),clamp(r/3));pts.push(...p.toArray());cols.push(...c.toArray())}
particles(o,pts,cols,.023,.4,true);let trace=particles(o,pts.slice(0,8700),cols.slice(0,8700),.046,.66,true);trace.material.color.set(0x94eaff);glow(o,0x1746bb,0,0,0,3.6,.24);glow(o,0x5dbbff,0,0,0,1.3,.11);let proton=ball(o,basic(0xffc261,{transparent:true,depthTest:false}),0,0,0,.067);proton.renderOrder=8;glow(o,0xff5a16,0,0,.06,.54,.73);glow(o,0xffaa47,0,0,.08,.22,1.2);
a.focus=group(o);animate=t=>{o.rotation.y=t*.065;o.rotation.x=.14*sin(t*.3)}
}
if(i===1){
let oxy=std(0xe82d40,.21,.22),hy=std(0xd5f2ff,.19,.18),link=std(0x85b9ce,.35,.27);
function water(p,x,y,z,scale=1,rz=0,ry=0){let m=group(p,x,y,z);m.scale.setScalar(scale);m.rotation.set(0,ry,rz,'ZXY');ball(m,oxy,0,0,0,.43);for(let k of [-1,1]){let q=vec(k*.635,.492,0);rod(m,link,vec(),q,.106,.106,24);ball(m,hy,...q.toArray(),.267)}return m}
let w=water(o,0,-.24,0,1,.19,.18);a.focus=group(w,.635,.492,0);
let others=[[-1.82,.84,.08,-1.18,.42],[1.44,1.44,-.15,.84,1.44],[.88,-1.89,-.46,-.31,-.37],[-1.48,-1.5,-1.2,-.8,.27]];
for(let [x,y,z,r,u] of others){let w2=water(o,x,y,z,.84,r,u);let v=vec(x,y+.24,z);for(let j=0;j<5;j++){let q=v.clone().multiplyScalar(.44+j*.078);ball(o,basic(0x85fdff,{transparent:true,opacity:.7}),q.x,q.y-.24,q.z,.027,.027,.027,pearlG)}}
for(let j=0;j<19;j++){let v=direction().multiplyScalar(rnd(3.6,6.8));v.z=-Math.abs(v.z)-1.4;water(s,...v.toArray(),rnd(.26,.57),rand()*D,rand()*D)}s.fog=new T.FogExp2(0x061a30,.082);
animate=t=>{o.rotation.y=.3*sin(t*.39);o.rotation.z=.06*sin(t*.52)}
}
if(i===2){
// Folded polypeptide cartoon, with continuous helical segments and loops.
let points=[],ranges=[],c0=[0x56c8dc,0x47eccd,0x9e8cfe,0xe18eca,0xffae59,0xff7259];
for(let j=0;j<6;j++){let u=P/3*j+.1+.28*sin(j*1.321),ax=vec(cos(u),sin(u),.2).normalize(),ay=vec(-sin(u),cos(u)*.67,j%2?.97:-.81).normalize(),az=ax.clone().cross(ay).normalize(),ctr=vec(cos(u)*.73,sin(u)*.81,sin(u*2)*.5),path=[];
for(let k=0;k<=112;k++){let t=k/112,v=t*D*(3.5+.5*cos(j*4));let x=ctr.clone().addScaledVector(ay,(t-.5)*(1.53+.32*cos(4*j))).addScaledVector(ax,.227*cos(v)).addScaledVector(az,.227*sin(v));path.push(x)}
if(points.length)tube(o,std(c0[j],.25,.31),[points.at(-1),points.at(-1).clone().lerp(path[0],.5).add(vec(0,0,.46)),path[0]],.044,24);
let ribbon=new T.BufferGeometry,xyz=[],idx=[];
for(let k=0;k<path.length;k++){for(let v of [-1,1])xyz.push(...path[k].clone().addScaledVector(ay,v*.135).toArray());let e=k*2;if(k)idx.push(e-2,e-1,e,e-1,e+1,e)}
ribbon.setAttribute('position',new T.Float32BufferAttribute(xyz,3));ribbon.setIndex(idx);ribbon.computeVertexNormals();make(o,ribbon,std(c0[j],.21,.28,{side:T.DoubleSide}));tube(o,std(c0[j]),path.map(x=>x.clone().addScaledVector(ay,.134)),.022,128);points.push(...path)}
a.focus=group(o,...points[43].toArray());animate=t=>{o.rotation.z=.61;o.rotation.y=t*.13+.38;o.rotation.x=.56+.23*sin(t*.44)}
}
if(i===3){
let membrane=batch(o,pearlG,std(0xffffff,.19,.43)),spike=batch(o,new T.CylinderGeometry(.031,.052,.24,9),std(0xf69963,.1,.38)),heads=batch(o,pearlG,std(0xff8853,.13,.27)),bumps=batch(o,pearlG,std(0xeca8ff,.3,.26)),holes=[];
function shellPoint(j,n){let y=(j+.5)/n*2-1,r=Math.sqrt(1-y*y),u=2.399963*j;return vec(r*sin(u),y,r*cos(u))}
function cavity(v){return v.z>.1&&v.x>-.15&&v.y<.48&&v.x+v.y<1.01}
for(let j=0;j<2450;j++){let v=shellPoint(j,2450);if(cavity(v))continue;let q=new T.Quaternion().setFromUnitVectors(axis,v);let col=[0x9a71d1,0xb880c4,0x785eb6,0x986bd2,0xcf94cd][j%5];membrane.add(...v.clone().multiplyScalar(1.042+rnd(-.018,.018)).toArray(),.047,.071,.046,q,col);
if(j%5===0)bumps.add(...v.clone().multiplyScalar(1.125).toArray(),.022,.059,.019,q)}
for(let j=0;j<142;j++){let v=shellPoint(j,142);if(cavity(v))continue;let q=new T.Quaternion().setFromUnitVectors(axis,v);spike.add(...v.clone().multiplyScalar(1.19).toArray(),1,1,1,q);
for(let k=0;k<3;k++){let u=D*k/3,l=vec(.041*cos(u),1.345,.041*sin(u)).applyQuaternion(q);heads.add(...l.toArray(),.053,.089,.052,q);bumps.add(...l.clone().addScaledVector(v,.08).toArray(),.032,.026,.031,q)}}
membrane.end();spike.end();heads.end();bumps.end();
ball(o,frost(0x7541ca,2,.044,.25),0,0,0,.98);
let chain=[];for(let k=0;k<250;k++){let t=D*k/250,r=.63+.14*sin(t*11);chain.push([r*cos(5*t),.59*sin(t*3),r*sin(5*t)])}
tube(o,std(0x65f9d0,.23,.24,{emissive:0x073b40}),chain,.026,480,8,true);let bits=batch(o,pearlG,std(0x6df0da,.19,.2));chain.forEach(([x,y,z],j)=>{if(j%2===0)bits.add(x,y,z,.058,.046,.04)});bits.end();
a.focus=group(o,.28,.03,.6);glow(o,0x43ccc4,.1,-.16,.41,2,.13);
animate=t=>{o.rotation.y=.14+.20*sin(t*.41);o.rotation.z=.13*sin(t*.4)}
}
if(i===4){
let m=group(o);m.rotation.z=-.57;
let skin=[];for(let j=0;j<=16;j++){let t=-P/2+P*j/32;skin.push([.57*cos(t),-.85+.57*sin(t)])}for(let j=0;j<=16;j++){let t=P*j/32;skin.push([.57*cos(t),.85+.57*sin(t)])}
lathe(m,frost(0x42edc9,1.78,.18,.68),skin);let inner=lathe(m,std(0x158676,.27,.32,{transparent:true,opacity:.4,depthWrite:false}),skin);inner.scale.set(.94,.97,.94);
let dna=[],ribs=batch(m,pearlG,std(0xffbd58,.21,.24));for(let j=0;j<170;j++){let t=j/169*D;dna.push([.31*sin(t*11),.9*cos(t)+.11*sin(t*24),.24*cos(t*13)])}
tube(m,std(0xffbb47,.28,.2,{emissive:0x77341a}),dna,.017,380,7,true);
for(let j=0;j<170;j++){let p=direction().multiplyScalar(rnd(.16,.42));p.y+=rnd(-.81,.81);ribs.add(...p.toArray(),.029,.026,.034)}ribs.end();
let fuzz=batch(m,new T.CylinderGeometry(.004,.009,1,5),std(0x70f9c2,.17,.37));
for(let k=0;k<620;k++){let v=direction(),y=rnd(-.88,.88);if(k<440){v.y=0;v.normalize()}else y=.85*Math.sign(v.y);let q=new T.Quaternion().setFromUnitVectors(axis,v),pos=v.clone().multiplyScalar(.61);pos.y+=y;fuzz.add(...pos.toArray(),1,rnd(.082,.197),1,q)}
fuzz.end();a.focus=group(m,.33,.53,.47);
let tails=[];for(let k=0;k<6;k++){let pt=[];for(let j=0;j<80;j++){let t=j/79,u=t*12+k*2;pt.push([(.14+.26*t)*sin(u)+t*.72,-1.26-t*2.63,.25*cos(u)+t*.55])}tails.push(tube(m,std(0x62ead0,.12,.31),pt,.013,85,6))}
for(let k=0;k<8;k++){let x=rnd(-5,5);if(Math.abs(x)<1)x+=2.8;let b=lathe(s,frost(0x50ada3,2,.13,.24),skin,x,rnd(-3,3),rnd(-5,-1));b.rotation.z=rand()*P;b.scale.setScalar(rnd(.41,.82))}
animate=t=>{m.rotation.y=t*.13;tails.forEach((o,j)=>o.rotation.x=sin(t*2+j)*.085);m.position.y=.047*sin(t*1.8)}
}
if(i===5){
let cyt=roughSphere(4,.061,.92);ball(o,frost(0x38d8b5,1.6,.042,.49),0,0,0,1.41,1.41,1.41,cyt);
ball(o,frost(0xa4fff7,3,.015,.38),0,0,0,1.366,1.366,1.366,cyt);
let n=group(o,-.16,.13,.06);ball(n,frost(0xf097fc,1.7,.15,.63),0,0,0,.58,.567,.54,roughSphere(5,.04));ball(n,std(0x934bb6,.2,.32),.05,.06,.04,.28);
for(let i=0;i<15;i++){let pt=[];for(let j=0;j<45;j++){let u=j/44*P*1.28+i*.58,v=.78+.038*i;pt.push([cos(u)*v+.064*sin(u*9)-.1,sin(u)*v+.052*cos(u*7),.21*sin(i*1.8)+.09*sin(u*6)])}tube(o,std(0x277e9b,.12,.39),pt,.024,58)}
for(let i=0;i<9;i++){let u=D*i/9,mt=group(o,cos(u)*1.02,sin(u)*.94,.39*sin(3*u)+.15);mt.rotation.z=u+.4;ball(mt,frost(0xff984a,1.2,.3,.56),0,0,0,.145,.28,.13);let pt=[];for(let j=0;j<45;j++){let t=j/44;pt.push([.071*sin(t*P*10),-.207+t*.414,.055])}tube(mt,std(0xffb765,.14,.27,{emissive:0x762704}),pt,.017,64)}
let dots=batch(o,pearlG,std(0xffffff,.15,.28));for(let j=0;j<1100;j++){let v=direction().multiplyScalar(rnd(.45,1.3)),r=rnd(.008,.031);dots.add(...v.toArray(),r,r,r,null,j%4?0x6cebbf:0xffc36f)}dots.end();a.focus=n;
for(let j=0;j<6;j++){let u=j*D/6;ball(s,frost(0x18a5ae,2,.11,.39),cos(u)*4.9,sin(u)*4.3,-2.7,1.75,1.69,1.75,cyt)}
animate=t=>{o.rotation.y=t*.074;o.rotation.z=.21*sin(t*.34)}
}
if(i===6){
let green=frost(0x73feca,1.35,.088,.42),gold=frost(0xffb748,1.42,.13,.49),cells=batch(o,pearlG,std(0x80ce96,.12,.22));
for(let j=0;j<50;j++){let x=rnd(-6,6),y=rnd(-3.6,3.6),z=rnd(-4,1),r=rnd(.15,.57);if(j===0){x=y=z=0;r=.6}else if(Math.hypot(x,y)<.97)continue;let k=group(o,x,y,z);k.rotation.z=rand()*D;k.scale.setScalar(r);ball(k,j%3?gold:green,0,0,0,.77,1.24,.78);ball(k,frost(0x8affee,2,.32,.47),0,.14,0,.39);
for(let h=-4;h<=4;h++)ring(k,j%3?gold:green,0,h*.216,0,.76*Math.sqrt(1-h*h*.031),.017)}
for(let k=0;k<560;k++){let v=vec(rnd(-5,5),rnd(-4,4),rnd(-3,1));cells.add(...v.toArray(),.021,.042,.021,[rand(),rand(),rand()*4])}cells.end();animate=t=>{o.rotation.z=t*.026}
}
a.draw=(id,q)=>{animate(time);dust.rotation.y=.012*time;specks.position.y=.36*sin(time*.18);pose(a,vec(),distance*Math.exp(1.07*q),.07,.079);bg.quaternion.copy(a.c.quaternion)};
return a}

