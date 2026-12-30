// Galaxy maps are illustrative. A seed per scene keeps the same structure on the way back.
function deepScene(){
  let a=world(0x01040e);
  stars(a.s,5800,57,.123);stars(a.s,470,54,.235);
  return a
}
function galaxyCloud(g,count,shape,tone){
  let xyz=[],rgb=[],cores=[],shades=[],arms=shape===1?2:4;
  for(let i=0;i<count;i++){
    let r=.015+rand()**1.25,f=2.62*Math.log(.28+r)+D*(i%arms)/arms+nrm()*(.126+.049/r);
    if(rand()<.25)f=rand()*D;
    let h=.021+.078*Math.exp(-r*7),x=r*cos(f),z=r*sin(f),y=h*nrm();
    let color=tone[i%tone.length];
    if(r<.21)color=i%2?0xffac78:0xffecd1;
    let t=new T.Color(color).multiplyScalar(.32+.75*rand());
    xyz.push(x,y,z);rgb.push(t.r,t.g,t.b);
    if(i%7===0){cores.push(x,y,z);shades.push(t.r,t.g,t.b)}
  }
  particles(g,xyz,rgb,.055,.74);
  particles(g,cores,shades,.142,.158,true,glowMap);
  glow(g,0xffa458,0,0,0,.69,.54);glow(g,0xffdbc2,0,0,0,.35,.87);
}
function ellipseGlow(parent,x,y,z,r,tint,rotation=0,squash=.58,strength=.65){
  let sp=glow(parent,tint,x,y,z,r,strength,r*squash);sp.material.rotation=rotation;
  sp=glow(parent,0xfff3df,x,y,z,r*.28,strength+.14,r*squash*.37);sp.material.rotation=rotation;
}
function nameTag(p,str,x,y,z,w=1.35){
  let b=label(p,str,x,y,z,w,'#d4eef8');b.material.depthTest=false;b.renderOrder=4;return b
}
function localGroup(){
  let a=deepScene(),{o}=a;
  let mw=group(o,-1.29,-.48,.52),m31=group(o,1.24,.68,-.56),m33=group(o,1.25,-1.32,1.29);
  mw.rotation.set(.50,.28,.31,'ZXY');m31.rotation.set(.28,-.27,-.43,'ZXY');m31.scale.setScalar(1.37);
  m33.rotation.set(.92,.43,-.57);m33.scale.setScalar(.477);
  galaxyCloud(mw,21800,2,[0x85cdff,0x576afc,0xf799d8,0x99adff,0x339aff]);
  galaxyCloud(m31,26700,1,[0xffb372,0xadcaff,0xffbdd8,0xb6c9ff,0x627ff5]);
  galaxyCloud(m33,11000,1,[0x479dff,0x65f1ea,0xb4ddff]);
  for(let i=0;i<68;i++){
    let q=direction().multiplyScalar(rnd(.82,2.18)).add(i%2?mw.position:m31.position);
    ellipseGlow(o,...q.toArray(),rnd(.047,.19),i%2?0x8abfff:0xffbb8a,rand()*P,rnd(.43,.85),rnd(.22,.68));
  }
  let t=[nameTag(o,'银河系',-1.24,-1.21,.55),nameTag(o,'仙女座星系',1.36,1.52,-.5,1.62),nameTag(o,'三角座星系',1.33,-1.85,1.29,1.57)];
  glow(o,0x2644aa,-1.18,-.5,.04,4.2,.17);glow(o,0x955129,1.18,.7,-.82,4.4,.147);
  a.draw=(id,q)=>{
    let f=smooth(-.87,0,q),aim=mw.position.clone().multiplyScalar(1-f);
    pose(a,aim,(compact?12.7:10.47)*Math.exp(q*1.31),.04,.09);
    mw.rotation.y=.25+time*.013;m31.rotation.y=-.27-time*.008;
    for(let tag of t){tag.visible=!document.body.classList.contains('quiet');tag.material.opacity=1-smooth(.12,.54,Math.abs(q))}
  };
  return a
}
function virgo(){
  let a=deepScene(),{o}=a;
  // Warm knots surrounded by the scattered galaxies of the cluster.
  let centers=[vec(0,0,0),vec(-1.34,.94,-.68),vec(.77,-1.16,.12),vec(1.81,.73,-.33),vec(-.93,-.41,1.24)];
  let dots=[],cols=[];
  for(let i=0;i<1850;i++){
    let c=i%3?centers[0]:centers[i%5],p=direction().multiplyScalar(.12+Math.abs(nrm())*(i%3?1.91:.84)).add(c);
    let col=[0xffd6a5,0xffb078,0x9acaff,0xf6dbcb,0xe5bd8b][i%5];
    if(i<260){
      let r=.055+.23*rand()**3;
      ellipseGlow(o,...p.toArray(),r,col,rand()*P,rnd(.26,.92),rnd(.39,.96));
    }else{dots.push(...p.toArray());cols.push(...new T.Color(col).toArray())}
  }
  particles(o,dots,cols,.108,.82);
  for(let [i,c] of centers.entries()){
    ellipseGlow(o,...c.toArray(),i? .49:1.27,0xffb571,.37,i?.62:.83,.9);
    glow(o,0xb57549,...c.toArray(),i?2.58:4.35,.22);
  }
  for(let [x,y,z,r,t] of [[1.52,-.31,.66,.32,.49],[-1.84,-1.29,-.1,.43,-.66],[-.68,1.83,.78,.3,.61]]){
    let g=group(o,x,y,z);g.scale.setScalar(r);g.rotation.set(t,.12,t*1.27);
    galaxyCloud(g,2400,1,[0x86bcff,0xffcca8,0xdde9ff]);
  }
  let label=nameTag(o,'M87',.05,-.48,0,1.42);
  a.draw=(i,q)=>{pose(a,vec(),(compact?13.6:11.06)*Math.exp(1.19*q),time*.005,.08);
    label.visible=!document.body.classList.contains('quiet')&&Math.abs(q)<.32};
  return a
}
function laniakea(){
  let a=deepScene(),{o}=a,segments=[],tints=[],cloud=[],tcolor=[],moving=[],center=vec(-.58,.05,0);
  // Independent families of streamlines converge toward the Great Attractor region.
  for(let j=0;j<23;j++){
    let phi=j*2.4,len=rnd(2.05,3.59),sweep=rnd(-.72,.72),width=rnd(.09,.33);
    let base=vec(cos(phi)*len,sin(phi)*len*.68,rnd(-1.49,1.49));
    if(j===0)base.set(2.64,.19,.26);
    let bend=vec(-sin(phi)*sweep*2,cos(phi)*sweep*1.6,nrm()*.52);
    let origin=base.clone().add(center);
    glow(o,j%3?0x287ec2:0x2ac8c8,...origin.toArray(),1,.21);
    ellipseGlow(o,...origin.toArray(),.143,0x98dafa,phi,.78,.63);
    for(let k=0;k<20;k++){
      let endPoint=origin.clone().addScaledVector(direction(),width*rnd(.25,1.8)),b=bend.clone().addScaledVector(direction(),width*1.8);
      let curve=new T.CubicBezierCurve3(endPoint,endPoint.clone().multiplyScalar(.78).add(b),center.clone().addScaledVector(base,.47).addScaledVector(b,-.32),center.clone().addScaledVector(direction(),rnd(.02,.2)));
      let last=null;
      for(let l=0;l<=39;l++){
        let f=l/39,v=curve.getPoint(f);
        let rgb=new T.Color(j%3===0?0x42daef:0x74acfe).lerp(new T.Color(0xffb24a),smooth(.08,.78,f));
        if(last){segments.push(...last.toArray(),...v.toArray());tints.push(...rgb.toArray(),...rgb.toArray())}
        if(rand()<.68){cloud.push(v.x+.064*nrm(),v.y+.066*nrm(),v.z+.077*nrm());tcolor.push(...rgb.toArray())}
        last=v
      }
      if(k%3===0)moving.push([curve,rand()]);
    }
  }
  let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(segments,3));geo.setAttribute('color',new T.Float32BufferAttribute(tints,3));
  put(new T.LineSegments(geo,new T.LineBasicMaterial({vertexColors:true,opacity:.194,blending:T.AdditiveBlending,depthWrite:false,transparent:true})),o);
  particles(o,cloud,tcolor,.069,.84);glow(o,0xff7d1e,...center.toArray(),1.87,.49);glow(o,0xffc477,...center.toArray(),.54,.91);
  let p=particles(o,new Float32Array(moving.length*3),Array(moving.length*3).fill(1),.143,.93);p.frustumCulled=false;
  let v=vec();o.rotation.z=.16;a.focus=group(o,...center.toArray());
  a.draw=(id,q)=>{
    let attr=p.geometry.attributes.position;
    moving.forEach(([curve,phase],i)=>{curve.getPoint((time*.086+phase)%1,v);attr.setXYZ(i,v.x,v.y,v.z)});
    attr.needsUpdate=true;pose(a,vec(-.33,0,0),(compact?15.62:12.58)*Math.exp(1.29*q),.17,.28)
  };
  return a
}
let altObserver=false,observerSlide=0;
function largeScale(){
  const a=world(0x010413),{o}=a,net=group(o),horizon=group(o),observer=group(o);
  const N=760,rad=4.35,nodes=[vec()],weights=[1.1],xyz=[],colors=[],rads=[];
  for(let i=1;i<N;i++){
    let p;for(let trial=0;trial<16;trial++){
      p=direction().multiplyScalar(5.48*Math.cbrt(rand()));p.x*=1.13;
      if(nodes.every(q=>p.distanceToSquared(q)>.24))break
    }
    nodes.push(p);weights.push(.27+.86*rand()**2)
  }
  // A reproducible, three-dimensional illustration, not a catalogue of actual galaxies.
  function sprinkle(v,spread,c,brightness,size){
    xyz.push(v.x+nrm()*spread,v.y+nrm()*spread,v.z+nrm()*spread);
    colors.push(c.r*brightness,c.g*brightness,c.b*brightness);rads.push(size)
  }
  let warm=new T.Color(.98,.64,.32),ice=new T.Color(.31,.69,1),indigo=new T.Color(.40,.27,.93);
  for(let i=0;i<N;i++){
    const p=nodes[i],w=weights[i],distances=nodes.map((v,j)=>[p.distanceToSquared(v),j]);
    distances.sort((a,b)=>a[0]-b[0]);
    const hot=w>.83?warm:ice;
    for(let t=0;t<54*w;t++)sprinkle(p,rnd(.009,.115)*w,hot,rnd(.22,.72),rnd(.012,.048));
    sprinkle(p,.003,hot,.74,.249*w);sprinkle(p,.003,hot,.9,.097*w);
    for(let [d,j] of distances.slice(1,6)){
      if(j<i||d>2.56)continue;
      const to=nodes[j],c=new T.Color().copy(indigo).lerp(ice,rand()),l=Math.sqrt(d),amp=direction().multiplyScalar(rnd(.047,.226)*l),p2=direction().multiplyScalar(rnd(.028,.089)*l);
      let v=vec(),density=rnd(.64,1.66);
      for(let k=0;k<99*density*l;k++){
        let f=rand(),b=sin(f*P);
        v.copy(p).lerp(to,f).addScaledVector(amp,b).addScaledVector(p2,sin(f*D));
        let spread=(.009+.045*rand()**2)*(.62+.85*b);
        sprinkle(v,spread,c,rnd(.19,.65),rnd(.012,.034));
        if(k%11===0)sprinkle(v,.024,c,.106,.133);
      }
    }
  }
  let geo=new T.BufferGeometry();
  for(let [key,data,size] of [['position',xyz,3],['shade',colors,3],['radius',rads,1]])geo.setAttribute(key,new T.Float32BufferAttribute(data,size));
  const uniforms={center:{value:vec()},blend:{value:0},height:{value:1},R0:{value:rad}};
  const mat=new T.ShaderMaterial({uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
    attribute vec3 shade;
    attribute float radius;
    uniform float height,R0,blend;
    uniform vec3 center;
    varying vec3 c;
    void main(){
      vec4 eye=modelViewMatrix*vec4(position,1.);
      float d=length(position-center)/R0;
      float edge=1.-smoothstep(.977,1.,d);
      float focus=mix(.96-.85*smoothstep(.2,3.05,abs(position.z)),edge,blend);
      float raw=radius*height/max(-eye.z,.01);
      gl_PointSize=clamp(raw,1.45,63.);
      gl_Position=projectionMatrix*eye;
      c=mix(shade,shade*vec3(1.2,.78,1.15),blend)*focus*min(1.,raw/1.45)*mix(1.,.86,blend);
    }`,
    fragmentShader:`
    varying vec3 c;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);
      if(d>1.)discard;
      gl_FragColor=vec4(c,(.78*exp(-5.8*d)+.22*exp(-2.7*d))*(1.-d));
    }`});
  put(new T.Points(geo,mat),net);
  const rim=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      varying vec3 normalV,eyeV;
      void main(){vec4 p=modelViewMatrix*vec4(position,1.);eyeV=-p.xyz;normalV=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,
    fragmentShader:`
      varying vec3 normalV,eyeV;uniform float blend;
      void main(){vec3 n=normalize(normalV);float d=1.-max(0.,dot(n,normalize(eyeV)));
      vec3 b=mix(vec3(.16,.38,.99),vec3(.36,.92,1.),n.y*.5+.5);
      gl_FragColor=vec4(b,blend*(.045+.21*pow(d,1.6)+.57*pow(d,7.)));}`});
  make(horizon,new T.SphereGeometry(rad,160,96),rim);
  let shells=[];
  for(let j=0;j<3;j++){
    let f=orbitLine(horizon,rad,0x68d2ff,.22);f.rotation.set(.18,j*P/3,.97);shells.push(f)
  }
  const ember=glow(observer,0xff9d38,0,0,0,.92,.92);
  glow(observer,0xffeaab,0,0,0,.33,1);ball(observer,basic(0xfff4dc),0,0,0,.038);
  const aura=glow(horizon,0x3238bb,0,0,0,14,.16);
  let old=group(o);let ghost=orbitLine(old,rad,0xaabdd8,.27);ghost.rotation.set(1.57,0,0);
  let marker=glow(old,0x32bffe,0,0,0,.45,1.1);
  a.focus=observer;
  a.draw=(i,q)=>{
    let z=i+q-23,f=smooth(.06,.98,z),k=smooth(.16,.80,z),fov=34;
    let slide=altObserver&&z>.82?1:0;
    observerSlide=lerp(observerSlide,slide,1-Math.exp(-5.8*dt));if(Math.abs(observerSlide-slide)<.001)observerSlide=slide;
    let shift=observerSlide*1.74;
    horizon.position.set(shift,.12*shift,0);observer.position.copy(horizon.position);
    uniforms.center.value.copy(horizon.position);uniforms.blend.value=k;uniforms.height.value=H*ratio*1.32;
    horizon.visible=k>.003;old.visible=shift>.08;observer.visible=k>.13;
    ghost.material.opacity=observerSlide*.58;marker.material.opacity=observerSlide;
    aura.material.opacity=.24*k;ember.material.opacity=.77+.17*sin(time*1.7);
    shells.forEach(l=>l.material.opacity=.12*k);
    let distance=6.1*Math.exp(z*1.317)*(1+.14*observerSlide);
    pose(a,vec(.48*shift,0,0),distance*(compact?lerp(1.13,1.04,f):1),.022+.21*f,.17-.095*f,.01,140,fov);
    a.focus=altObserver?old:observer;ghost.quaternion.copy(a.c.quaternion);ghost.rotateX(P/2);
  };
  return a
}
