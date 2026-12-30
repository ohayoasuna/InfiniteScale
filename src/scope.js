function buildScope(){
let a=world(0x0c1924),{s,o}=a,rm=bedroom(s),desk=group(s),micro=group(o),stamp=0;
micro.rotation.y=-.98;
let hdr=texture(1024,512,(g,w,h)=>{let f=g.createLinearGradient(0,0,0,h);['#abbecd','#64768a','#0b1825','#332928','#847168'].forEach((c,i)=>f.addColorStop(i/4,c));g.fillStyle=f;g.fillRect(0,0,w,h);for(let [x,y,u,v,c] of [[28,72,151,215,'#fff5d9'],[210,150,5,190,'#ffd8a8'],[440,60,16,240,'#ecfcff'],[483,63,88,248,'#daf8ff'],[590,80,22,226,'#dcefff'],[770,90,30,260,'#ecfdff'],[814,107,3,234,'#fff'],[900,57,89,148,'#ffdfb4'],[0,329,1024,4,'#c89774']]){g.fillStyle=c;g.fillRect(x,y,u,v)}});
let pm=new T.PMREMGenerator(R);hdr.mapping=T.EquirectangularReflectionMapping;s.environment=pm.fromEquirectangular(hdr).texture;pm.dispose();hdr.dispose();
const ceramic=std(0xe9ebe6,.18,.29),ivory=std(0xb6c9ca,.26,.31),steel=std(0x9db4c3,.89,.19),silver=std(0xe3e9ef,.96,.135),black=std(0x131c25,.47,.31),rubber=std(0x0b1219,.08,.69),iron=std(0x344452,.78,.26),gold=std(0xd29742,.87,.22),teal=std(0x20b5b1,.62,.24),glass=std(0x057b9d,.52,.08,{emissive:0x032b46}),white=basic(0xbfffff),dark=std(0x060b10,.09,.4);
s.add(new T.HemisphereLight(0xd6eaff,0x9f7259,.16));
let key=light(s,0xffd69d,.78,-.81,1.3,.48);key.castShadow=true;Object.assign(key.shadow.camera,{left:-.68,right:.68,top:.7,bottom:-.7,near:.1,far:3});key.shadow.camera.updateProjectionMatrix();key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.00016;key.shadow.normalBias=.00033;
light(s,0x8ccfff,.54,.28,.61,-.8);light(s,0xc6eaf7,.098,.7,.1,.5);
put(new T.PointLight(0xffac44,1.31,.83,1.8),s,-.325,.38,-.09);
function groove(p,x,y,z,r,h,n=64,t=.001,m=iron){let b=batch(p,boxG,m);for(let i=0;i<n;i++){let u=D*i/n;b.add(x+r*sin(u),y,z+r*cos(u),t,h,t,[0,u,0])}return b.end()}
function decal(p,txt,x,y,z,w,h,col='#e2f2fa',font='bold 60px Arial'){return make(p,new T.PlaneGeometry(w,h),basic(0xffffff,{map:ink(txt,font,col),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),x,y,z)}
let wood=texture(1536,1024,(g,w,h)=>{g.fillStyle='#89502e';g.fillRect(0,0,w,h);for(let i=0;i<17000;i++){let y=rnd(-12,h+12),u=rnd(-400,w),l=rnd(5,760);g.strokeStyle=i%3?'rgba(46,17,6,'+rnd(.04,.24)+')':'rgba(255,202,139,'+rnd(.03,.28)+')';g.lineWidth=rnd(.35,1.6);g.beginPath();for(let x=u;x<u+l;x+=8)g.lineTo(x,y+2.1*sin(x/101+y/47)+.43*sin(x/49+y*.11)+3.7*sin(x/384+y/67));g.stroke()}for(let i=0;i<7;i++){g.fillStyle='#230c0644';g.fillRect(0,i*h/7,w,2)}});
box(desk,std(0xf7d8b6,.05,.43,{map:wood,bumpMap:wood,bumpScale:.00042}),0,-.024,.02,1.28,.048,.82,.009).receiveShadow=true;
for(let x of [-.58,.58])for(let z of [-.297,.345])box(desk,black,x,-.4,z,.038,.72,.043,.005);
let city=texture(1280,900,(g,w,h)=>{let f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#10233f');f.addColorStop(.48,'#326489');f.addColorStop(.88,'#326892');f.addColorStop(1,'#142339');g.fillStyle=f;g.fillRect(0,0,w,h);
for(let j=0;j<3;j++)for(let x=-10;x<w;){let y=rnd(300+j*135,670+j*70),u=rnd(50,146);g.fillStyle=['#203e5c','#152e44','#0a1d2e'][j];g.filter='blur(7px)';g.fillRect(x,y,u,h-y);g.filter='none';for(let i=x+8;i<x+u-8;i+=18)for(let k=y+13;k<h;k+=21)if(rand()<.33){let r=rnd(6,16);let c=rand()>.53?'255,189,107':'126,202,255';let t=g.createRadialGradient(i,k,0,i,k,r);t.addColorStop(0,'rgba('+c+','+rnd(.36,1)+')');t.addColorStop(.63,'rgba('+c+',.34)');t.addColorStop(1,'rgba('+c+',0)');g.fillStyle=t;g.fillRect(i-r,k-r,r*2,r*2)}x+=u+rnd(3,18)}});
box(desk,basic(0xffffff,{map:city}),0,.54,-.496,1.22,1.42,.011);
for(let x of [-.61,-.281,.32,.61])box(desk,iron,x,.61,-.479,.028,1.55,.033,.003);
for(let y of [.04,.655,1.315])box(desk,black,0,y,-.471,1.26,.029,.041,.004);
for(let sign of [-1,1]){let geo=new T.PlaneGeometry(.32,2.45,128,8),b=geo.attributes.position;for(let i=0;i<b.count;i++){let x=b.getX(i);b.setZ(i,.021*sin(x*158+b.getY(i)*.28))}geo.computeVertexNormals();make(desk,geo,std(0x6e4a45,0,.97,{side:T.DoubleSide}),sign*.714,.59,-.421)}
// Reading light and brass joints.
let lamp=group(desk,-.445,0,-.135);
cyl(lamp,black,0,.012,0,.089,.022,.094);ring(lamp,gold,0,.019,0,.089,.0015);
for(let d of [-.013,.013]){rod(lamp,iron,vec(0,.018,d),vec(-.056,.334,d),.0065);rod(lamp,black,vec(-.056,.334,d),vec(.097,.495,d),.007)}
for(let [x,y] of [[0,.038],[-.056,.334],[.097,.495]])rod(lamp,gold,vec(x,y,-.024),vec(x,y,.024),.013);
let shade=group(lamp,.12,.446,.005);shade.rotation.z=.51;
lathe(shade,black,[[.094,-.06],[.091,-.04],[.083,-.017],[.065,.008],[.034,.035],[.028,.038],[.028,.068],[0,.068]]);
ring(shade,gold,0,-.06,0,.093,.002);cyl(shade,basic(0xffd276),0,-.061,0,.092,.0015);ball(shade,basic(0xffefc2),0,-.058,0,.04,.017,.04);glow(shade,0xff9b42,0,-.086,.013,.43,.62);
function notebook(x,y,z,w,d,h,c,rot){let p=group(desk,x,y,z);p.rotation.y=rot;box(p,c,0,h/2,0,w,h,d,.004);box(p,std(0xe8dabc),.002,h/2,.0006,w-.001,h-.006,d,.003);for(let j of [-1,1])box(p,c,0,h/2+j*(h/2-.0015),0,w,.003,d,.0014);return p}
let note=notebook(-.323,.001,.185,.244,.166,.025,std(0x183c40,.07,.67),-.295);decal(note,'O P T I C S',0,.0253,0,.11,.021,'#f0c57c').rotation.x=-P/2;
let pen=group(note,.039,.034,.032);pen.rotation.z=1.57;pen.rotation.x=  .19;cyl(pen,black,0,0,0,.0056,.135);cyl(pen,gold,0,-.075,0,.0055,.015,.001);for(let y of [-.022,.046,.068])ring(pen,gold,0,y,0,.0057,.00075);box(pen,gold,0,.043,.006,.002,.037,.002);
for(let j=0;j<3;j++)notebook(.361,.001+j*.036,-.254,.22,.182,.036,[iron,std(0x584432),std(0x243343)][j],-.17+j*.12);
let pot=group(desk,.39,.109,-.245);cyl(pot,std(0xc6b397,.04,.75),0,.05,0,.067,.1,.05);cyl(pot,black,0,.101,0,.06,.002);ring(pot,ivory,0,.098,0,.066,.004);
for(let i=0;i<32;i++){let u=rand()*D,l=rnd(.135,.31),p=group(pot,rnd(-.026,.026),.1,rnd(-.026,.026));p.rotation.y=u;p.rotateX(rnd(.12,1.2));let g=new T.PlaneGeometry(.06,l,8,14),b=g.attributes.position;for(let j=0;j<b.count;j++){let f=b.getY(j)/l+.5,x=b.getX(j)*Math.pow(Math.max(0,sin(f*P)),.65);b.setXYZ(j,x,l*f-.068*f*f*f,.11*f*f+Math.abs(x)*.4)}g.computeVertexNormals();make(p,g,std([0x285b39,0x3b6844,0x1b503d][i%3],.05,.5,{side:T.DoubleSide}))}
let dishMat=std(0xbbf6ff,.36,.11,{transparent:true,opacity:.29,side:T.DoubleSide,depthWrite:false});
for(let [x,z,r] of [[.252,.153,.063],[.339,.054,.046]]){cyl(desk,dishMat,x,.012,z,r,.022);for(let y of [.002,.021])ring(desk,silver,x,y,z,r,.0008);shadow(desk,x,.0001,z,r*2.8,r*2.8);cyl(desk,std(0x6eb5bd,.27,.17,{transparent:true,opacity:.21}),x,.005,z,r-.001,.007);for(let i=0;i<20;i++)ball(desk,ivory,x+r*rnd(-.6,.6),.006,z+r*rnd(-.6,.6),rnd(.0004,.0022),.0006,.001,pearlG)}
for(let k=0;k<3;k++){let p=group(desk,.22+k*.041,0,-.113+.022*k);cyl(p,dishMat,0,.045,0,.022,.088);ring(p,silver,0,.003,0,.022,.001);cyl(p,black,0,.092,0,.023,.017);groove(p,0,.092,0,.023,.015,40,.001);cyl(p,[teal,gold,iron][k],0,.02,0,.021,.036);cyl(p,ivory,0,.056,0,.0222,.022)}
shadow(desk,0,.0005,0,.61,.45,.93);shadow(desk,.053,.0006,-.01,.49,.32,.93);
// Cast chassis, curved arm, illuminator and coaxial focusing wheels.
for(let x of [-.075,.075])for(let z of [-.119,.124])cyl(micro,rubber,x,.006,z,.016,.012);
box(micro,black,0,.016,0,.203,.018,.314,.008);
box(micro,ceramic,0,.036,0,.209,.041,.319,.019);box(micro,ivory,0,.051,-.047,.168,.026,.202,.012);
box(micro,iron,0,.033,.159,.126,.018,.004,.002);for(let i=0;i<8;i++)box(micro,i<5?white:steel,-.036+i*.01,.033,.1613,.006,.003,.0005);
let arm=new T.Shape();arm.moveTo(-.137,.047);arm.bezierCurveTo(-.152,.18,-.133,.251,-.108,.303);arm.quadraticCurveTo(-.095,.331,-.053,.332);arm.lineTo(.041,.33);arm.lineTo(.041,.266);arm.lineTo(-.045,.263);arm.quadraticCurveTo(-.081,.258,-.069,.194);arm.lineTo(-.054,.051);arm.closePath();
let arc=make(micro,new T.ExtrudeGeometry(arm,{depth:.083,bevelSegments:6,bevelThickness:.007,bevelSize:.007,curveSegments:28}),ceramic,.0415,0,0);arc.rotation.y=-P/2;
box(micro,iron,0,.163,-.049,.085,.176,.02,.008);box(micro,black,0,.12,-.036,.105,.078,.036,.005);
for(let sign of [-1,1]){
let k=group(micro,0,.112,-.085);k.rotation.z=-P/2*sign;
for(let [y,r,h,m] of [[.052,.05,.015,ivory],[.064,.042,.014,iron],[.079,.041,.021,rubber],[.092,.036,.005,steel],[.096,.032,.004,black],[.105,.019,.019,rubber],[.116,.016,.004,iron],[.119,.009,.002,steel]])cyl(k,m,0,y,0,r,h);
groove(k,0,.08,0,.041,.019,88,.00135,black);groove(k,0,.107,0,.019,.014,42,.00115,iron);ring(k,gold,0,.099,0,.019,.001);
let b=group(micro,.0488*sign,.295,-.035);b.rotation.y=P/2*sign;box(b,black,0,0,0,.11,.035,.003,.0014);decal(b,'A U R A',0,.003,.0016,.089,.022);box(b,teal,0,-.009,.0017,.052,.0015,.0005);
}
let axisZ=.068;
for(let [y,r,h,m] of [[.057,.047,.014,black],[.067,.042,.009,iron],[.074,.037,.005,silver],[.078,.031,.003,white],[.103,.034,.015,iron],[.118,.038,.015,black],[.131,.029,.014,steel]])cyl(micro,m,0,y,axisZ,r,h);
groove(micro,0,.116,axisZ,.038,.012,75,.001,steel);glow(micro,0x37d7ff,0,.081,axisZ,.134,.51);
let stage=group(micro,0,.146,.055);
box(stage,black,0,0,0,.202,.014,.153,.004);
box(stage,iron,0,.009,-.051,.187,.012,.023,.003);
for(let x of [-.079,.079]){cyl(stage,silver,x,.016,-.051,.004,.003);box(stage,black,x,.0177,-.051,.005,.0003,.0008)}
for(let i=0;i<48;i++)box(stage,ivory,i*.003-.074,.0151,-.05,.0004,.0001,i%5?.004:.01);
for(let x of [-.051,.051])box(stage,silver,x,.009,.009,.004,.005,.078,.002);
for(let j=0;j<2;j++){cyl(stage,black,.091,-.021-.023*j,-.024,.013-.002*j,.02);groove(stage,.091,-.021-.023*j,-.024,.013-.002*j,.016,32,.001)}
cyl(micro,steel,0,.153,axisZ,.024,.001);cyl(micro,white,0,.1537,axisZ,.02,.0006);
box(micro,dishMat,0,.155,axisZ,.096,.002,.039,.0008);box(micro,teal,0,.155,axisZ+.0196,.095,.0014,.00045);
ball(micro,glass,0,.156,axisZ,.011,.0023,.011);glow(micro,0x52f6ff,0,.158,axisZ,.118,.53,.048);put(new T.PointLight(0x2cdaff,.89,.099),micro,0,.16,axisZ);
// Inclined binocular head.
for(let [y,r,h,m] of [[.324,.072,.021,iron],[.338,.069,.012,black],[.348,.067,.012,ivory]])cyl(micro,m,0,y,.008,r,h);
box(micro,ceramic,0,.367,.023,.148,.058,.127,.028);
let oculars=group(micro,0,.381,.048);oculars.rotation.x=.935;
for(let sign of [-1,1]){let t=group(oculars,sign*.036,0,0);
for(let [y,r,h,m] of [[.006,.035,.038,black],[.033,.028,.018,iron],[.044,.026,.005,silver],[.066,.025,.039,black],[.089,.026,.014,rubber],[.099,.024,.009,iron],[.112,.029,.019,rubber],[.122,.022,.003,black],[.124,.017,.002,glass]])cyl(t,m,0,y,0,r,h);
ring(t,steel,0,.081,0,.025,.0007);ring(t,black,0,.124,0,.026,.003);groove(t,0,.089,0,.026,.012,60,.001,black);
for(let i=0;i<34;i++){let u=i*D/34;box(t,ivory,.025*sin(u),.073,.025*cos(u),.0005,i%5?.003:.006,.0006).rotation.y=u}}
for(let [y,r,h,m] of [[.258,.071,.028,ceramic],[.242,.073,.009,black],[.234,.071,.01,iron],[.227,.068,.006,silver],[.218,.066,.012,black]])cyl(micro,m,0,y,.014,r,h);
groove(micro,0,.236,.014,.071,.008,126,.0013,steel);
for(let j=1;j<5;j++){
let t=group(micro,0,.214,.014);t.rotation.y=j*D/5;let node=group(t,0,0,.052);node.rotation.x=-.27;
for(let [y,r,h,m] of [[-.005,.017,.011,iron],[-.012,.015,.005,silver],[-.025,.014,.023,steel],[-.035,.0142,.004,std([0,0xe69a18,0xe74833,0xb2d9fa,0x249bdf][j],.42,.21)],[-.042,.012,.009,silver],[-.048,.008,.006,iron]])cyl(node,m,0,y,0,r,h);
groove(node,0,-.013,0,.015,.004,58,.00067,silver);ring(node,black,0,-.046,0,.0082,.0008)}
// The front half-shell retracts in the same physical coordinate frame.
let lens=group(micro,0,.166,axisZ);lens.rotation.y=.98;a.focus=group(lens,.002,.018,.012);
let front=group(lens),inside=group(lens),back=group(lens);let shells=[];
function cut(path,m){let p=path.concat([path[0]]);for(let half of [0,1]){let q=lathe(half?front:back,m,p,0,0,0,72,half?-P/2:P/2,P);q.material.side=T.DoubleSide}
let sh=new T.Shape(path.map(([x,y])=>new T.Vector2(x,y)));for(let t of [-1,1]){let q=make(inside,new T.ShapeGeometry(sh),m===black?iron:steel);q.material.side=T.DoubleSide;q.scale.x=t}}
function ferrule(y,y2,inner,outer,m){cut([[inner,y],[outer-.00021,y],[outer,y+.00021],[outer,y2-.00021],[outer-.00021,y2],[inner,y2]],m)}
cut([[.003,0],[.006,0],[.0065,.0005],[.0065,.003],[.009,.007],[.0113,.009],[.0113,.011],[.0094,.011],[.0094,.01],[.007,.008],[.004,.005],[.003,.004]],silver);
for(let [y,y2,r,v,m] of [[.010,.013,.009,.012,silver],[.013,.016,.009,.0121,teal],[.016,.032,.009,.012,steel],[.032,.033,.009,.012,black],[.033,.037,.009,.0127,silver],[.037,.043,.009,.0126,iron],[.043,.047,.009,.011,silver]])ferrule(y,y2,r,v,m);
for(let i=0;i<8;i++)ferrule(.037+i*.00072,.03745+i*.00072,.0125,.0131,silver);
for(let i=0;i<6;i++)ferrule(.043+i*.00066,.04345+i*.00066,.0107,.0115,gold);
decal(front,'20× / 0.40',0,.026,.01212,.014,.003,'#0d2334');decal(front,'∞  /  0',0,.022,.01212,.009,.0024,'#143141');
let glassCut=std(0x47c8e1,.43,.105,{side:T.DoubleSide,transparent:true,opacity:.77,emissive:0x073947,depthWrite:false});
for(let [i,[y,r,h]] of [[.0017,.003,.0011],[.006,.0048,.00145],[.0114,.007,.00164],[.017,.0077,.0018],[.0207,.0077,.0014],[.027,.0078,.0021],[.034,.0077,.0023],[.0395,.0077,.002]].entries()){
let path=[];for(let j=0;j<=30;j++){let x=j/30;path.push([r*x,y-h*(1-.67*x*x)])}for(let j=30;j>=0;j--){let x=j/30;path.push([r*x,y+h*(1-.66*x*x)])}
lathe(inside,glassCut,path,0,0,0,70,P/2,P);
for(let t of [-1,1]){let edge=path.map(([x,y])=>[t*x,y,.00001]);tube(inside,white,edge,.000038,70,6);let sh=new T.Shape(edge.map(([x,y])=>new T.Vector2(x,y)));make(inside,new T.ShapeGeometry(sh),std(i%2?0x5eaccd:0x4db7cb,.4,.14,{side:T.DoubleSide,emissive:0x0b3947,opacity:.58,transparent:true}),0,0,0)}
if(i>=2){ferrule(y-.00074,y+.00074,r+.00002,.00928,black);ferrule(y+.00076,y+.00143,r-.00035,.0091,gold);ferrule(y-.00139,y-.00075,r-.00021,.009,iron)}
}
for(let j=-2;j<=2;j++){let q=j*.00155;tube(inside,basic(0x79ffe6,{transparent:true,opacity:.69}),[[0,-.008,.00013],[q*.65,.002,.00013],[q*1.38,.013,.00013],[q*1.25,.024,.00013],[q*1.56,.036,.00013],[q*1.56,.046,.00013]],.000023)}
// Static key shadows.
for(let p of [micro,desk])p.traverse(m=>{if(m.isMesh&&!m.material.transparent){m.castShadow=m.receiveShadow=true}});
rm.root.traverse(m=>{if(!m.isMesh)return;if(m.material.isMeshStandardMaterial)m.material.envMapIntensity=.075;if(m.position.z>10.99&&m.position.y>1&&m.geometry.type==='PlaneGeometry')m.visible=false});
let done=new Set;
for(let p of [micro,desk])p.traverse(m=>{if(m.isMesh&&m.material.isMeshStandardMaterial&&!done.has(m.material)){done.add(m.material);m.material.envMapIntensity=m.material.metalness>.55?.8:.21}});
R.shadowMap.needsUpdate=true;
let dust=atmosphere(s,460,.83,0xffdb9b,.0024);a.draw=(i,q)=>{
let v=i+q;let close=clamp(10-v,0,3.7),depart=clamp(v-10,0,1.8);
let center=vec(0,.218,0),tip=lens.localToWorld(vec(0,.022,0));center.lerp(tip,smooth(0,1.14,close));center.x+=.0081*smooth(2,3,close);center.y-=.0048*smooth(2,3,close);
let dist=Math.exp(.085-1.96*close-.23*close*close*.28);
if(close>1)dist= .165*Math.pow(.651,close-1)*Math.pow(.161,Math.max(0,close-2));
if(close<=1)dist=1.285*Math.pow(.165/1.285,close);
let u=smooth(0,1.14,depart);dist*=Math.pow(8.62,depart);center.lerp(vec(1.09,-.39,1.19),u);
let az=.025-.21*sin(P*clamp(close/2))+.40*u,el=.248-.175*smooth(.2,2,close)+.94*u;
a.focus.position.set(close>1.48?.0078:.002,.018,close>1.48?0:.012);let cutaway=close>1.49;front.visible=!cutaway;inside.visible=cutaway;front.scale.z=1-.98*smooth(1.2,1.5,close);
key.intensity=.78-.34*u;rm.fadeWalls(smooth(.35,.89,depart));rm.root.visible=close<1.4;for(let m of rm.root.children){if(m.position.x>-3.45&&m.position.x< -2.43&&m.position.z>10.37&&m.position.y<1.55)m.visible=depart>.31}desk.visible=close<1.54;
dust.visible=close<1&&depart<.65;dust.rotation.y=.023*time;
s.background.set(depart>.3?0x162634:0x091725);
let rotlimit=lerp(.52,.32,smooth(1,2,close));let dy=clamp(tilt,-.17,.64);
pose(a,center,dist,az+clamp(angle,-rotlimit,rotlimit),el+dy,Math.max(dist*.004,.000023),Math.max(1.4,dist*16),34,false);
};
return a}

