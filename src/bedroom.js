function bedroom(parent){
let S=new T.Group();parent.add(S);
S.rotation.y=-P/2;S.position.set(10.59,-.76,3.83);
let seed=124,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
function texture(f){let c=document.createElement('canvas');c.width=c.height=256;let g=c.getContext('2d');f(g);let t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
let wood=texture(g=>{g.fillStyle='#c18a4e';g.fillRect(0,0,256,256);for(let i=0;i<1550;i++){let u=rnd()*256,v=rnd()*280-35;g.strokeStyle=i%2?'#4b200912':'#ffe8ac22';g.lineWidth=.4+rnd()*1.3;g.beginPath();for(let k=v;k<v+68;k+=2)g.lineTo(u+3*Math.sin(k*.021+u*.028)+1.3*Math.sin(k*.046+u*.07),k);g.stroke()}}),cloth=texture(g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<30000;i++){g.fillStyle='#28222007';g.fillRect(rnd()*256,rnd()*256,2,1)}}),shadow=texture(g=>{let a=g.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,'#34221099');a.addColorStop(.58,'#35231241');a.addColorStop(1,'#35231200');g.fillStyle=a;g.fillRect(0,0,256,256)})
const W='#fffaf0',K='#252e38',M='#93999d',O='wood',F='#d6a099',H=2.76,mats={},geo={},blocks=[],walls=[],tops=[],ceil=[],lights=[];
function mat(c){if(c.isMaterial)return c;return mats[c]??=new T.MeshStandardMaterial({color:c===O?'white':c.replace('~',''),map:c===O?wood:c[0]=='~'?cloth:null,roughness:c===M?.23:c===W?.32:c===O?.47:c===K?.36:.82,metalness:c===M?.48:0,bumpMap:c===O?wood:c[0]==="~"?cloth:null,bumpScale:c===O?.0008:.00035})}
function mesh(g,x,y,z,c){let a=new T.Mesh(g,mat(c));S.add(a);a.position.set(x,y,z);return a}
function b(x,y,z,w,h,d,c,r=0){let key=[w,h,d,r];if(!geo[key]){let n=v=>Math.max(r?10:1,Math.ceil(v/.09)),g=new T.BoxGeometry(w,h,d,n(w),n(h),n(d));if(r){r=Math.min(r,w*.49,h*.49,d*.49);let p=g.attributes.position,l=new V(w/2-r,h/2-r,d/2-r),m=l.clone().negate();for(let i=0;i<p.count;i++){let v=new V().fromBufferAttribute(p,i),q=v.clone().clamp(m,l),u=v.sub(q).normalize();g.attributes.normal.setXYZ(i,...u.toArray());q.addScaledVector(u,r);p.setXYZ(i,...q.toArray())}}geo[key]=g}return mesh(geo[key],x,y,z,c)}
function cyl(x,y,z,r,h,c){return mesh(new T.CylinderGeometry(r,r,h,28),x,y,z,c)}
function ball(x,y,z,w,h,d,c){let a=mesh(new T.SphereGeometry(1,28,16),x,y,z,c);a.scale.set(w/2,h/2,d/2);return a}
function rod(x,y,z,X,Y,Z,r,c){let v=new V(X-x,Y-y,Z-z),a=cyl((X+x)/2,(Y+y)/2,(Z+z)/2,r,v.length(),c);a.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return a}
function shade(x,z,w,d,y=.009){let a=mesh(new T.PlaneGeometry(w*1.65,d*1.65),x,y,z,new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}));a.rotation.x=-P/2}
function block(x,z,w,d){blocks.push([x,z,w,d]);shade(x,z,w+.18,d+.18)}
function base(x,z,w,d,h,c,r=0){block(x,z,w,d);return b(x,h/2,z,w,h,d,c,r)}
function room(x,z,w,d,c,t=.8){b(x,-.12,z,w+.1,.22,d+.1,'#56615b');let a=Math.round(w/t),k=Math.round(d/t);for(let i=0;i<a;i++)for(let j=0;j<k;j++)b(x-w/2+(i+.5)*w/a,-.008,z-d/2+(j+.5)*d/k,w/a-.003,.016,d/k-.003,c);ceil.push(b(x,H+.04,z,w,.08,d,W));let l=new T.PointLight(x===-3.2?0xfff8f2:x===-2.55?0xffdebb:0xfff4e9,x===-2.55?.19:.37,4.1);l.position.set(x,2.48,z);S.add(l);lights.push(l);ceil.push(cyl(x,2.716,z,.24,.08,'#ffffff'))}
function wall(x,z,w,d){blocks.push([x,z,w,d]);b(x,.09,z,w,.18,d,'#b6a998');walls.push(b(x,(H+.18)/2,z,w,H-.18,d,'#f6f2ea'))}
let X=(z,a,e)=>wall((a+e)/2,z,e-a,.12),Z=(x,a,e)=>wall(x,(a+e)/2,.12,e-a);
function frame(x,z,w,side=false){let f=(a,y,u,h)=>tops.push(b(x+(side?0:a),y,z+(side?a:0),side?.16:u,h,side?u:.16,W));for(let s of [-1,1])f(s*w/2,1.08,.075,2.16);f(0,2.12,w,.09);tops.push(b(x,2.47,z,side?.12:w,.58,side?w:.12,W))}
function painted(f){return new T.MeshStandardMaterial({map:texture(f),roughness:.48})}
let glass=painted(g=>{let a=g.createLinearGradient(0,0,55,256);a.addColorStop(0,'#566576');a.addColorStop(.55,'#182637');a.addColorStop(1,'#374049');g.fillStyle=a;g.fillRect(0,0,256,256);for(let i=0;i<20;i++){g.fillStyle='#ffeab672';g.fillRect(rnd()*255,125+rnd()*32,1.2,1.3)}g.fillStyle='#ffffff13';for(let i of [15,44,50,130,212])g.fillRect(i,0,4,256);g.fillStyle='#ffeedd55';g.beginPath();g.ellipse(103,48,16,3,0,0,7);g.fill()})
function win(x,z,w,y,h,n,side=false){function p(a,l,u,v,c,q=0){return b(x+(side?q:a),l,z+(side?a:q),side?.045:u,v,side?u:.045,c)}p(0,y+h/2,w,h,glass);for(let i=0;i<=n;i++)p(w*(i/n-.5),y+h/2,.057,h,W,.04);for(let l of [y,y+h])p(0,l,w,.075,W,.04);p(0,y+.32,w,.022,M,.03)}
function drape(x,z,w,closed=false){rod(x-w/2,2.62,z,x+w/2,2.62,z,.023,M);for(let s of [-1,1]){let width=closed?w/2:.61, cx=x+s*(w-width)/2;blocks.push([cx,z,width,.145]);let g=new T.PlaneGeometry(width,2.58,140,16),p=g.attributes.position;for(let j=0;j<p.count;j++){let u=p.getX(j),v=p.getY(j);p.setXYZ(j,u*(1.03-.023*v),v+.01*Math.cos(u*48),.055*Math.cos(2*P*(u+width/2)*7/width+.24*Math.sin(3*v+u*8)))}g.computeVertexNormals();let a=mesh(g,cx,1.35,z,'~#b78580');a.material.side=T.DoubleSide;for(let i=0;i<7;i++)mesh(new T.TorusGeometry(.032,.006,8,20),cx-width/2+i*width/7,2.62,z+.057,M)}}
function table(x,z,w,d,h,c){block(x,z,w,d);b(x,h-.035,z,w,.07,d,c,.028);for(let s of [-1,1])for(let t of [-1,1])b(x+s*(w/2-.07),h/2,z+t*(d/2-.07),.048,h-.06,.048,K)}
function chair(x,z,s,c='~#ede6d6'){block(x,z,.46,.45);b(x,.433,z,.468,.099,.462,c,.048);for(let u of [-1,1])for(let v of [-1,1]){rod(x+u*.195,.012,z+v*.18,x+u*.149,.411,z+v*.144,.016,K);shade(x+u*.195,z+v*.18,.129,.12)}
b(x+s*.201,.68,z,.084,.535,.453,c,.039).rotation.z=-s*.13;for(let v of [-1,1])rod(x+s*.15,.447,z+v*.193,x+s*.216,.919,z+v*.192,.009,'#c1b299')}
function bed(x,z,second){let s=1;base(x,z,2.09,1.85,.34,O,.035);b(x,.44,z,2.08,.28,1.87,'~#f0e7dc',.11);b(x-s, .64,z,.13,1.13,1.93,O,.06)
for(let i of [-1,1]){b(x-s*.92,.9,z+i*.455,.13,.51,.87,second?'~#68696e':'~#dc9871',.064);b(x-s*.65,.667,z+i*.456,.51,.21,.77,'~#b0b8c0',.1).rotation.z=-s*.23}
b(x+s*.26,.57,z,1.61,.23,1.91,second?'~#505561':'~#344563',.106)
let g=new T.PlaneGeometry(1.64,2.11,96,104),p=g.attributes.position;for(let i=0;i<p.count;i++){let u=p.getX(i),v=p.getY(i);p.setXYZ(i,u+.05*Math.sin(v*8),v,(second?.077:.032)*Math.sin(13*u+2.46*Math.cos(v*4))+.014*Math.cos(v*29+u*9)+.008*Math.cos(v*52+11*Math.sin(u*3)) - Math.max(0,Math.abs(v)-.869)*1.59 - Math.max(0,u-.706)*1.77+.036*Math.cos(5*v))}g.computeVertexNormals();let q=mesh(g,x+s*.25,.775,z,second?'~#b7b3ac':'~#d7d8d8');q.rotation.x=-P/2;q.material.side=T.DoubleSide;
if(!second){b(x+.51,.891,z-.23,.61,.22,1.15,quilt,.105).rotation.y=.11;ball(x-1,1.14,z,.14,.23,1.89,O)}else{b(x+.04,.934,z+.34,.28,.169,.99,'~#c6c5c0',.08).rotation.y=.62;b(x+.06,1.029,z+.31,.085,.02,.165,K,.009).rotation.y=.5}
b(x-s*.31,.867,z,.32,.19,1.87,'~#b9b8b2',.093).rotation.y=.07
}

room(-2.55,9.45,3.7,3.7,'#847166',.56);
Z(-4.4,7.6,11.3);Z(-.7,7.6,11.3);X(11.3,-4.4,-.7);X(7.6,-4.4,-1.86);X(7.6,-.92,-.7);frame(-1.39,7.6,.94);
win(-2.55,11.16,3,.46,1.94,3);drape(-2.55,11.08,3.46,true);
bed(-2.77,9.13,true);
b(-2.17,2.28,7.78,.91,.32,.25,W,.068);b(-2.17,2.19,7.91,.79,.046,.02,K);
chair(-2.98,10.744,1,'~#636c74');
for(let s of [-1,1])b(-2.98,.682,10.744+s*.235,.35,.071,.057,K,.026);
b(-2.765,.934,10.744,.111,.63,.44,'~#56585f',.05);
for(let j=0;j<5;j++){let a=j*P*.4;rod(-2.98,.169,10.744,-2.98+.293*Math.cos(a),.069,10.744+.293*Math.sin(a),.019,K);ball(-2.98+.29*Math.cos(a),.045,10.744+.29*Math.sin(a),.085,.085,.085,K)}
cyl(-2.98,.254,10.744,.041,.388,K);
b(-1.397,1.02,7.589,.89,2.04,.047,O,.023);b(-1.7,1.05,7.63,.145,.032,.044,M,.014);
b(-3.94,.36,10.95,.52,.71,.32,O,.012);
for(let y of [.13,.365,.6]){b(-3.67,y,10.95,.025,.214,.31,O,.011);b(-3.64,y,10.95,.05,.03,.14,M,.01)}
for(let o of ceil)o.visible=false;for(let l of lights)l.intensity=.34;
return {root:S,fadeWalls:u=>{for(let k of [...walls,...tops]){let h=k.geometry.parameters.height;k.scale.y=1-u*.89;k.position.y=k.userData.yy??=k.position.y;k.position.y-=h*.445*u}}}
}
