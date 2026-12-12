import{C as Mo,M as uo,V as ie,R as Ai,G as Si,A as Do,D as Yt,F as ki,a as Vt,b as st,W as xs,c as Ar,H as zi,U as us,N as s0,O as Pi,d as ut,S as As,e as Sr,f as Ci,g as Fi,h as Li,B as Gt,i as wt,j as kr,k as zr,l as Ri,m as Pr,L as Vi,n as Gi,o as qo,p as Ee,q as Ii,I as Cr,r as Fr,s as An,E as Sn,t as ht,u as fs,v as bs,w as A0,T as Io,x as qi,y as Rt,z as lo,J as Ss,K as Oi,P as Ls,Q as Ei,X as Bi,Y as Di,Z as ar,_ as Ui,$ as Wi,a0 as Ni,a1 as ji,a2 as _i,a3 as Hi}from"./engine-CFDABIR_.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function c(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(o){if(o.ep)return;o.ep=!0;const r=c(o);fetch(o.href,r)}})();const Ki={wet:0,rain:0,fallSpeed:1,wind:.05,clouds:0,thunder:0,typhoon:0,rooms:0,lamps:0,moon:0,day:0,cloudBright:0,flakes:0,snow:0,snowCover:0,fog:.18,hazeBands:0};function Nn(t,e,c,n,o){const r={...Ki,...o,label:t,description:e,headlight:c};return["top","mid","rim","mist"].forEach((s,l)=>{for(const[a,u]of["R","G","B"].entries()){const p=parseInt(n[l].slice(1+a*2,3+a*2),16)/255;r[s+u]=p<=.04045?p/12.92:((p+.055)/1.055)**2.4}}),r.snowCover=r.snow,Object.freeze(r)}const Bo=Object.freeze({thunder:Nn("雷暴雨","三区雷云 · 密集斜雨","low",["#141e27","#35434e","#697880","#8096a2"],{wet:1,rain:1,fallSpeed:1.35,wind:.4,clouds:1,thunder:1,rooms:.78,lamps:.95,fog:.29}),typhoon:Nn("台风","强侧风 · 低空水雾","low-fog",["#172c31","#3c5559","#84948f","#91aaa6"],{wet:1,rain:1,fallSpeed:1.65,wind:1,clouds:1,typhoon:1,rooms:.8,lamps:.8,fog:.46}),night:Nn("雨夜","弯月稀星 · 城市细雨","high",["#081321","#16283b","#435b6c","#475c75"],{rain:.28,fallSpeed:.55,wind:.08,wet:.78,clouds:.14,moon:1,rooms:1,lamps:1,fog:.12}),sunny:Nn("晴天","堆叠积云 · 干燥桥面","daytime",["#1e6eb8","#5eb4e8","#d2eeff","#a8d5f0"],{day:1,clouds:.42,cloudBright:1,rooms:.08,fog:.022}),blizzard:Nn("暴雪","银灰寒雾 · 贴地吹雪","fog-low",["#526876","#91a5b1","#c5d0d5","#cddde6"],{flakes:1,snow:1,wind:.55,wet:.08,clouds:.48,rooms:.38,lamps:.45,fog:.63}),smog:Nn("雾霾","暖灰雾带 · 低能见度","fog",["#9ea69a","#bab8a3","#cfc8b0","#c4beaa"],{fog:.84,clouds:.18,rooms:.25,lamps:.22,hazeBands:1})}),ps=Object.freeze(Object.keys(Bo)),Yi=Object.keys(Bo.thunder).filter(t=>typeof Bo.thunder[t]=="number"),sr=t=>t*t*(3-2*t),r0=t=>Math.max(0,Math.min(1,Number.isFinite(t)?t:0));function i0(t){if(!Object.hasOwn(Bo,t))throw new RangeError(`Unknown weather: ${t}`)}function $i(){const t={...Bo.sunny,weatherKey:"sunny",transitioning:!1,transitionProgress:1,sunsetAmount:0},e=Object.freeze(Object.defineProperties({},Object.fromEntries(Object.keys(t).map(a=>[a,{enumerable:!0,get:()=>t[a]}]))));let c={...t},n=Bo[t.weatherKey],o=1,r=0;function s(a,u){const p=a==="sunny"||u==="sunny";o=p?6.5:a==="blizzard"||u==="blizzard"?6:4.6,r=p&&a!==u?a==="night"||u==="night"?1:.4:0,n=Bo[u],t.weatherKey=u,t.label=n.label,t.description=n.description}function l(a){const u=sr(a);for(const p of Yi)t[p]=c[p]+(n[p]-c[p])*u;n.snow&&(t.snowCover=c.snowCover+(1-c.snowCover)*sr(r0((a-.18)/.82))),t.sunsetAmount=a===1?0:Math.min(1,c.sunsetAmount*(1-u)+r*Math.sin(Math.PI*a)),t.headlight=a<.5?c.headlight:n.headlight,t.transitionProgress=a,t.transitioning=a<1}return{state:e,setWeather(a,u=!1){i0(a),!(a===t.weatherKey&&!u)&&(c={...t},s(t.weatherKey,a),l(u?1:0))},setTransitionSnapshot(a,u,p){i0(a),i0(u),c={...Bo[a],sunsetAmount:0},s(a,u),l(r0(p))},update(a){return t.transitioning&&l(r0(t.transitionProgress+Math.max(0,a)/o+1e-15)),e}}}const de=t=>({value:t}),Ye=`precision highp float;
precision highp int;
precision highp sampler2D;
`,Lr=`
layout(location=0) out vec4 pc_fragColor;
layout(location=1) out vec4 gAux;`,h0=Ye+`
in vec3 position;
out vec2 vUv;
void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;function rt(t,e,c={},n={}){return new Ai({vertexShader:t,fragmentShader:e,glslVersion:Si,uniforms:c,toneMapped:!1,...n})}function Xi(){const t={};for(const e of["Day","Moon","Flash","Time","Wet","Snow","Fog","Rooms","Lamps","Sunset","Wind","Rain","FallSpeed","Flakes","Typhoon","Haze","Clouds","CloudBright","SpeedNorm","Overdrive","OverdrivePulse"])t["u"+e]=de(0);for(const e of["Top","Mid","Rim","Mist"])t["u"+e]=de(new Mo);return Object.assign(t,{uOriginOffset:de(new ie),uDeckY:de(0),uLight:de(new ie(-.73,.66,-.37).normalize()),uFlashDir:de(new ie(0,.2,-1).normalize()),uShadowMatrix:de(new uo),tShadow:de(null),tSceneDepth:de(null),uResolution:de(new st(1,1)),uClip:de(new st(.15,640)),tAtlas:de(null)})}const rr={Day:"day",Moon:"moon",Wet:"wet",Snow:"snowCover",Fog:"fog",Rooms:"rooms",Lamps:"lamps",Sunset:"sunsetAmount",Wind:"wind",Rain:"rain",FallSpeed:"fallSpeed",Flakes:"flakes",Typhoon:"typhoon",Haze:"hazeBands",Clouds:"clouds",CloudBright:"cloudBright"};function Qi(t,e,c,n,o=0){for(const r in rr)t["u"+r].value=e[rr[r]];for(const r of["Top","Mid","Rim","Mist"]){const s=r.toLowerCase();t["u"+r].value.setRGB(e[s+"R"],e[s+"G"],e[s+"B"])}t.uTime.value=c,t.uSpeedNorm.value=Vt.clamp(n/220,0,1),t.uOverdrive.value=Vt.clamp((n-220)/130,0,1),t.uOverdrivePulse.value=Vt.clamp(o,0,1)}const Rs=Ye+`
in vec3 position,normal;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
out vec3 vWorld,vNormal,vLocal;
void main(){
  vLocal=position;
  vec4 w=modelMatrix*vec4(position,1.);
  vWorld=w.xyz; vNormal=normalize(transpose(inverse(mat3(modelMatrix)))*normal);
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Rr=`
uniform vec3 uLight,uMist;
uniform float uFog,uDay,uSunset;
vec3 mistColor(vec3 ray){
  float glow=clamp(.5-.46*ray.z-.12*ray.x,0.,1.);
  return mix(uMist,vec3(.96,.47,.24),uSunset*(.15+.48*glow*glow));
}
vec3 airLight(vec3 c,vec3 ray,float d,float extra){
  float baseDensity=mix(.0013,.00038,uDay*(1.-uFog));
  float density=baseDensity+.042*uFog*uFog;
  return mix(c,mistColor(ray),clamp(1.-exp(-density*d-extra),0.,.985));
}
float skylineFade(float d){return smoothstep(380.,615.,d);}
`,Vr=`
uniform sampler2D tAtlas;
uniform vec3 uRim,uMid,uTop;
uniform float uRooms,uTime;
vec2 skyUV(vec3 ray){
  return vec2(atan(ray.x,-ray.z)/6.2831853,asin(clamp(ray.y,-1.,1.))/3.14159265)+.5;
}
vec3 clearSky(vec3 ray){
  vec3 sky=mix(mix(uRim,uMid,smoothstep(0.,.24,ray.y)),uTop,smoothstep(.20,.86,ray.y));
  return mix(sky,vec3(.99,.37,.10),uSunset*.82*exp(-abs(ray.y-.085)*5.));
}
vec3 harbourLight(vec3 sky,vec3 ray,vec2 uv){
  float layer=textureLod(tAtlas,uv,0.0).a;
  float d=mix(592.,411.,layer);
  float sun=max(0.,dot(ray,-uLight));
  vec3 face=mix(uMid*.51,uMid*.58+vec3(.086,.116,.16),uDay);
  face+=vec3(.28,.18,.075)*sun*(uDay+.74*uSunset);
  vec3 city=mix(airLight(face,ray,d,.28),mistColor(ray),skylineFade(d));
  vec2 grid=uv*vec2(960.,430.);
  vec2 cell=floor(grid);
  float key=fract(dot(fract(cell*vec2(.307,.561)),vec2(37.81,11.29)));
  float pin=1.-smoothstep(.04,.38,length(fract(grid)-.5));
  float lights=pin*smoothstep(.84,.98,key)*smoothstep(.36,.81,layer)*uRooms*uRooms;
  city+=mix(vec3(.18,.49,.56),vec3(.73,.42,.15),fract(key*31.))*lights*
    (.39+.11*sin(uTime*1.21+cell.x))*(1.-uFog);
  sky=mix(sky,city,smoothstep(.0,.31,layer));
  return mix(mistColor(ray),sky,smoothstep(-.038,.035,ray.y));
}
`,on=Ye+Lr+Rr+`
in vec3 vWorld,vNormal,vLocal;
uniform vec3 cameraPosition,uOriginOffset;
uniform float uMoon,uFlash,uSnow;
uniform sampler2D tShadow;
uniform mat4 uShadowMatrix;
vec3 anchored(){return mod(vWorld+mod(uOriginOffset,4096.),4096.);}
vec3 atmosphere(vec3 c,float extra){
  vec3 delta=vWorld-cameraPosition;
  float d=length(delta);
  vec3 ray=delta/max(d,.001);
  return mix(airLight(c,ray,d,extra),mistColor(ray),skylineFade(d));
}
vec3 keyLight(){
  return mix(mix(vec3(.85,.95,1.07),vec3(1.18,1.04,.83),uDay),
    vec3(1.53,.75,.37),uSunset)+uFlash*vec3(.78,.85,1.1);
}
float shade(){
  if(uDay<.001) return 1.;
  vec4 h=uShadowMatrix*vec4(vWorld,1.);
  vec3 p=h.xyz/h.w*.5+.5;
  if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
  const vec2 disk[12]=vec2[12](
    vec2(-.13,.09),vec2(.32,.24),vec2(.12,-.37),vec2(-.45,-.26),
    vec2(-.31,.57),vec2(.12,.88),vec2(.64,.62),vec2(.89,.04),
    vec2(.65,-.53),vec2(-.18,-.90),vec2(-.78,-.58),vec2(-.88,.18));
  float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float angle=ign*6.2831853;
  vec2 rot=vec2(cos(angle),sin(angle));
  mat2 spin=mat2(rot,vec2(-rot.y,rot.x));
  vec2 radius=2.15/vec2(textureSize(tShadow,0));
  float lit=0.;
  for(int i=0;i<12;i++){
    vec2 tap=p.xy+radius*(spin*disk[i]);
    lit+=step(p.z-.00052,textureLod(tShadow,tap,0.0).r);
  }
  vec2 rim=abs(p.xy-.5);
  return mix(1.,.32+.68*lit/12.,uDay*(1.-smoothstep(.42,.5,max(rim.x,rim.y))));
}
float tileHash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.127,.183,.219));
  q+=dot(q,q.yzx+19.71); return fract(q.x*q.y+q.z);
}`;function qa(t,{color:e="#237c68",id:c=.2,protect:n=!0,speedProtect:o=n,emission:r="#000000",strength:s=0,lamp:l=!1,finish:a=0,localFinish:u=!1,spec:p=0,specColor:m="#e6fff7",rimColor:f="#6f8b92",rimStrength:y=.62,pulse:b=.03,neon:A=!1,side:h=ki}={}){return rt(Rs,on+`
uniform vec3 uBase,uEmission,uSpecColor,uRimColor;
uniform float uOverdrive,uOverdrivePulse,uNeon;
uniform float uPart,uProtect,uSpeedProtect,uGlow,uLamp,uLamps,uFinish,uLocalFinish,uSpec,uRimStrength,uPulse,uTime;
void main(){
  vec3 n=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
  vec3 eye=normalize(cameraPosition-vWorld);
  float light=dot(n,uLight)*shade();
  vec3 base=uBase;
  // Finish 1: graphite carbon twill. Finish 2: brushed alloy/titanium.
  vec3 coord=mix(anchored(),vLocal,uLocalFinish);
  vec3 derivPos=mix(vWorld,vLocal,uLocalFinish);
  float aa=1.-smoothstep(.12,.8,length(fwidth(derivPos)));
  if(uFinish>.5){
    float localTwill=sin((coord.x+coord.z)*138.)*sin((coord.y-coord.z)*138.);
    float worldTwill=sin(dot(coord,vec3(6.2831853*16.)))*sin(coord.y*94.24778);
    float twill=mix(worldTwill,localTwill,uLocalFinish);
    float brush=mix(sin(coord.y*131.94689),sin(coord.y*220.+coord.x*150.),uLocalFinish);
    base*=1.+aa*(uFinish<1.5?.13*twill:.095*brush);
  }
  vec3 cool=mix(base*vec3(.42,.60,.79),vec3(.037,.080,.12),.33);
  vec3 c=mix(cool,base*.85,smoothstep(-.065,-.035,light));
  c=mix(c,base*1.45,smoothstep(.47,.50,light))*keyLight();
  if(uSpec>.001){
    vec3 halfDir=normalize(eye+uLight);
    float glint=smoothstep(.85,.91,dot(n,halfDir))*smoothstep(-.02,.08,light);
    float broad=pow(max(dot(n,halfDir),0.),24.)*.28*smoothstep(-.1,.2,light);
    c+=uSpecColor*(glint*.55+broad)*uSpec*keyLight();
  }
  c+=uRimColor*pow(1.-clamp(dot(eye,n),0.,1.),3.)*uRimStrength;
  vec3 emission=uEmission;
  if(uNeon>.5 && uOverdrive>0.){
    float flow=.5+.5*sin(vLocal.y*14.+vLocal.z*9.-uTime*17.);
    emission=mix(emission,mix(vec3(.46,.07,1.4),vec3(.02,1.2,1.7),flow),smoothstep(0.,.38,uOverdrive));
  }
  c+=emission*uGlow*mix(1.,uLamps,uLamp)*(1.-uPulse+uPulse*sin(uTime*2.));
  if(uSpeedProtect>.5 && uOverdrivePulse>.001){
    float edge=1.-clamp(dot(eye,n),0.,1.);
    c+=mix(vec3(.09,.68,.95),vec3(1.3,.79,.16),smoothstep(.2,.9,n.y))
       *(.10+.96*edge*edge)*uOverdrivePulse;
  }
  pc_fragColor=vec4(atmosphere(c,0.),1.);
  gAux=vec4(uPart,0.,uProtect,uSpeedProtect);
}`,{...t,uBase:de(new Mo(e)),uEmission:de(new Mo(r)),uSpecColor:de(new Mo(m)),uRimColor:de(new Mo(f)),uPart:de(c),uProtect:de(+n),uSpeedProtect:de(+o),uGlow:de(s),uLamp:de(+l),uFinish:de(a),uLocalFinish:de(+u),uSpec:de(p),uRimStrength:de(y),uPulse:de(b),uNeon:de(+A)},{side:h})}const $o=Rs.replace("out vec3 vWorld","in vec2 uv;out vec2 vUv;out vec3 vWorld").replace("vWorld=w.xyz","vUv=uv;vWorld=w.xyz");function Zi(t){const e=$o.replace("in vec2 uv;","in vec2 uv;in vec4 aMeta;flat out vec4 vMeta;").replace("vUv=uv;","vUv=uv;vMeta=aMeta;");return rt(e,on+Vr+`
in vec2 vUv;flat in vec4 vMeta;
uniform float uLamps;
void main(){
  // Each panel carries its own metre grid, even on the curved observation decks.
  float tint=vMeta.x,style=vMeta.y,seed=vMeta.z;
  bool home=style==1.;
  vec3 n=normalize(vNormal),eye=normalize(cameraPosition-vWorld);
  float sun=max(0.,dot(n,uLight)),glance=1.-clamp(dot(n,eye),0.,1.);
  float high=smoothstep(-25.,72.,vWorld.y);
  vec3 stone=mix(vec3(.065,.131,.18),vec3(.27,.275,.25),tint);
  vec3 wash=mix(uMid,uRim,.35+.28*glance);
  vec3 face=stone*(.16+.69*uDay+.46*sun+.24*uFlash)+wash*(.14+.21*high);
  vec3 cool=stone*vec3(.42,.65,.86)+uMid*(.09+.14*high);
  vec3 warm=stone*vec3(1.62,1.31,1.08)+vec3(.24,.17,.082)+.11*uRim;
  face=mix(face,mix(cool,warm,smoothstep(.02,.78,sun)),uDay);
  vec3 glazing=mix(face*.55,wash,.18+.24*glance+.17*high);
  vec3 reflection=reflect(-eye,n);
  vec3 blue=mix(uMid,uTop,smoothstep(.04,.61,reflection.y));
  float glint=pow(max(0.,dot(reflection,uLight)),26.);
  glazing=mix(glazing,blue*vec3(.68,.91,1.28),uDay*(.12+.34*glance+.16*high));
  glazing+=vec3(1.18,.95,.62)*glint*uDay;
  glazing+=vec3(.91,.32,.10)*uSunset*(.08+.41*sun)*(.4+high);
  vec2 grid=vUv/(home?vec2(2.8,3.1):vec2(1.63,3.55));
  vec2 cell=floor(grid),q=abs(fract(grid)-.5),fw=max(fwidth(grid),vec2(.002));
  vec2 detail=1.-smoothstep(vec2(.11),vec2(.68),fw);
  vec2 extent=home?vec2(.31,.285):vec2(.466,.37);
  vec2 pane=mix(2.*extent,1.-smoothstep(extent-fw*.5,extent+fw*.5,q),detail);
  vec3 c=face;
  if(style<2.){
    float floorLight=tileHash(vec2(seed,cell.y));
    float room=tileHash(cell+seed);
    float suite=tileHash(vec2(floor(cell.x*.25),cell.y)+seed);
    float service=home?0.:step(10.,mod(cell.y+floor(seed),11.));
    float occupied=smoothstep(.97-uRooms*.4,1.-uRooms*.4,home?room:mix(suite,room,.27));
    if(!home)occupied=max(occupied,step(.91,floorLight)*.94);
    occupied*=1.-service;
    vec3 bulb=home?mix(vec3(1.2,.52,.17),vec3(1.,.84,.50),suite):
      mix(vec3(.24,.69,.84),vec3(.87,.93,1.),floorLight);
    // Fade the random apartment pattern as well as the mullions, not just the pane edges.
    vec3 lights=mix((home?vec3(.38,.23,.11):vec3(.14,.21,.25))*uRooms,
      bulb*occupied*(.46+.68*room),detail.x*detail.y);
    vec3 glass=glazing*(.86+.24*room*detail.x*detail.y);
    float ledge=home?smoothstep(.29,.43,q.y)*detail.y:service*detail.y;
    c=mix(face*(.72-.38*ledge),glass*(1.-.62*ledge),pane.x*pane.y);
    c=c*keyLight()+lights*(.11+1.05*uRooms)*pane.x*pane.y;
  }else if(style==3.||style==4.){
    vec3 light=style==3.?vec3(1.,.60,.24):vec3(.24,.81,.91);
    c=glazing*.58+light*(.22+1.23*uLamps)*(.38+.62*pane.x);
  }else if(style==5.){
    c=glazing*keyLight()*1.32+vec3(.09,.29,.32)*(.18+uLamps)*pane.x;
  }else{
    c=(style==6.?vec3(.035,.11,.082)*(.37+uDay):face*.74)*keyLight();
  }
  float cap=smoothstep(.36,.94,n.y);
  c=mix(c,mix(face*.86,vec3(.74,.86,.96),uSnow)*keyLight(),cap);
  c=mix(c,face*.44,smoothstep(.42,.95,-n.y));
  float d=length(cameraPosition-vWorld);
  float baseVeil=.24*(1.-smoothstep(-28.,8.,vWorld.y))*(1.-.85*uDay*(1.-uFog));
  float veil=vMeta.w*(1.-.65*uDay)+baseVeil;
  c=airLight(c,-eye,d,veil);
  if(d>380.){
    vec3 backdrop=harbourLight(clearSky(-eye),-eye,skyUV(-eye));
    c=mix(c,backdrop,skylineFade(d));
  }
  pc_fragColor=vec4(c,1.);gAux=vec4(0.);
}`,t)}function Ji(t,e){return rt($o,on+`
in vec2 vUv;uniform sampler2D tPanel;uniform float uLamps;
void main(){
  vec3 ink=texture(tPanel,vUv).rgb;
  float bright=max(ink.r,max(ink.g,ink.b));
  float lamp=.84+uDay*(.09+.16*max(dot(uLight,vNormal),0.))+uLamps*(.56+.51*bright);
  vec3 c=ink*lamp+uFlash*vec3(.04,.06,.08);
  pc_fragColor=vec4(atmosphere(c,0.),1.);gAux=vec4(0.,0.,1.,0.);
}`,{...t,tPanel:de(e)})}function ec(t,e){return rt(Rs,on+`
uniform vec4 uBays[3];
uniform vec3 uRim,uMid,uTop,uFlashDir;
uniform float uLamps,uTime,uWind;
// Signed distance to the nearer quay, a per-bay seed and the cross-stream coordinate.
vec3 channel(vec2 p,vec4 ends){
  vec2 a=ends.xy,b=ends.zw,axis=normalize(b-a);
  float s=dot(p-a,axis),x=dot(p-a,vec2(-axis.y,axis.x));
  float edge=min(s,length(b-a)-s)+4.*sin(x*.093)+2.*cos(x*.18);
  // Leave a strip of embankment under the riverside skyline on both sides.
  edge=min(edge,46.+2.*sin(s*.12)-abs(x));
  return vec3(edge,tileHash(a)*89.,x);
}
float field(vec2 p){
  vec2 i=floor(p),t=fract(p);
  t=t*t*(3.-2.*t);
  return mix(mix(tileHash(i),tileHash(i+vec2(1,0)),t.x),
    mix(tileHash(i+vec2(0,1)),tileHash(i+1.),t.x),t.y);
}
vec3 district(vec2 p,vec2 footprint,float shore,float d){
  float aa=length(footprint),detail=(1.-smoothstep(.6,4.,aa))*(1.-smoothstep(95.,365.,d));
  vec2 bend=vec2(field(p*.012),field(p*.016+91.))-.5;
  vec2 q=p+36.*bend+5.*sin(p.yx*.074+4.*bend);
  float canopy=field(q*.037),block=field(q*.074+13.);
  float roof=field(mat2(.19,.09,-.09,.19)*q+2.4*block);
  float bank=1.-smoothstep(4.,21.,abs(shore));
  float park=smoothstep(.49,.73,canopy+.29*bank+.06*bend.y);
  vec3 roofs=mix(vec3(.037,.068,.096),vec3(.154,.157,.16),block);
  roofs*=1.+detail*(smoothstep(.34,.68,roof)-.5)*.59;
  vec3 trees=mix(vec3(.013,.044,.051),vec3(.053,.154,.105),roof*.46+canopy*.54);
  vec3 c=mix(roofs,trees,park)*(.40+.89*uDay+.24*uSnow)*keyLight();
  // Isolines of a warped field and a winding embankment promenade, not lot borders.
  float avenue=abs(sin(dot(q,vec2(.043,-.026))+2.7*canopy))*17.;
  float lane=min(avenue,abs(shore+9.));
  float pool=smoothstep(.42,.88,block*.52+roof*.48)*(1.-park*.8);
  vec3 glow=mix(vec3(.15,.62,.75),vec3(1.,.50,.16),canopy);
  float ribbon=.42*(1.-smoothstep(.27,.98+aa,lane))+.17*exp(-.42*lane);
  c+=glow*(.09+uLamps)*detail*(ribbon*(.44+.6*roof)+.39*pool);
  return mix(c,mistColor(normalize(vWorld-cameraPosition)),(.035+.066*canopy)*(1.-.58*uDay));
}
vec3 river(vec2 p,vec3 bay,vec2 footprint){
  float t=uTime*(.75+uWind),aa=1.-smoothstep(.12,1.2,length(footprint));
  float swell=sin(dot(p,vec2(.49,.24))+t)*.036+cos(dot(p,vec2(.16,-.82))-t*1.23)*.027;
  float ripple=sin(dot(p,vec2(.57,3.9))+t*1.8+10.*swell)*.043*aa;
  float chop=cos(dot(p,vec2(2.6,-1.3))-t*1.57)*.025*aa;
  vec3 n=normalize(vec3((swell+chop)*(.72+.62*uWind),1.,swell+ripple));
  vec3 eye=normalize(cameraPosition-vWorld),ray=reflect(-eye,n);
  float y=max(0.,ray.y);
  vec3 sky=mix(mix(uRim,uMid,smoothstep(0.,.26,y)),uTop,smoothstep(.22,.9,y));
  float grazing=1.-clamp(dot(eye,n),0.,1.);
  vec3 c=mix(vec3(.009,.048,.072)*(.65+uDay),sky,.23+.54*grazing*grazing);
  float sun=pow(max(dot(ray,uLight),0.),160.);
  float gold=pow(max(dot(ray,normalize(vec3(-.23,.12,-1.))),0.),64.);
  float moon=pow(max(dot(ray,normalize(vec3(.21,.30,-1.))),0.),136.);
  c+=vec3(1.,.65,.28)*(1.1*uDay*sun+uSunset*(.14+2.1*gold));
  c+=vec3(.52,.80,1.)*(1.45*uMoon*moon+uFlash*(.26+1.9*exp(-5.*length(ray-uFlashDir))));
  // Broken vertical light paths, projected out towards the two banks.
  float column=(bay.z+ray.x*max(0.,bay.x)*.84+ripple*33.+swell*19.)*.145;
  float seed=tileHash(vec2(floor(column),bay.y));
  vec3 lamp=mix(vec3(1.,.48,.15),vec3(.13,.74,.83),smoothstep(.33,.62,seed));
  float streak=exp(-abs(fract(column)-.5)*7.)*(.18+.78*seed);
  c+=lamp*streak*(.24+aa*(.44+7.*ripple))*uLamps*exp(-.021*max(0.,bay.x));
  return c;
}
void main(){
  vec2 p=vWorld.xz+uOriginOffset.xz;
  vec2 fw=max(fwidth(p),vec2(.001));
  vec3 bay=channel(p,uBays[0]);
  for(int i=1;i<3;i++){
    vec3 candidate=channel(p,uBays[i]);
    if(candidate.x>bay.x)bay=candidate;
  }
  float water=smoothstep(-11.,7.,bay.x);
  float d=length(cameraPosition-vWorld);
  vec3 c=mix(district(p,fw,bay.x,d),river(p,bay,fw),water);
  float veil=.085*(1.-.65*uDay)+.64*smoothstep(150.,505.,d);
  pc_fragColor=vec4(atmosphere(c,veil),1.);gAux=vec4(0.);
}`,{...t,uBays:de(e)})}function tc(t,e){return rt($o.replace("in vec2 uv;","in vec2 uv1;").replace("vUv=uv;","vUv=uv1;"),on+`
uniform float uWet,uLamps;
uniform sampler2D tNormal,tPuddle;
in vec2 vUv;
float stripe(float d,float halfWidth,float fw){return 1.-smoothstep(halfWidth,halfWidth+fw,d);}
void main(){
  vec2 p=vec2((vUv.x-.5)*14.4,vUv.y);
  vec2 fw=max(vec2(.001),fwidth(p));
  float wheel=1.-smoothstep(.10,.43,abs(abs(mod(p.x,3.6)-1.8)-.77));
  vec4 asphalt=texture(tNormal,p/2.);
  float puddle=clamp(texture(tPuddle,p/vec2(16.,32.)).r+.12*wheel,0.,1.);
  float wet=clamp(uWet*mix(.42,1.,puddle),0.,1.);
  vec3 n=normalize(vNormal);
  vec3 lateral=dFdx(vWorld)*dFdy(p.y)-dFdy(vWorld)*dFdx(p.y);
  lateral*=sign(dFdx(p.x)*dFdy(p.y)-dFdy(p.x)*dFdx(p.y));
  vec3 right=normalize(lateral+vec3(1e-10,0.,0.)),forward=normalize(cross(n,right));
  n=normalize(n+(right*(asphalt.r*2.-1.)+forward*(asphalt.g*2.-1.))*(.72-.61*wet));
  float light=max(0.,dot(n,uLight)),lit=shade();
  vec3 c=mix(vec3(.108,.129,.141),vec3(.033,.054,.064),wet)*(.65+.66*asphalt.a-.05*wheel);
  float edge=stripe(abs(abs(p.x)-6.89),.057,fw.x);
  float dash=stripe(abs(mod(p.x+1.8,3.6)-1.8),.058,fw.x)*step(abs(p.x),5.2);
  dash*=stripe(abs(mod(p.y,8.)-4.),1.65,fw.y);
  c=mix(c,vec3(.78,.81,.77),max(edge,dash)*.9);
  c=mix(c,vec3(.75,.55,.21),stripe(abs(abs(p.x)-7.09),.027,fw.x));
  float joint=abs(mod(p.y+20.,40.)-20.);
  float grooves=.5+.5*cos(joint*270.);
  c=mix(c,vec3(.13,.17,.18)+(.18*grooves+.12*asphalt.a),stripe(joint,.085,fw.y)*(1.-smoothstep(.08,.38,fw.y)));
  c=mix(c,vec3(.75,.85,.90),uSnow*(.90-.64*wheel+.06*puddle));
  c*=keyLight()*(.55+.51*light+.19*uDay)*lit;
  vec3 halfDir=normalize(normalize(cameraPosition-vWorld)+uLight);
  c+=vec3(.75,.83,.9)*pow(max(dot(n,halfDir),0.),mix(20.,108.,wet))*wet*lit;
  c+=uFlash*wet*vec3(.18,.23,.32);
  pc_fragColor=vec4(atmosphere(c,0.),1.);
  gAux=vec4(0.,wet,1.,0.);
}`,{...t,tNormal:de(e.normal),tPuddle:de(e.puddle)})}const $t=`
uniform sampler2D tSceneDepth;
uniform vec2 uResolution,uClip;
float eyeZ(float z){return uClip.x*uClip.y/(uClip.y-z*(uClip.y-uClip.x));}
float softVisibility(float span){
  float gap=eyeZ(textureLod(tSceneDepth,gl_FragCoord.xy/uResolution,0.0).r)-eyeZ(gl_FragCoord.z);
  if(gap<=0.) discard;
  return smoothstep(0.,span,gap);
}`;function oc(t){return rt(Ye+`
in vec3 position;in vec2 uv;in float aPhase;
uniform mat4 modelViewMatrix,projectionMatrix;
uniform float uTime,uLamps,uFog;
out vec2 vQuad;out float vPower;
void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.);
  float d=length(eye.xyz);
  float pulse=.12+1.88*pow(.5+.5*cos(uTime*2.54+aPhase),4.);
  vPower=pulse*(.34+uLamps)*exp(-d*(.0018+.019*uFog*uFog))*(1.-smoothstep(380.,615.,d));
  vQuad=uv*2.-1.;
  eye.xy+=vQuad*(1.2+.011*d);eye.z+=.16;
  gl_Position=projectionMatrix*eye;
}`,Ye+$t+`
in vec2 vQuad;in float vPower;out vec4 result;
void main(){
  float r2=dot(vQuad,vQuad);
  float beam=2.6*exp(-r2*88.)+.48*exp(-r2*6.);
  result=vec4(vec3(1.,.042,.017)*beam*vPower,softVisibility(.23));
}`,t,{transparent:!0,depthWrite:!1,depthTest:!1,blending:Do})}function nc(t,e){return rt($o,on+`
in vec2 vUv;uniform sampler2D tSign;uniform float uLamps;
void main(){
  vec3 ink=texture(tSign,vUv).rgb;
  float reflectance=max(ink.r,max(ink.g,ink.b));
  vec3 c=ink*(.75+.3*uDay+.8*uLamps*reflectance);
  pc_fragColor=vec4(atmosphere(c,0.),1.);gAux=vec4(0.,0.,1.,0.);
}`,{...t,tSign:de(e)})}function ac(t){return rt($o,Ye+$t+`
in vec2 vUv;in vec3 vWorld,vNormal;uniform vec3 cameraPosition,uMist;
out vec4 result;
void main(){
  float f=pow(max(0.,1.-abs(dot(normalize(vNormal),normalize(cameraPosition-vWorld)))),3.);
  float band=abs(fract(vUv.x*17.)-.5);
  float footprint=max(.00001,fwidth(vUv.x));
  float line=(1.-smoothstep(.018,.018+footprint*17.,band))*(1.-smoothstep(.002,.04,footprint));
  vec3 c=mix(vec3(.08,.29,.34),uMist*.8+vec3(.12,.24,.22),f);
  result=vec4(c+line*.25,(.16+.29*f+.18*line)*softVisibility(.06));
}`,t,{transparent:!0,depthWrite:!1,depthTest:!1,side:Yt,forceSinglePass:!0})}function sc(t){return rt($o,on+`
in vec2 vUv;uniform float uTime,uLamps;
void main(){
  float side=step(.5,vUv.x),lane=floor(vUv.x*6.);
  float trail=fract(vUv.y*.071+(side-.5)*uTime*(.64+.08*lane)+lane*.341);
  float pair=abs(abs(fract(vUv.x*6.)-.5)-.21);
  float glow=exp(-pair*13.)*exp(-trail*8.);
  vec3 lamps=mix(vec3(2.2,1.64,1.04),vec3(2.1,.18,.085),side);
  float fade=smoothstep(320.,530.,abs(vUv.y));
  float detail=1.-smoothstep(.04,.46,fwidth(vUv.x)*6.+fwidth(vUv.y)*.071);
  vec3 c=vec3(.064,.091,.095)+lamps*glow*(.16+1.45*uLamps)*detail*(1.-fade);
  pc_fragColor=vec4(atmosphere(c,.06+1.2*fade),1.);gAux=vec4(0.,0.,1.,0.);
}`,t)}function rc(t){return rt(Rs.replace("out vec3 vWorld","in vec3 color; out vec3 vTint; out vec3 vWorld").replace("vWorld=w.xyz","vTint=color;vWorld=w.xyz"),on+`
in vec3 vTint;uniform float uLamps,uWet,uTime;
void main(){
  float beacon=step(vTint.g,.06);
  float power=mix(.45+1.35*uLamps+.45*uWet,.35+2.5*pow(.5+.5*cos(uTime*4.),6.),beacon);
  pc_fragColor=vec4(atmosphere(vTint*power,0.),1.);gAux=vec4(0.,0.,1.,0.);
}`,t)}function ic(t){return rt(Ye+`
in vec3 position;in vec2 uv;out vec2 vUV;uniform mat4 modelViewMatrix,projectionMatrix;
void main(){vUV=uv;vec4 eye=modelViewMatrix*vec4(position,1.);
  eye.xy+=(uv-.5)*2.15;eye.z+=.12;gl_Position=projectionMatrix*eye;}`,Ye+$t+`in vec2 vUV;uniform float uLamps;out vec4 result;
void main(){float r=length(vUV-.5)*2.;
  result=vec4(1.,.75,.44,max(0.,exp(-r*r*6.)-.0025)*uLamps*.38*softVisibility(.10));}`,t,{transparent:!0,depthTest:!1,depthWrite:!1,blending:Do})}function ir(t,{tint:e="#3bd6c2",edge:c="#b8fff4",opacity:n=.26,fresnelPower:o=2.5,streak:r=.42,softSpan:s=.016}={}){return rt($o,Ye+$t+`
in vec2 vUv;in vec3 vWorld,vNormal,vLocal;
uniform vec3 cameraPosition,uLight,uMist,uRim,uTint,uEdge;
uniform float uOpacity,uFresnel,uStreak,uSoftSpan,uDay,uLamps,uTime;
out vec4 result;
void main(){
  vec3 n=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
  vec3 eye=normalize(cameraPosition-vWorld);
  float ndv=clamp(abs(dot(n,eye)),0.,1.);
  float fres=pow(1.-ndv,uFresnel);
  vec3 halfDir=normalize(eye+uLight);
  float spec=smoothstep(.86,.94,dot(n,halfDir))*1.15+pow(max(dot(n,halfDir),0.),42.)*.55;
  // Diagonal anime specular band gliding softly across the curved visor/windshield.
  float diag=vUv.x*1.35+vUv.y*.75-sin(uTime*.35)*.06;
  float gloss=(smoothstep(.44,.52,diag)-smoothstep(.56,.64,diag))*.72
             +(smoothstep(.69,.73,diag)-smoothstep(.75,.79,diag))*.38;
  vec3 env=mix(uTint,uEdge,.35+.55*fres)+uMist*.24+uRim*(.16+.24*fres);
  vec3 c=env*(.65+.45*uDay+.35*uLamps)+uEdge*(spec+gloss*uStreak);
  float a=clamp(uOpacity+.52*fres+gloss*uStreak*.38+spec*.28,0.,.88)*softVisibility(uSoftSpan);
  result=vec4(clamp(c,0.,6.),a);
}`,{...t,uTint:de(new Mo(e)),uEdge:de(new Mo(c)),uOpacity:de(n),uFresnel:de(o),uStreak:de(r),uSoftSpan:de(s)},{transparent:!0,depthWrite:!1,depthTest:!1,side:Yt})}function cr(t,{color:e="#d8fff5",intensity:c=0,softSpan:n=.28}={}){return rt($o,Ye+$t+`
in vec2 vUv;in vec3 vWorld,vNormal,vLocal;
uniform vec3 cameraPosition,uColor;
uniform float uIntensity,uFog,uRain,uSnow,uSoftSpan;
out vec4 result;
void main(){
  if(uIntensity<=.001) discard;
  vec3 n=normalize(vNormal);
  vec3 eye=normalize(cameraPosition-vWorld);
  float edge=pow(clamp(abs(dot(n,eye)),0.,1.),1.75);
  float along=smoothstep(0.,.075,vUv.y)*pow(clamp(1.-vUv.y,0.,1.),1.85);
  float medium=1.+uFog*1.35+uRain*.42+uSnow*.55;
  float alpha=clamp(edge*along*uIntensity*medium*.32,0.,1.)*softVisibility(uSoftSpan);
  if(alpha<=.0005) discard;
  result=vec4(clamp(uColor*1.55,0.,6.),alpha);
}`,{...t,uColor:de(new Mo(e)),uIntensity:de(c),uSoftSpan:de(n)},{transparent:!0,depthWrite:!1,depthTest:!1,blending:Do,side:Yt})}function ws(t,{color:e="#22ffd8",intensity:c=.5,falloff:n=4.2,softSpan:o=.04}={}){return rt($o,Ye+$t+`
in vec2 vUv;in vec3 vWorld,vNormal,vLocal;
uniform vec3 uColor;
uniform float uIntensity,uFalloff,uSoftSpan,uWet,uFog;
out vec4 result;
void main(){
  if(uIntensity<=.001) discard;
  vec2 p=vUv*2.-1.;
  float r2=dot(p,p);
  if(r2>=1.) discard;
  float glow=exp(-r2*uFalloff)*(1.-smoothstep(.18,1.,sqrt(r2)));
  float wetBoost=1.+uWet*.82+uFog*.25;
  float a=clamp(glow*uIntensity*wetBoost,0.,1.)*softVisibility(uSoftSpan);
  result=vec4(clamp(uColor*1.55,0.,6.),a);
}`,{...t,uColor:de(new Mo(e)),uIntensity:de(c),uFalloff:de(n),uSoftSpan:de(o)},{transparent:!0,depthWrite:!1,depthTest:!1,blending:Do,side:Yt})}function cc(t,e=0){return rt(Ye+`
in vec3 position,normal;in vec2 uv;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
uniform float uTime,uTurbo,uIntensity,uPhase,uOverdrive;
out vec2 vUv;out vec3 vWorld,vNormal;
void main(){
  vUv=uv;
  float tip=uv.y;
  float freq=22.+16.*uTurbo;
  float sway=(.018+.052*uTurbo)*tip*tip;
  float flutter=1.+.16*sin(tip*13.-uTime*freq+uPhase)+.08*cos(tip*25.-uTime*(freq*1.4)-uPhase);
  vec3 pos=position;
  // Periodic necks stay anchored to the nozzle as the pulse moves through the jet.
  float stage=smoothstep(0.,.38,uOverdrive);
  float cell=tip*(4.+2.*uOverdrive);
  pos.xy*=1.-stage*.48*(1.-abs(fract(cell)-.5)*2.);
  flutter+=stage*.075*sin(43.*tip-uTime*78.+uPhase);
  pos.x=pos.x*flutter+sin(tip*10.-uTime*freq+uPhase)*sway;
  pos.y=pos.y*flutter+cos(tip*12.-uTime*(freq*1.15)+uPhase)*sway*.85;
  vec4 w=modelMatrix*vec4(pos,1.);
  vWorld=w.xyz;
  vNormal=normalize(transpose(inverse(mat3(modelMatrix)))*normal);
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Ye+$t+`
in vec2 vUv;in vec3 vWorld,vNormal;
uniform vec3 cameraPosition;
uniform float uTime,uTurbo,uIntensity,uPhase,uOverdrive,uOverdrivePulse;
out vec4 result;
void main(){
  if(uIntensity<=.01) discard;
  float t=vUv.y;
  vec3 n=normalize(vNormal);
  vec3 eye=normalize(cameraPosition-vWorld);
  float body=pow(clamp(abs(dot(n,eye)),0.,1.),.65);
  float pulse=.84+.16*sin(uTime*(26.+18.*uTurbo)-t*14.+uPhase);
  float streak=.72+.28*sin(vUv.x*18.84956+sin(t*11.-uTime*29.+uPhase)*1.8);
  float tongue=smoothstep(0.,.06,t)*pow(clamp(1.-t,0.,1.),1.25-.35*uTurbo);
  float coreMask=(1.-smoothstep(.04,.65,t))*pow(body,1.3);
  vec3 outerCol=mix(vec3(.04,1.35,1.15),vec3(.12,2.45,2.15),uTurbo);
  vec3 coreCol=vec3(2.3,3.7,4.5);
  float stage=smoothstep(0.,.38,uOverdrive);
  float cell=t*(4.+2.*uOverdrive);
  float throat=abs(fract(cell)-.5);
  float ring=1.-smoothstep(.024,.095,throat);
  float arc=.5+.5*cos(6.2831853*cell+vUv.x*6.2831853);
  outerCol=mix(outerCol,mix(vec3(.09,2.3,3.45),vec3(1.26,.16,3.6),arc),stage);
  coreCol=mix(coreCol,vec3(5.1,5.4,5.7),stage);
  coreMask=max(coreMask,stage*max(ring,.68*body*(1.-t)));
  pulse+=stage*(.12+.11*sin(uTime*84.-t*24.+uPhase)+.5*ring);
  tongue*=1.+stage*(t+.36*ring);
  vec3 col=mix(outerCol,coreCol,coreMask)*pulse*streak*(.78+1.15*uIntensity);
  col+=vec3(2.7,1.75,.48)*uOverdrivePulse;
  float alpha=clamp(body*tongue*(.48+.48*uIntensity)*streak,0.,1.)*softVisibility(.08);
  if(alpha<=.001) discard;
  result=vec4(clamp(col,0.,9.),alpha);
}`,{...t,uTurbo:de(0),uIntensity:de(.4),uPhase:de(e)},{transparent:!0,depthWrite:!1,depthTest:!1,blending:Do,side:Yt})}const $n=Ye+`
in vec2 vUv;
layout(location=0) out vec4 result;
uniform sampler2D tInput;
uniform vec2 uPixel;
`,lc=$n+`
uniform sampler2D tAux,tSceneDepth;
uniform mat4 uInvProj,uProj,uView;
uniform vec2 uClip;
uniform float uTime,uFlash;
uniform vec3 uRim;
float zAt(vec2 q){
  return uClip.x*uClip.y/(uClip.y-textureLod(tSceneDepth,q,0.0).r*(uClip.y-uClip.x));
}
vec3 reflection(vec3 p,vec3 n){
  vec3 ray=reflect(normalize(p),n);
  float fres=.085+.40*pow(max(0.,1.-abs(dot(n,normalize(p)))),3.);
  float wave=.44*sin(p.z*1.7+uTime*1.45)+.21*cos(p.z*3.4-p.x*.52-uTime);
  vec2 ripple=uPixel*vec2(wave,0.)*(1.-smoothstep(4.,62.,-p.z));
  float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float travel=.08+.14*ign, prev=travel;
  vec3 mirror=uRim*.64;
  for(int i=0;i<28;i++){
    prev=travel; travel+=.13+travel*.175;
    vec3 v=p+ray*travel;
    vec4 clip=uProj*vec4(v,1.);
    if(clip.w<=0.)break;
    vec2 uv=.5+.5*clip.xy/clip.w;
    if(any(lessThan(uv,vec2(.002)))||any(greaterThan(uv,vec2(.998))))break;
    float depth=zAt(uv),behind=-v.z-depth;
    if(behind>=0. && textureLod(tAux,uv,0.0).g<.02){
      float lo=prev,hi=travel;
      for(int j=0;j<4;j++){
        float m=(lo+hi)*.5;
        vec3 vm=p+ray*m;
        vec4 cm=uProj*vec4(vm,1.);
        vec2 um=.5+.5*cm.xy/cm.w;
        if(-vm.z>zAt(um))hi=m;else lo=m;
      }
      vec4 hit=uProj*vec4(p+ray*hi,1.);
      uv=.5+.5*hit.xy/hit.w+ripple;
      mirror=textureLod(tInput,uv,0.0).rgb*.5;
      for(int k=1;k<=2;k++){
        vec2 stretch=vec2(0.,float(k)*1.8)*uPixel;
        mirror+=.125*(textureLod(tInput,uv+stretch,0.0).rgb+textureLod(tInput,uv-stretch,0.0).rgb);
      }
      break;
    }
    if(depth>uClip.y*.97) mirror=textureLod(tInput,uv+ripple,0.0).rgb;
  }
  return fres*(mirror+uFlash*vec3(.13,.17,.25));
}
void main(){
  vec4 a=textureLod(tAux,vUv,0.0); float d=zAt(vUv);
  vec3 base=textureLod(tInput,vUv,0.0).rgb, c=base;
  vec4 h=uInvProj*vec4(vUv*2.-1.,1.,1.);
  vec3 p=h.xyz*(-d/h.z), up=mat3(uView)*vec3(0.,1.,0.);
  vec3 plane=cross(dFdx(p),dFdy(p));
  plane*=inversesqrt(max(dot(plane,plane),1e-16));
  if(a.g>.02)c+=a.g*reflection(p,dot(plane,up)>.94?plane:up);
  vec3 pigment=base; float edge=0., closest=d;
  const vec2 axis[4]=vec2[4](vec2(1,0),vec2(-1,0),vec2(0,1),vec2(0,-1));
  for(int k=0;k<4;k++){
    vec2 uv=vUv+axis[k]*uPixel*1.17;
    float id=textureLod(tAux,uv,0.0).r, other=zAt(uv);
    bool split=abs(id-a.r)>.025 || abs(d-other)>max(.075,.035*d);
    if(!split)continue;
    if(a.r>.02 && d<=other+.025)edge=1.;
    if(id>.02 && other<=closest+.007){
      pigment=textureLod(tInput,uv,0.0).rgb;closest=other;edge=1.;
    }
  }
  vec3 ink=min(pigment,vec3(.85))*vec3(.24,.19,.17)+vec3(.026,.012,.009);
  result=vec4(mix(max(c,vec3(0.)),ink,edge*.92),1.);
}`,uc=$n+`
uniform float uExtract;
vec3 tap(vec2 p){
  vec3 c=textureLod(tInput,p,0.0).rgb;
  if(!(all(greaterThanEqual(c,vec3(-1e6))) && all(lessThanEqual(c,vec3(1e6)))))return vec3(0.);
  c=clamp(c,0.,32.);
  if(uExtract>.5){
    float b=max(c.r,max(c.g,c.b)), knee=clamp(b-.64,0.,.72);
    c*=max(b-1.,knee*knee/1.44)/max(b,.0001);
  }
  return c;
}
void main(){
  vec2 h=uPixel*.5;
  result=vec4(.25*(tap(vUv+h)+tap(vUv-h)+tap(vUv+vec2(h.x,-h.y))+tap(vUv+vec2(-h.x,h.y))),1.);
}`,fc=$n+`
uniform sampler2D tDetail;
void main(){
  vec3 blur=vec3(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)
    blur+=textureLod(tInput,vUv+vec2(i,j)*uPixel,0.0).rgb*float((2-abs(i))*(2-abs(j)));
  result=vec4(textureLod(tDetail,vUv,0.0).rgb+blur*(.67/16.),1.);
}`,pc=$n+`
uniform sampler2D tAux,tBloom,tSceneDepth;
uniform float uTime,uRainLens,uSpeedNorm,uOverdrive,uOverdrivePulse;
float hash(vec2 p){return fract(sin(dot(p,vec2(49.7,87.3)))*21346.1);}
vec3 slipstream(vec2 radial,float r){
  // Angular bins close at +/- pi. Width in pixels stays legible on narrow screens.
  float angle=(atan(radial.y,radial.x)/6.2831853+.5)*232.;
  float id=floor(angle),seed=hash(vec2(id,4.));
  float phase=fract(uTime*(2.8+2.1*seed)+hash(vec2(id,6.)));
  float head=.28+.61*phase;
  float tail=(head-r)/((.052+.18*seed)*(1.+1.12*uOverdrive));
  float envelope=smoothstep(-.09,.05,tail)*(1.-smoothstep(.08,1.,tail));
  float offset=abs(fract(angle)-.5);
  float pixel=36.925*length(radial.yx*uPixel)/max(r*r,.0001);
  float filament=1.-smoothstep(.009,.032+.72*pixel,offset);
  float goldMask=step(.58,hash(vec2(id,9.)));
  vec3 hue=mix(vec3(.58,.92,1.),mix(vec3(.42,.96,1.),vec3(1.,.78,.28),goldMask),uOverdrive);
  return hue*filament*envelope*smoothstep(.27,.58,r)*smoothstep(.24,.86,seed);
}
void main(){
  vec2 uv=vUv; float glint=0.;
  vec4 aux=textureLod(tAux,vUv,0.0);
  bool hero=aux.a>.5;
  if(!hero && uRainLens>.01){
    vec2 grid=uv*vec2(12.*uPixel.y/uPixel.x,12.);
    grid.y+=uTime*.17;
    vec2 cell=floor(grid);
    vec2 at=vec2(.25+.5*hash(cell),.27+.4*hash(cell+1.));
    float size=hash(cell+7.);
    float radius=.044+.12*size*size;
    vec2 q=(fract(grid)-at)*vec2(1.,mix(.96,.75,size))/radius;
    float r2=dot(q,q);
    if(r2<1. && hash(cell+3.)<.31*uRainLens){
      vec3 normal=vec3(q,sqrt(max(0.,1.-r2)));
      float strength=(1.-smoothstep(.55,1.,r2))*uRainLens;
      uv+=normal.xy*normal.z*.008*strength;
      float lowerArc=exp(-54.*(r2-.57)*(r2-.57))*smoothstep(.04,.64,-q.y);
      float sparkle=pow(max(0.,dot(normal,normalize(vec3(-.38,.46,.80)))),34.);
      glint=(.10*lowerArc+.32*sparkle)*strength;
      if(textureLod(tAux,uv,0.0).a>.5){uv=vUv;glint=0.;}
    }
  }
  vec3 c=textureLod(tInput,uv,0.0).rgb;
  vec2 radial=vUv-vec2(.5,.46);
  float r=length(radial);
  float speed=smoothstep(135./220.,1.,uSpeedNorm)*smoothstep(.17,.58,r);
  if(!hero && speed>.001){
    float w=1.;
    vec2 split=radial*speed*mix(.0044,.0075,uOverdrive);
    float stride=mix(.0165,.024,uOverdrive);
    for(int k=1;k<=7;k++){
      vec2 tap=uv-radial*(float(k)*speed*stride);
      if(max(textureLod(tAux,tap,0.0).a,max(textureLod(tAux,tap+split,0.0).a,textureLod(tAux,tap-split,0.0).a))>.5)continue;
      c+=vec3(textureLod(tInput,tap+split,0.0).r,textureLod(tInput,tap,0.0).g,textureLod(tInput,tap-split,0.0).b);
      w++;
    }
    c/=w;
  }
  // Bloom is already low frequency. Composite it once, outside the 7-tap loop.
  c=max(c+.39*textureLod(tBloom,uv,0.0).rgb+glint,0.);
  if(!hero && r>.27 && uSpeedNorm>158./220.){
    float rush=smoothstep(158./220.,1.,uSpeedNorm);
    float sky=step(.999999,textureLod(tSceneDepth,vUv,0.0).r);
    float visibility=aux.r>.02?.08:mix(1.,.28,aux.b*(1.-sky));
    c+=slipstream(radial,r)*rush*visibility*(.67+.68*uOverdrive);
  }
  if(!hero && uOverdrivePulse>.001){
    vec2 p=abs(vUv*2.-1.);
    float rim=pow(dot(p*p*p,p*p*p),1./6.);
    float wave=abs(rim-(1.09-.31*uOverdrivePulse));
    float halo=.24*exp(-wave*48.)+.12*smoothstep(.76,1.,rim);
    vec3 tint=mix(vec3(.08,.85,1.),vec3(1.,.68,.14),smoothstep(.13,.92,p.y));
    c+=tint*halo*uOverdrivePulse;
  }
  c=clamp(c,vec3(0.),vec3(64.));
  c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  c*=1.-.13*smoothstep(.16,.72,r);
  c=mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c));
  float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  result=vec4(c+(ign-.5)/255.,1.);
}`,dc=$n+`
vec3 sampleColor(vec2 q){return textureLod(tInput,q,0.0).rgb;}
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
void main(){
  vec3 c=sampleColor(vUv);
  float m=luma(c);
  vec2 h=uPixel;
  float a=luma(sampleColor(vUv-h)), b=luma(sampleColor(vUv+vec2(h.x,-h.y)));
  float d=luma(sampleColor(vUv+vec2(-h.x,h.y))),e=luma(sampleColor(vUv+h));
  float lo=min(m,min(min(a,b),min(d,e))),hi=max(m,max(max(a,b),max(d,e)));
  if(hi-lo>max(.035,.11*hi)){
    vec2 dir=vec2(d+e-a-b,a+d-b-e);
    dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+.025),-5.,5.)*h;
    vec3 narrow=.5*(sampleColor(vUv-dir/6.)+sampleColor(vUv+dir/6.));
    vec3 wide=.5*narrow+.25*(sampleColor(vUv-dir*.5)+sampleColor(vUv+dir*.5));
    c=mix(c,(luma(wide)<lo||luma(wide)>hi)?narrow:wide,.86);
  }
  result=vec4(c,1.);
}`;function Gr(){const t=new Gt;return t.setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3)),t}function mc(t,e){const c=t.getContext(),n=!!(c.getExtension("EXT_color_buffer_float")||c.getExtension("EXT_color_buffer_half_float")),o=n?zi:us,r=(_=o)=>new xs(1,1,{type:_,depthBuffer:!1}),s=new xs(1,1,{count:2,type:o,format:Ar}),l=s.textures[1];l.type=us,l.minFilter=l.magFilter=s0;const a=(_=1,T=1)=>{const V=new Ci(_,T,Fi);return V.format=Li,V.internalFormat="DEPTH_COMPONENT24",V};s.depthTexture=a();const u=r(),p=r(us),m=Array.from({length:5},()=>r()),f=Array.from({length:4},()=>r()),y=2048,b=new xs(y,y,{depthTexture:a(y,y),minFilter:s0,magFilter:s0}),A=new Pi(-30,30,44,-34,1,180),h=new ie,M=new ie,q=e.uLight.value;A.position.copy(q),A.lookAt(h),A.layers.set(1),A.updateMatrixWorld();const S=new ie().setFromMatrixColumn(A.matrixWorld,0),P=new ie().setFromMatrixColumn(A.matrixWorld,1),L=(A.right-A.left)/b.width,G=(A.top-A.bottom)/b.height;function z(_){M.copy(_).add(e.uOriginOffset.value),M.z-=10;const T=M.dot(S),V=M.dot(P);M.addScaledVector(S,Math.floor(T/L)*L-T).addScaledVector(P,Math.floor(V/G)*G-V),A.position.copy(M).sub(e.uOriginOffset.value).addScaledVector(q,80),A.updateMatrixWorld(),e.uShadowMatrix.value.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)}const k=rt(Ye+`in vec3 position;uniform mat4 modelViewMatrix,projectionMatrix;
    void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Ye+"out vec4 result;void main(){result=vec4(1.);}",{},{colorWrite:!1,side:Yt});e.tSceneDepth.value=s.depthTexture,e.tShadow.value=b.depthTexture;const C={...e,tInput:de(null),tAux:de(l),tDetail:de(null),tBloom:de(f[0].texture),uProj:de(new uo),uView:de(new uo),uInvProj:de(new uo),uPainterlyEnabled:de(0),uExtract:de(0),uRainLens:e.uRain,uPixel:de(new st)},I=[lc,uc,fc,pc,dc].map(_=>rt(h0,_,C,{depthTest:!1,depthWrite:!1})),W=new ut(Gr(),I[0]),X=new As,ce=new Sr;W.frustumCulled=!1,X.add(W),t.autoClear=!1,t.info.autoReset=!1;const E=(_,T,V)=>{C.tInput.value=T.texture,C.uPixel.value.set(1/T.width,1/T.height),W.material=I[_],t.setRenderTarget(V),t.render(X,ce)};let H=!1,w=!1,D=null,se=null;function re(_,T){if(s.setSize(_,T),u.setSize(_,T),p.setSize(_,T),e.uResolution.value.set(_,T),m.forEach((V,d)=>{_=Math.max(1,Math.ceil(_/2)),T=Math.max(1,Math.ceil(T/2)),V.setSize(_,T),f[d]?.setSize(_,T)}),t.setRenderTarget(s),w=c.checkFramebufferStatus(c.FRAMEBUFFER)===c.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),!w)throw new Error("主 MRT 帧缓冲不完整")}return{resize:re,get mrtActive(){return w},rt0Type:n?"RGBA16F":"RGBA8",render(_,T,V,d=h){t.info.reset(),(!H||e.uDay.value>.001)&&(z(d),t.setRenderTarget(b),t.clear(),_.overrideMaterial=k,t.render(_,A),_.overrideMaterial=null,H=!0),t.setRenderTarget(s),t.clear(),t.render(_,V),C.uProj.value.copy(V.projectionMatrix),C.uInvProj.value.copy(V.projectionMatrixInverse),C.uView.value.copy(V.matrixWorldInverse),E(0,s,u),t.render(T,V);for(let N=0;N<5;N++)C.uExtract.value=+(N===0),E(1,N===0?u:m[N-1],m[N]);for(let N=3;N>=0;N--)C.tDetail.value=m[N].texture,E(2,N===3?m[4]:f[N+1],f[N]);E(3,u,p),E(4,p,null)},checkNonFinite(){D||(D=r(us),se=rt(h0,$n+`uniform sampler2D tScene;
          bool bad(vec4 v){return !(all(greaterThanEqual(v,vec4(-1e6))) && all(lessThanEqual(v,vec4(1e6))));}
          void main(){result=vec4(float(bad(textureLod(tInput,vUv,0.0))||bad(textureLod(tScene,vUv,0.0))),0.,0.,1.);}`,{tInput:de(u.texture),tScene:de(s.texture)},{depthWrite:!1,depthTest:!1})),D.setSize(s.width,s.height);const _=t.info.render,T=_.calls,V=_.triangles;W.material=se,t.setRenderTarget(D),t.render(X,ce);const d=new Uint8Array(D.width*D.height*4);c.readPixels(0,0,D.width,D.height,c.RGBA,c.UNSIGNED_BYTE,d),t.setRenderTarget(null),_.calls=T,_.triangles=V;for(let N=0;N<d.length;N+=4)if(d[N])return!0;return!1},dispose(){D?.dispose(),se?.dispose();for(const _ of[s,u,p,b,...m,...f])_.dispose();W.geometry.dispose(),k.dispose(),I.forEach(_=>_.dispose())}}}function hc(t){return()=>{let e=t=t+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function S0(t,e=t){const c=document.createElement("canvas");return c.width=t,c.height=e,c.getContext("2d",{willReadFrequently:!0})}function Ir(t,e,c){const n=new Ri(t,e,e,Ar);return n.wrapS=n.wrapT=Pr,n.magFilter=Vi,n.minFilter=Gi,n.generateMipmaps=!0,n.anisotropy=c,n.needsUpdate=!0,n}function vc(t,e){const n=S0(512),o=n.createImageData(512,512);for(let a=0;a<o.data.length;a+=4){const u=82+78*t()+32*t();o.data.fill(u,a,a+3),o.data[a+3]=255}n.putImageData(o,0,0),n.strokeStyle="rgba(36,36,36,.60)",n.lineCap="round";for(let a=0;a<38;a++){let u=t()*512,p=t()*512,m=t()*Math.PI*2;const f=new Path2D;f.moveTo(u,p);for(let y=0;y<8;y++)m+=(t()-.5)*1.35,u+=Math.cos(m)*5,p+=Math.sin(m)*5,f.lineTo(u,p);n.lineWidth=.6+t();for(const y of[-512,0,512])for(const b of[-512,0,512])n.setTransform(1,0,0,1,y,b),n.stroke(f)}const r=n.getImageData(0,0,512,512).data,s=new Uint8Array(512*512*4),l=(a,u)=>r[4*((a&511)+(u&511)*512)];for(let a=0;a<512;a++)for(let u=0;u<512;u++){const p=l(u-1,a-1),m=l(u+1,a-1),f=l(u-1,a+1),y=l(u+1,a+1),b=(p+2*l(u-1,a)+f-m-2*l(u+1,a)-y)/440,A=(p+2*l(u,a-1)+m-f-2*l(u,a+1)-y)/440,h=1/Math.hypot(b,A,1),M=4*(u+a*512);s[M]=128+127*b*h,s[M+1]=128+127*A*h,s[M+2]=128+127*h,s[M+3]=l(u,a)}return Ir(s,512,e)}function gc(t,e){const n=new Uint8Array(262144),o=[3,7,15].map(a=>Float32Array.from({length:a*a},t)),r=a=>a*a*(3-2*a),s=(a,u,p)=>a+(u-a)*p;function l(a,u,p){const m=Math.sqrt(a.length);u*=m/256,p*=m/256;const f=Math.floor(u),y=Math.floor(p),b=r(u-f),A=r(p-y),h=(M,q)=>a[M%m+m*(q%m)];return s(s(h(f,y),h(f+1,y),b),s(h(f,y+1),h(f+1,y+1),b),A)}for(let a=0;a<256;a++)for(let u=0;u<256;u++){const p=.58*l(o[0],u,a)+.3*l(o[1],u,a)+.12*l(o[2],u,a),m=(a*256+u)*4;n.fill(Math.round(255*r(Math.max(0,Math.min(1,(p-.32)/.36)))),m,m+3),n[m+3]=255}return Ir(n,256,e)}const yc=[["G9","云江跨桥","云江斜拉桥","YUNJIANG BRIDGE","横风注意"],["C1","环城高架","西岸观景环道","WEST BANK LOOP","观景环道"],["S2","滨江快线","滨江大道","RIVERSIDE DRIVE","限速 220"],["G9","云江跨桥","云江东岸","YUNJIANG EAST","保持车距"],["C1","环城高架","海棠湾","HAITANG BAY","雨路慢行"],["S2","滨江快线","星港枢纽","STARPORT JUNCTION","平稳并线"]];function xc(t,e=1){const[c,n,o,r,s]=t,l=S0(1024,256),a=c==="S2";l.fillStyle=a?"#173a58":"#144e43",l.fillRect(0,0,1024,256);for(const m of[5,12])l.strokeStyle=m===5?"#ebf3de":"#a7c9b7",l.lineWidth=m===5?4:1,l.strokeRect(m,m,1024-2*m,256-2*m);const u=(m,f,y,b,A,h="500")=>{l.font=`${h} ${b}px "Microsoft YaHei",system-ui,sans-serif`,l.fillStyle=A,l.fillText(m,f,y)};l.fillStyle="#edf2d8",l.fillRect(33,28,76,40),u(c,42,60,32,"#194e44","700"),u(n,126,60,27,"#dbe7ce"),u(o,34,146,68,"#fffce8","700"),u(r,38,183,23,"#d8e8cd","600"),l.fillStyle="#102e31",l.fillRect(688,31,303,151);for(let m=37;m<180;m+=8)for(let f=695;f<988;f+=8)l.fillStyle="#285052",l.fillRect(f,m,2,2);u("ROAD  /  STATUS",709,66,20,"#94cdb5"),u(s,704,139,46,a?"#9cefc5":"#ffcc82","700"),l.strokeStyle="#f5f2db",l.lineWidth=7;for(const m of[128,384,640,896])l.beginPath(),l.moveTo(m,197),l.lineTo(m,230),l.moveTo(m-14,216),l.lineTo(m,230),l.lineTo(m+14,216),l.stroke();const p=new kr(l.canvas);return p.colorSpace=zr,p.anisotropy=e,p}function bc(t){const e=hc(7518745),c=Math.min(8,t.capabilities.getMaxAnisotropy()),n=vc(e,c),o=gc(e,c),r=yc.map(s=>xc(s,c));return{normal:n,puddle:o,signs:r,dispose(){for(const s of[n,o,...r])s.dispose()}}}const ds="#10282a",Pa="#36c7a3",ks="#f3b764",lr="#e96052",Oo="#f8f1dc",ms="#16243d",wc=[["云端环线","SKYLOOP",ds,Oo,Pa],["滨江美术馆","RIVERSIDE ART",Oo,ms,lr],["翠影电工","EMERALD TECH",ms,Pa,Oo],["星港观景台","STARPORT",ms,Oo,ks],["青鸟珈琲","AOI COFFEE",ds,Oo,ks],["夜航书店","NIGHT BOOKS",ms,Oo,Pa],["海棠酒店","HAITANG",Oo,ds,lr],["云江气象","YUNJIANG",ds,Pa,Oo]];function Mc(t,e,c,n){const o=Math.PI;function r(l,a,u,p,m=0,f=2*o,y=6){t.beginPath(),t.arc(a,u,p,m,f),y?(t.strokeStyle=l,t.lineWidth=y,t.stroke()):(t.fillStyle=l,t.fill())}function s(l,a,...u){t.beginPath(),t.moveTo(u[0],u[1]);for(let p=2;p<u.length;p+=2)t.lineTo(u[p],u[p+1]);t.strokeStyle=l,t.lineWidth=a,t.stroke()}switch(t.lineCap="round",t.lineJoin="round",e){case 0:t.rotate(-.48),r(n,-18,0,32,.5*o,1.93*o,10),r(c,18,0,32,-.5*o,.93*o,10),s(n,10,-18,32,18,32),s(c,10,-18,-32,18,-32),r(ks,0,0,6,0,o*2,0);break;case 1:r(n,19,-19,27,0,2*o,0);for(let l=0;l<3;l++)s(c,5,-50,12+l*12,-15,-14+l*12,17,12+l*12,50,12+l*12);break;case 2:for(let l=-1;l<=1;l++)s(l===0?n:c,9,l*30-18,37,l*30+3,0,l*30-3,0,l*30+18,-37);break;case 3:r(n,0,0,44,-.4*o,1.25*o,4),s(c,5,0,-49,9,-9,39,0,9,9,0,49,-9,9,-39,0,-9,-9,0,-49),r(n,-36,-33,6,0,2*o,0);break;case 4:r(n,33,0,13,-o*.5,o*.5),r(c,0,-8,31,0,o),s(c,6,-31,-8,31,-8),s(n,5,-39,35,39,35),s(Pa,7,-23,-43,0,-27,27,-47);break;case 5:r(n,0,-18,26,.1*o,1.6*o),r(ks,19,-31,5,0,2*o,0),s(c,6,-42,0,0,17,42,0,42,24,0,41,-42,24,-42,0),s(c,5,0,17,0,41);break;case 6:for(let l=0;l<5;l++)t.rotate(.4*o),t.beginPath(),t.ellipse(0,-27,13,22,0,0,o*2),t.fillStyle=n,t.fill();r(c,0,0,7,0,o*2,0);break;case 7:r(n,-15,-6,24,o,1.88*o),r(c,20,-15,22,1.02*o,2*o),s(n,6,-48,5,46,5),s(c,6,-34,21,32,21),s(c,6,-4,36,17,36)}}function Tc([t,e,c,n,o],r,s){const l=r>=4,a=l?256:512,u=l?512:256,p=S0(a,u);p.fillStyle=c,p.fillRect(0,0,a,u),p.lineWidth=2,p.strokeStyle=o,p.strokeRect(11,11,a-22,u-22),p.save(),p.translate(l?128:94,l?83:128),Mc(p,r,n,o),p.restore();const m=(y,b,A,h,M,q)=>{p.fillStyle=M,p.font=`600 ${h}px "Microsoft YaHei",system-ui,sans-serif`,p.fillText(y,b,A,q)};if(p.fillStyle=o,l){p.fillRect(97,148,62,4),p.textAlign="center";for(let y=0;y<t.length;y++)m(t[y],128,218+70*y,60,n,85);m(e,128,479,19,c===Oo?n:o,196)}else p.fillRect(178,145,290,3),m(t,176,122,t.length===5?56:66,n,296),m(e,180,188,29,c===Oo?n:o,288);const f=new kr(p.canvas);return f.name=t,f.colorSpace=zr,f.anisotropy=s,f}function Ac(t){const e=Math.min(8,t.capabilities.getMaxAnisotropy()),c=wc.map((n,o)=>Tc(n,o,e));return{billboards:c,dispose(){for(const n of c)n.dispose()}}}const qr=`
float hash(vec2 id){
  vec3 p=fract(id.xyx*vec3(.1231,.1327,.1513));p+=dot(p,p.zxy+24.6);
  return fract((p.x+p.z)*p.y);
}`,Sc=Ye+qr+`
in vec2 vUv;out vec4 atlas;
// Evaluate all four corners of one slice together. Only the bake pays for octaves.
vec4 corners(vec3 i){
  vec4 h=fract(dot(i,vec3(.1873,.3179,.4731))+vec4(0.,.1873,.3179,.5052));
  h=h*(29.4+h*13.7);
  return fract(h*(h+7.15));
}
float noise3(vec3 p){
  vec3 i=floor(p),t=fract(p);
  t=t*t*(3.-2.*t);
  vec4 q=mix(corners(i),corners(i+vec3(0,0,1)),t.z);
  vec2 v=mix(q.xz,q.yw,t.x);
  return mix(v.x,v.y,t.y);
}
vec3 octave(vec3 p){
  return vec3(.8*p.z-.6*p.y,.6*p.z+.8*p.y,-p.x)*2.06+vec3(3.1,6.7,1.3);
}
float fbm(vec3 p){
  float n=0.,w=.52;
  for(int j=0;j<5;j++){
    n+=w*noise3(p);
    p=octave(p);w*=.5;
  }
  return n;
}
float lobes(vec3 p){
  float n=0.,w=.54;
  for(int j=0;j<5;j++){
    float ridge=1.-abs(2.*noise3(p)-1.);
    n+=w*ridge*ridge;
    p=octave(p);w*=.48;
  }
  return n;
}
float harbour(float az,float lat,vec3 dir){
  if(lat>.32)return 0.;
  vec3 coast=vec3(dir.x,0.,dir.z);
  float hill=.024+.19*fbm(coast*4.3)+.043*lobes(coast*12.);
  float city=.23*(1.-smoothstep(hill-.005,hill+.005,lat));
  // Periodic lots of different widths. The tall tier has terraces, sloped
  // crowns, observation decks and occasional needles above the lower quays.
  for(int j=0;j<3;j++){
    float layer=float(j),count=209.-layer*64.;
    float a=az*count+layer*.37;
    vec2 id=vec2(mod(floor(a),count),34.+layer);
    float seed=hash(id),kind=hash(id+12.);
    float x=abs(fract(a)-.5+(hash(id+3.)-.5)*.13);
    float width=.23+.26*hash(id+5.);
    float h=.027+(.062+.027*layer)*seed*seed+.014*hash(id+8.);
    float top=h*(1.-.29*step(width*.72,x));
    if(kind>.82){
      top+=.037*(1.-smoothstep(0.,width,x));
      top+=.046*(1.-smoothstep(.015,.13,x));
    }else if(kind>.59){
      top+=.022*step(x,width*.37)+.012*step(x,width*.59);
    }else if(kind<.12){
      top=h*.61+.087*step(x,.13)+.026*step(x,.053);
      if(abs(lat-h*.61-.062)<.009 && x<width*.71)top+=.08;
    }
    float cover=(1.-smoothstep(top-.002,top+.002,lat))*(1.-smoothstep(width-.033,width+.025,x));
    city=max(city,cover*(.44+.23*layer+.09*hash(id+9.)));
  }
  return city;
}
void main(){
  float lon=(vUv.x-.5)*6.2831853,lat=(vUv.y-.5)*3.14159265;
  if(lat<-.06){atlas=vec4(0.,0.,0.,1.);return;}
  vec3 dir=vec3(cos(lon)*cos(lat),sin(lat),sin(lon)*cos(lat));
  vec3 p=dir*4.1+vec3(2.1,7.2,5.8);
  vec3 warp=vec3(fbm(p),fbm(p.zxy+6.),fbm(p.yzx-5.))-.5;
  vec3 q=p+1.27*warp;
  float mass=fbm(q*1.18),detail=lobes(q*2.43);
  float base=.071+.054*noise3(vec3(p.x,1.,p.z))+.009*warp.x;
  float height=dir.y-base;
  float profile=.42+.41*max(height,0.)+.32*smoothstep(.43,.85,dir.y);
  float body=mass+.34*(detail-.47)-profile;
  float cumulus=smoothstep(-.027,.035,body)*smoothstep(-.009,.015,height);
  float silk=fbm(dir*vec3(9.,38.,4.)+warp*2.4);
  float cirrus=.31*smoothstep(.43,.78,dir.y)*smoothstep(.48,.76,silk);
  float storm=smoothstep(-.045,.055,dir.y)*smoothstep(.18,.58,mass+.21*detail);
  // Compare the relief to two windward samples: a broad self-shadow and a lit rim.
  vec3 sunward=vec3(.34,.65,-.69);
  float shade=fbm(q*1.18+sunward*.41)-mass;
  float lip=detail-lobes(q*2.43+sunward*.32);
  float light=.24+.52*smoothstep(-.04,.32,height)+.22*detail-1.56*shade+.57*lip;
  light+=.18*(1.-smoothstep(.0,.075,abs(body)))*smoothstep(.03,.13,height);
  atlas=vec4(storm,clamp(light,0.,1.),max(cumulus,cirrus),harbour(vUv.x,lat,dir));
}`;function kc(t){const e=new xs(2048,1024,{depthBuffer:!1});e.texture.wrapS=Pr;const c=rt(h0,Sc,{},{depthTest:!1,depthWrite:!1}),n=new ut(Gr(),c);n.frustumCulled=!1;const o=new As;o.add(n);const r=t.getRenderTarget();return t.setRenderTarget(e),t.render(o,new Sr),t.setRenderTarget(r),n.geometry.dispose(),c.dispose(),e}const zc=Ye+`
in vec3 position;
uniform mat4 viewMatrix,projectionMatrix;
out vec3 vDir;
void main(){
  vDir=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=p.xyww;
}`,Pc=Ye+Lr+qr+Rr+Vr+`
in vec3 vDir;
uniform vec3 uFlashDir;
uniform float uClouds,uCloudBright,uMoon,uHaze,uFlash;
float wing(vec2 p){
  float a=abs(p.x);
  return (1.-smoothstep(.04,.18,abs(p.y-a*.54+1.15*a*a)))*(1.-smoothstep(.50,.86,a));
}
void main(){
  vec3 dir=normalize(vDir);
  vec2 uv=skyUV(dir);
  // Displace only the weather channels. The harbour stays fixed in world azimuth.
  vec2 curl=sin(dir.xy*29.+dir.z*18.+uTime*vec2(.31,-.23));
  vec2 drift=vec2(.00062*uTime,0.)+curl*vec2(.00064,.0011)*(1.-abs(dir.y));
  vec3 bank=textureLod(tAtlas,uv+drift,0.0).rgb;
  float y=max(dir.y,0.);
  vec3 sky=clearSky(dir);
  vec3 solar=normalize(mix(uLight,vec3(-.23,.12,-1.),max(uHaze,uSunset)));
  float distSun=length(dir-solar);
  sky+=vec3(1.,.80,.46)*(uDay*(3.6*(1.-smoothstep(.024,.028,distSun))+.45*exp(-distSun*12.))
    +uHaze*(.23*exp(-distSun*10.)+.19*(1.-smoothstep(.02,.055,distSun))));
  vec3 lunar=normalize(vec3(.21,.30,-1.));
  float moon=(1.-smoothstep(.031,.034,length(dir-lunar)))*smoothstep(.027,.031,length(dir-normalize(lunar+vec3(.012,.009,0.))));
  vec2 star=uv*vec2(430.,111.);
  float dotStar=(1.-smoothstep(.025,.15,length(fract(star)-.5)))*step(.964,hash(floor(star)));
  sky+=uMoon*vec3(.64,.82,1.)*(moon*2.8+dotStar*(.47+.24*sin(uTime*1.5+floor(star.x)))*smoothstep(.04,.32,y));
  vec3 silver=mix(uMid*.53+vec3(.008),uRim*.98+vec3(.02),bank.g);
  vec3 fairCloud=mix(vec3(.22,.31,.58),vec3(.69,.83,1.06),smoothstep(.12,.61,bank.g));
  fairCloud=mix(fairCloud,vec3(1.86,1.68,1.37),smoothstep(.52,.94,bank.g));
  silver=mix(silver,fairCloud,uCloudBright);
  silver=mix(silver,mix(vec3(.27,.16,.34),vec3(1.76,.68,.23),bank.g),uSunset*.64);
  float veil=mix(bank.r*clamp(.15+uClouds*1.48,0.,1.),bank.b*.97,uCloudBright);
  sky=mix(sky,silver,veil);
  float edge=4.*veil*(1.-veil);
  float mie=.083/(.116+distSun*distSun);
  vec3 halo=mix(vec3(1.,.94,.80),vec3(1.,.52,.17),uSunset);
  sky+=halo*(edge*1.85+veil*bank.g*.34)*mie*max(uDay,uSunset);
  sky+=vec3(.52,.67,.94)*uFlash*exp(-length(dir-uFlashDir)*3.6)*(.25+bank.r*(1.85-.78*bank.g));
  sky=harbourLight(sky,dir,uv);
  for(int bird=0;bird<4;bird++){
    float k=float(bird),az=.415+.012*k+.004*sin(2.2*k)+.015*sin(uTime*.12);
    float altitude=.595+.009*k+.004*sin(k*2.+uTime*.8);
    vec2 q=vec2((fract(uv.x-az+.5)-.5)*157.,(uv.y-altitude)*117.);
    q.y+=abs(q.x)*sin(uTime*3.2+k)*.38;
    sky=mix(sky,uTop*.4,uMoon*.84*wing(q));
  }
  pc_fragColor=vec4(sky,1.);gAux=vec4(0.,0.,1.,0.);
}`,Cc=Ye+`
in vec3 position;in vec4 seed;
uniform mat4 viewMatrix,projectionMatrix;
uniform vec3 cameraPosition,uTravel,uRainPhase,uMistPhase;
uniform float uDeckY;
uniform float uKind,uTime,uWind,uSpeedNorm,uAmount;
out vec2 vQuad;out float vOpacity,vVariant;
void main(){
  float s=seed.w, t=uTime;
  vec3 box=vec3(44.,23.,61.);
  vec3 velocity=uTravel;
  vec2 size=vec2(.013,.39+.39*s);
  float tilt=.25+uWind*1.6;
  vOpacity=.33;vVariant=s;
  if(uKind>.5 && uKind<1.5){
    velocity*=vec3(.51,.16,.40);velocity.x+=sin(t*(.8+s)+s*43.)*1.3;
    size=vec2(.027+.042*s)*vec2(.38+.62*abs(cos(t*2.+s*18.)),1.);
    tilt=sin(t+s*19.);vOpacity=.84;
  } else if(uKind>1.5 && uKind<2.5){
    velocity*=vec3(1.75,.03,.8);size=vec2(.018,1.8+s*1.4);tilt=5.;vOpacity=.28;
  } else if(uKind>2.5 && uKind<3.5){
    velocity*=vec3(.8,.09,.26);size=vec2(.053,.11)*(.4+s);
    tilt=4.*sin(t*3.+s*34.);vOpacity=.87;
  } else if(uKind>3.5){
    box=vec3(84.,5.,85.);velocity*=vec3(.21,0.,.10);
    size=uKind>4.5?vec2(2.+s*3.,.14):vec2(7.+s*6.,.9+s);
    tilt=0.;vOpacity=uKind>4.5?.21:.17;
  }
  vec3 phase=uKind>3.5?uMistPhase:uRainPhase;
  vec3 center=cameraPosition+mod(seed.xyz*box+velocity-cameraPosition-phase+box*.5,box)-box*.5;
  if(uKind>3.5)center.y=uDeckY+(uKind>4.5?.24+s*.42:1.8+seed.y*6.);
  vOpacity*=smoothstep(0.,2.,center.y-uDeckY+1.)*(1.-smoothstep(.78,1.,max(abs(center.x-cameraPosition.x)*2./box.x,abs(center.z-cameraPosition.z)*2./box.z)));
  vec4 eye=viewMatrix*vec4(center,1.);
  vec2 axis=normalize(vec2(tilt,1.));
  if(uKind<.5 || (uKind>1.5 && uKind<2.5)){
    vec3 motion=mat3(viewMatrix)*vec3(tilt,-1.,uSpeedNorm*1.85);
    axis=normalize(motion.xy+vec2(.0001));
  }
  eye.xy+=(axis*position.y*size.y+vec2(axis.y,-axis.x)*position.x*size.x);
  vQuad=position.xy;
  gl_Position=projectionMatrix*eye;
  vOpacity*=smoothstep(s-.05,s+.015,uAmount);
}`,Fc=Ye+$t+`
in vec2 vQuad;in float vOpacity,vVariant;
uniform float uKind,uFlash,uHaze;uniform vec3 uMist;
out vec4 result;
void main(){
  vec2 q=abs(vQuad);float shape=1.-smoothstep(.56,1.,length(q));
  vec3 tint=vec3(.54,.71,.79);
  if(uKind>.5 && uKind<1.5)tint=vec3(.91,1.02,1.13);
  if(uKind>1.5 && uKind<2.5)tint=vec3(.85,.93,.93);
  if(uKind>2.5 && uKind<3.5)tint=mix(vec3(.16,.13,.055),vec3(.52,.36,.21),vVariant);
  if(uKind>3.5){tint=uKind>4.5?vec3(.89,.98,1.04):uMist;shape=pow(max(0.,1.-dot(q,q)),2.);}
  float a=vOpacity*shape*softVisibility(uKind>3.5?1.7:.44);
  if(a<.003)discard;result=vec4(tint*(1.+uFlash*.65),a);
}`;function Lc(t,e,c,n,o){const r=new Cr;r.setAttribute("position",new wt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const s=new Float32Array(n*4);for(let p=0;p<n;p++){for(let m=0;m<3;m++)s[p*4+m]=o();s[p*4+3]=(p+o())/n}r.setAttribute("seed",new Fr(s,4));const l=de(0),a=rt(Cc,Fc,{...e,uKind:de(c),uAmount:l},{transparent:!0,depthTest:!1,depthWrite:!1,side:Yt,forceSinglePass:!0}),u=new ut(r,a);return u.frustumCulled=!1,u.renderOrder=c>3?1:3,t.add(u),p=>{l.value=p,u.visible=p>.002,r.instanceCount=Math.min(n,Math.ceil(n*(p+.05)))}}const Rc=Ye+`
in vec3 position,pathTangent;in vec2 section;
uniform mat4 modelViewMatrix,projectionMatrix;
uniform vec2 uResolution;
out float vAcross;
void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.);
  vec3 t=mat3(modelViewMatrix)*pathTangent;
  // Account for perspective before expanding the shared joint in the camera plane.
  vec2 dir=t.xy+t.z*eye.xy/max(.01,-eye.z);
  vec2 normal=vec2(-dir.y,dir.x)/max(.0001,length(dir));
  float pixelWidth=2.*max(0.,-eye.z)/(projectionMatrix[1][1]*uResolution.y);
  eye.xy+=normal*section.x*max(section.y,1.35*pixelWidth);
  vAcross=section.x;gl_Position=projectionMatrix*eye;
}`,Vc=Ye+$t+`
in float vAcross;uniform float uFlash;out vec4 result;
void main(){
  float r=abs(vAcross),core=1.-smoothstep(.08,.52,r);
  vec3 light=mix(vec3(.56,.93,2.0),vec3(6.8,7.4,8.4),core);
  result=vec4(light,(1.-smoothstep(.36,1.,r))*uFlash*softVisibility(.7));
}`;function Gc(t){const e=[],c=[],n=[],o=[];function r(m,f){const y=e.length/3;for(let b=0;b<m.length;b++){const A=m[Math.max(0,b-1)],h=m[Math.min(m.length-1,b+1)],M=f*(1-.46*b/(m.length-1));for(const q of[-1,1])e.push(...m[b]),c.push(h[0]-A[0],h[1]-A[1],h[2]-A[2]),n.push(q,M);if(b){const q=y+2*b;o.push(q-2,q-1,q,q,q-1,q+1)}}}let s=0,l=43,a=0;const u=[[s,l,a]];for(let m=0;m<18;m++)s+=(t()-.47)*4.8,l-=1.6+t()*1.2,a+=(t()-.5)*2,u.push([s,l,a]),m%4===1&&r([[s,l,a],[s+3,l-1,a+.4],[s+4.7,l-4,a]],.17);r(u,.34);const p=new Gt;return p.setAttribute("position",new wt(e,3)),p.setAttribute("pathTangent",new wt(c,3)),p.setAttribute("section",new wt(n,2)),p.setIndex(o),p}function Ic(t,e,c,n){let o=167043;const r=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),s=kc(t);n.tAtlas.value=s.texture;const l=new ut(new qo(1,48,24),rt(zc,Pc,n,{side:Ii,depthTest:!1,depthWrite:!1}));l.renderOrder=-100,l.frustumCulled=!1,e.add(l);const a=new Ee;c.add(a);const u=de(new ie),p=new ie,m=new ie,f={...n,uTravel:u,uRainPhase:de(p),uMistPhase:de(m)},y=new ie,b=new ie(0,0,-1),A=new ie(1,0,0),h=[2400,1600,170,100,36,94].map((C,I)=>Lc(a,f,I,C,r)),M=rt(Rc,Vc,n,{transparent:!0,depthTest:!1,depthWrite:!1,side:Yt,forceSinglePass:!0,blending:Do}),q=[];for(let C=0;C<3;C++){const I=new ut(Gc(r),M);I.position.set((C-1)*53,0,-98),I.visible=!1,I.renderOrder=2,a.add(I),q.push(I)}let S=1,P=1/0,L=4.2,G=1;function z(C){const I=Math.max(C.thunder,C.typhoon);I<.02&&(P=1/0),n.uFlash.value=P===1/0?0:I*G*Math.max(Math.exp(-P*15),P>=.175?.78*Math.exp(-21*(P-.175)):0);for(let W=0;W<3;W++)q[W].visible=W===S&&n.uFlash.value>.065}function k(C=1,I=1){S=Math.max(0,Math.min(2,Math.trunc(C)||0)),P=0,G=I;const W=q[S];W.position.copy(y).addScaledVector(b,98).addScaledVector(A,(S-1)*53),n.uFlashDir.value.copy(W.position).sub(y),n.uFlashDir.value.y+=32,n.uFlashDir.value.normalize()}return{triggerLightning:k,follow(C,I,W){y.copy(C),b.copy(I),A.copy(W)},recenter(C){y.sub(C);for(const W of q)W.position.sub(C);const I=n.uOriginOffset.value;p.set(I.x%44,I.y%23,I.z%61),m.set(I.x%84,I.y%5,I.z%85)},step(C,I,W){const X=u.value;X.x+=C*(1.5+I.wind*19),X.y-=C*(7.9*I.fallSpeed),X.z+=C*1.6,P+=C,L-=C*(I.thunder+I.typhoon*.28),L<=0&&(k(Math.floor(r()*3),I.thunder>.1?1:.38),L=4.4+r()*7.3),z(I)},present(C){z(C),h[0](C.rain),h[1](C.flakes),h[2](C.typhoon),h[3](C.typhoon),h[4](Math.max(C.hazeBands,C.typhoon*.72)),h[5](C.flakes)},dispose(){n.tAtlas.value=null,e.remove(l),c.remove(a),l.geometry.dispose(),l.material.dispose(),s.dispose(),a.traverse(C=>{C.geometry?.dispose(),C.material&&C.material!==M&&C.material.dispose()}),M.dispose()}}}const oo=Math.PI*2,wo=.34,v0=-.76,wn=.72,Hn=.42,g0=(.88-wo)/Math.cos(Hn),qc=.88,Oc=v0+g0*Math.sin(Hn),vt=(t,e,c)=>Math.min(c,Math.max(e,t)),he=(t,e,c)=>t+(e-t)*c,At=(t,e,c)=>{const n=vt((c-t)/(e-t),0,1);return n*n*(3-2*n)};function xt(t,e=20,c=!0,n=!0){const o=t.length,r=e+1,s=[],l=[],a=[],u=[];for(let d=0;d<o;d++){const N=t[d],O=N.x??0,Q=N.y??0,te=N.z??0,pe=Math.max(.002,N.rx??.1),le=Math.max(.002,N.ry??pe),xe=N.pitch??0,ve=Math.cos(xe),Ge=Math.sin(xe),Se=o>1?d/(o-1):0;u.push([O,Q,te]);for(let we=0;we<=e;we++){const Me=we/e,Te=we===e?0:Me*oo;let Ie=Math.cos(Te)*pe,Ce=Math.sin(Te)*le,je=0;if(N.shape){const Fe=N.shape(Te,Ie,Ce);Ie=Fe[0],Ce=Fe[1],Fe.length>2&&(je=Fe[2])}const gt=Q+Ce*ve-je*Ge,Mt=te+Ce*Ge+je*ve;s.push(O+Ie,gt,Mt),l.push(Me,Se)}}const p=Math.floor((o-1)*.5),m=p*r,f=m+1,y=(p+1)*r,b=s[m*3],A=s[m*3+1],h=s[m*3+2],M=s[f*3],q=s[f*3+1],S=s[f*3+2],P=s[y*3],L=s[y*3+1],G=s[y*3+2],z=P-b,k=L-A,C=G-h,I=M-b,W=q-A,X=S-h,ce=k*X-C*W,E=C*I-z*X,H=z*W-k*I,w=b-u[p][0],D=A-u[p][1],se=h-u[p][2],re=ce*w+E*D+H*se<0;for(let d=0;d<o-1;d++)for(let N=0;N<e;N++){const O=d*r+N,Q=O+1,te=(d+1)*r+N,pe=te+1;re?a.push(O,Q,te,Q,pe,te):a.push(O,te,Q,Q,te,pe)}function _(d,N){const O=s.length/3,Q=u[d],te=u[d===0?1:o-2],pe=(Q[0]-te[0])*N,le=(Q[1]-te[1])*N,xe=(Q[2]-te[2])*N;s.push(Q[0],Q[1],Q[2]),l.push(.5,.5);const ve=d*r;for(let Fe=0;Fe<=e;Fe++){const Ue=(ve+Fe)*3;s.push(s[Ue],s[Ue+1],s[Ue+2]),l.push(.5+.5*Math.cos(Fe/e*oo),.5+.5*Math.sin(Fe/e*oo))}const Ge=s[(O+1)*3]-Q[0],Se=s[(O+1)*3+1]-Q[1],we=s[(O+1)*3+2]-Q[2],Me=s[(O+2)*3]-Q[0],Te=s[(O+2)*3+1]-Q[1],Ie=s[(O+2)*3+2]-Q[2],Ce=Se*Ie-we*Te,je=we*Me-Ge*Ie,gt=Ge*Te-Se*Me,Mt=Ce*pe+je*le+gt*xe<0;for(let Fe=0;Fe<e;Fe++){const Ue=O+1+Fe,Je=O+2+Fe;Mt?a.push(O,Je,Ue):a.push(O,Ue,Je)}}c&&_(0,1),n&&_(o-1,1);const T=new Gt;T.setAttribute("position",new wt(s,3)),T.setAttribute("uv",new wt(l,2)),T.setIndex(a),T.computeVertexNormals();const V=T.attributes.normal;for(let d=0;d<o;d++){const N=d*r,O=N+e,Q=s[N*3]-s[O*3],te=s[N*3+1]-s[O*3+1],pe=s[N*3+2]-s[O*3+2];if(Q*Q+te*te+pe*pe<1e-10){const le=V.getX(N)+V.getX(O),xe=V.getY(N)+V.getY(O),ve=V.getZ(N)+V.getZ(O),Ge=Math.hypot(le,xe,ve);Ge>1e-8&&(V.setXYZ(N,le/Ge,xe/Ge,ve/Ge),V.setXYZ(O,le/Ge,xe/Ge,ve/Ge))}}return T}function _e(t,e,c=20,n=10,o=[!0,!0]){const r=new Ss(t.map(b=>new ie(b[0],b[1],b[2]))),s=r.computeFrenetFrames(c,!1),l=n+1,a=[],u=[],p=[],m=new ie;for(let b=0;b<=c;b++){const A=b/c;r.getPointAt(A,m);const h=s.normals[b],M=s.binormals[b],q=e(A),S=Math.max(.002,Array.isArray(q)?q[0]:q),P=Math.max(.002,Array.isArray(q)?q[1]:q);for(let L=0;L<=n;L++){const G=L/n*oo,z=Math.cos(G)*S,k=Math.sin(G)*P;a.push(m.x+h.x*z+M.x*k,m.y+h.y*z+M.y*k,m.z+h.z*z+M.z*k),u.push(L/n,A)}}for(let b=0;b<c;b++)for(let A=0;A<n;A++){const h=b*l+A,M=h+1,q=(b+1)*l+A,S=q+1;p.push(h,M,q,M,S,q)}const f=(b,A)=>{const h=a.length/3,M=b===0?0:1;r.getPointAt(M,m),a.push(m.x,m.y,m.z),u.push(.5,.5);const q=b*l;for(let S=0;S<=n;S++){const P=(q+S)*3;a.push(a[P],a[P+1],a[P+2]),u.push(.5,.5)}for(let S=0;S<n;S++)A?p.push(h,h+2+S,h+1+S):p.push(h,h+1+S,h+2+S)};o[0]&&f(0,!0),o[1]&&f(c,!1);const y=new Gt;return y.setAttribute("position",new wt(a,3)),y.setAttribute("uv",new wt(u,2)),y.setIndex(p),y.computeVertexNormals(),y}function Ec(t,e=wo,c=.222,n=36){const o=t*.5,r=[new st(c,-o*.78),new st(c+.032,-o*.94),new st(e-.048,-o),new st(e-.018,-o*.84),new st(e-.004,-o*.44),new st(e,0),new st(e-.004,o*.44),new st(e-.018,o*.84),new st(e-.048,o),new st(c+.032,o*.94),new st(c,o*.78)],s=new A0(r,n);return s.rotateZ(Math.PI*.5),s.computeVertexNormals(),s}function Bc(t,e=.224){const c=t*.42,n=[new st(e-.022,-c),new st(e+.004,-c*.96),new st(e+.004,-c*.78),new st(e-.018,-c*.68),new st(e-.018,c*.68),new st(e+.004,c*.78),new st(e+.004,c*.96),new st(e-.022,c)],o=new A0(n,32);return o.rotateZ(Math.PI*.5),o.computeVertexNormals(),o}function Dc(t=.212,e=.024){const c=new An;c.moveTo(-.018,.048),c.lineTo(-.013,.115),c.lineTo(-.056,t),c.lineTo(-.036,t),c.lineTo(-.004,.128),c.lineTo(.004,.128),c.lineTo(.036,t),c.lineTo(.056,t),c.lineTo(.013,.115),c.lineTo(.018,.048),c.closePath();const n=new Sn(c,{depth:e,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:2,curveSegments:6});return n.translate(0,0,-e*.5),n.rotateY(Math.PI*.5),n}function ur(t=.168,e=.115,c=.008){const n=new An;n.absarc(0,0,t,0,oo,!1);const o=new ar;o.absarc(0,0,e,0,oo,!0),n.holes.push(o);for(let s=0;s<12;s++){const l=s/12*oo,a=new ar;a.absarc(Math.cos(l)*(e+t)*.5,Math.sin(l)*(e+t)*.5,.009,0,oo,!0),n.holes.push(a)}const r=new Sn(n,{depth:c,bevelEnabled:!1,curveSegments:10});return r.translate(0,0,-c*.5),r.rotateY(Math.PI*.5),r}function Uc(t,e){t.updateMatrixWorld(!0);const c=new uo().copy(t.matrixWorld).invert(),n=new uo,o=new Bi,r=new ie,s=new ie,l=new Di;l.set(1);const a=new Map,u=[],p=new Set;function m(f){if(!(f!==t&&e.has(f))){if(f.isMesh){const y=f.layers.test(l);let b=a.get(f.material);b||(b=[null,null],a.set(f.material,b));const A=y?1:0;b[A]||(b[A]={cast:y,meshes:[]}),b[A].meshes.push(f),u.push(f),p.add(f.geometry)}for(let y=0;y<f.children.length;y++)m(f.children[y])}}m(t);for(const[f,y]of a.entries())for(let b=0;b<2;b++){const A=y[b];if(!A||A.meshes.length===0)continue;let h=0,M=0;for(const C of A.meshes){const I=C.geometry;h+=I.attributes.position.count,M+=I.index?I.index.count:I.attributes.position.count}const q=new Float32Array(h*3),S=new Float32Array(h*3),P=new Uint32Array(M);let L=0,G=0;for(const C of A.meshes){const I=C.geometry;I.attributes.normal||I.computeVertexNormals();const W=I.attributes.position,X=I.attributes.normal;n.multiplyMatrices(c,C.matrixWorld),o.getNormalMatrix(n);const ce=n.determinant()<0;for(let E=0;E<W.count;E++){r.fromBufferAttribute(W,E).applyMatrix4(n),s.fromBufferAttribute(X,E).applyMatrix3(o),s.lengthSq()>1e-12?s.normalize():s.set(0,1,0);const H=(L+E)*3;q[H]=r.x,q[H+1]=r.y,q[H+2]=r.z,S[H]=s.x,S[H+1]=s.y,S[H+2]=s.z}if(I.index){const E=I.index.array;for(let H=0;H<E.length;H+=3)ce?(P[G++]=L+E[H],P[G++]=L+E[H+2],P[G++]=L+E[H+1]):(P[G++]=L+E[H],P[G++]=L+E[H+1],P[G++]=L+E[H+2])}else for(let E=0;E<W.count;E+=3)ce?(P[G++]=L+E,P[G++]=L+E+2,P[G++]=L+E+1):(P[G++]=L+E,P[G++]=L+E+1,P[G++]=L+E+2);L+=W.count}const z=new Gt;z.setAttribute("position",new Rt(q,3)),z.setAttribute("normal",new Rt(S,3)),z.setIndex(new Rt(P,1));const k=new ut(z,f);A.cast&&k.layers.enable(1),t.add(k)}for(const f of u)f.parent?.remove(f);return p}function Wc(t=7,e=.038,c=.255,n=.0075){const o=[],r=t*14;for(let l=0;l<=r;l++){const a=l/r,u=a*t*oo;o.push(new ie(Math.cos(u)*e,(a-.5)*c,Math.sin(u)*e))}const s=new Ss(o);return new Ei(s,r,n,7,!1)}function c0(t,e,c,n=24){const r=n+1,s=[],l=[],a=[];for(let p=0;p<=10;p++){const m=p/10,f=he(t,e,Math.pow(m,.88)),y=-m*c;for(let b=0;b<=n;b++){const A=b/n*oo;s.push(Math.cos(A)*f,Math.sin(A)*f*.82,y),l.push(b/n,m)}}for(let p=0;p<10;p++)for(let m=0;m<n;m++){const f=p*r+m,y=f+1,b=(p+1)*r+m,A=b+1;a.push(f,b,y,y,b,A)}const u=new Gt;return u.setAttribute("position",new wt(s,3)),u.setAttribute("uv",new wt(l,2)),u.setIndex(a),u.computeVertexNormals(),u}function Nc(t=.056,e=16,c=16){const n=e+1,o=[],r=[],s=[];for(let a=0;a<=c;a++){const u=a/c,p=1+.32*Math.sin(Math.min(1,u*2.4)*Math.PI),m=Math.max(.003,t*p*Math.pow(1-u,.72));for(let f=0;f<=e;f++){const y=f/e*oo;o.push(Math.cos(y)*m,Math.sin(y)*m,u),r.push(f/e,u)}}for(let a=0;a<c;a++)for(let u=0;u<e;u++){const p=a*n+u,m=p+1,f=(a+1)*n+u,y=f+1;s.push(p,m,f,m,y,f)}const l=new Gt;return l.setAttribute("position",new wt(o,3)),l.setAttribute("uv",new wt(r,2)),l.setIndex(s),l.computeVertexNormals(),l}function jc(){const n=[],o=[],r=[];for(let l=0;l<=8;l++){const a=l/8,u=he(-.84,-.45,a),p=he(.89,1.15,Math.pow(a,.92)),m=he(.18,.145,a*a),f=he(.048,.032,a);for(let y=0;y<=14;y++){const b=y/14,A=b*2-1,h=A*m,M=p+f*(1-A*A),q=u+.065*A*A;n.push(h,M,q),o.push(b,a)}}for(let l=0;l<8;l++)for(let a=0;a<14;a++){const u=l*15+a,p=u+1,m=(l+1)*15+a,f=m+1;r.push(u,p,m,p,f,m)}const s=new Gt;return s.setAttribute("position",new wt(n,3)),s.setAttribute("uv",new wt(o,2)),s.setIndex(r),s.computeVertexNormals(),s}function _c(){const n=[],o=[],r=[];for(let l=0;l<=6;l++){const a=l/6,u=he(.012,.072,a),p=Math.sin(a*Math.PI)*.012;for(let m=0;m<=14;m++){const f=m/14,y=he(-.92,.92,f),b=.118+p,A=.124+p;n.push(Math.sin(y)*b,u,-Math.cos(y)*A-.008),o.push(f,a)}}for(let l=0;l<6;l++)for(let a=0;a<14;a++){const u=l*15+a,p=u+1,m=(l+1)*15+a,f=m+1;r.push(u,p,m,p,f,m)}const s=new Gt;return s.setAttribute("position",new wt(n,3)),s.setAttribute("uv",new wt(o,2)),s.setIndex(r),s.computeVertexNormals(),s}function Hc(){const t=new An;t.moveTo(-.044,.075),t.lineTo(-.052,.01),t.quadraticCurveTo(-.082,-.055,-.095,-.135),t.quadraticCurveTo(-.082,-.155,-.068,-.132),t.quadraticCurveTo(-.042,-.112,-.018,-.152),t.quadraticCurveTo(0,-.172,.018,-.152),t.quadraticCurveTo(.042,-.112,.068,-.132),t.quadraticCurveTo(.082,-.155,.095,-.135),t.quadraticCurveTo(.082,-.055,.052,.01),t.lineTo(.044,.075),t.quadraticCurveTo(0,.092,-.044,.075),t.closePath();const e=new Sn(t,{depth:.032,bevelEnabled:!0,bevelSize:.008,bevelThickness:.009,bevelSegments:2,curveSegments:10});return e.rotateX(Math.PI*.5),e.translate(0,.022,0),e}function l0(t=.24,e=.068){const c=new An;c.moveTo(0,0),c.bezierCurveTo(-e*.55,t*.25,-e*.62,t*.72,0,t),c.bezierCurveTo(e*.62,t*.72,e*.55,t*.25,0,0),c.closePath();const n=new Sn(c,{depth:.016,bevelEnabled:!0,bevelSize:.006,bevelThickness:.007,bevelSegments:2,curveSegments:10});return n.translate(0,0,-.008),n}function Kc(t,e,c){const n=new Ee,o=new Ee;n.add(o),t.add(n);const r=new Ee,s=new Ee,l=new Ee;r.matrixAutoUpdate=!1,s.matrixAutoUpdate=!1,l.matrixAutoUpdate=!1,e.add(r,s,l);const a=i=>qa(c,{protect:!0,localFinish:!0,...i}),u=a({color:"#1a2832",id:.12,spec:.12,rimColor:"#4c6d79",rimStrength:.45}),p=a({color:"#2b3d47",id:.24,finish:2,spec:.55}),m=a({color:"#83949f",id:.24,finish:2,spec:.8}),f=a({color:"#e5b864",id:.31,spec:.85,specColor:"#fff5d6",rimColor:"#c9a66b",rimStrength:.55}),y=a({color:"#24353c",id:.45,finish:1,spec:.32,rimColor:"#5c828a"}),b=a({color:"#455760",id:.45,finish:2,spec:.5}),A=a({color:"#1f846b",id:.52,spec:.72,specColor:"#d4fff2",rimColor:"#57bba3",rimStrength:.72}),h=a({color:"#289c7f",id:.58,spec:.78,specColor:"#ddfff5",rimColor:"#66ccb2",rimStrength:.72}),M=a({color:"#93a3ad",id:.64,finish:2,spec:.85,specColor:"#eef8ff"}),q=a({color:"#4c65c9",id:.64,finish:2,spec:.9,specColor:"#c6dbff",emission:"#3858e0",strength:.35}),S=a({color:"#091015",id:.64,rimStrength:.08}),P=a({color:"#96fff0",id:.86,emission:"#30ffe2",strength:2.8,pulse:.08,neon:!0}),L=a({color:"#88ffee",id:.86,emission:"#24ffda",strength:2.4,pulse:.06,neon:!0}),G=a({color:"#ff8a80",id:.92,emission:"#ff4b42",strength:2.2,pulse:.02}),z=a({color:"#ecfff9",id:.92,emission:"#c8fff2",strength:.4,pulse:.01}),k=a({color:"#ffe199",id:.92,emission:"#ffb438",strength:.2,pulse:.01}),C=a({color:"#f7f2e3",id:.7,spec:.12,rimColor:"#d4e2d8",rimStrength:.55}),I=a({color:"#f5efdc",id:.76,spec:.12,rimColor:"#d4e2d8",rimStrength:.55}),W=a({color:"#f6f0df",id:.81,spec:.14,rimColor:"#d4e2d8",rimStrength:.58}),X=a({color:"#174746",id:.38,spec:.28,rimColor:"#4e8a83",rimStrength:.55}),ce=a({color:"#1b554e",id:.18,spec:.85,specColor:"#dcfff5",rimColor:"#5cb5a4",rimStrength:.75}),E=a({color:"#eebe6e",id:.63,spec:.48,specColor:"#fff5d8",rimColor:"#cca874",rimStrength:.52}),H=a({color:"#a24c1b",id:.63,spec:.42}),w=a({color:"#df8b39",id:.88,spec:.25,specColor:"#ffe2b0",rimColor:"#cf9358",rimStrength:.48}),D=a({color:"#e75b4e",id:.96,spec:.18,rimColor:"#e28f82",rimStrength:.52,side:Yt}),se=a({color:"#1b4e4a",id:.25,spec:.25,rimColor:"#4c807c"}),re=a({color:"#d7953c",id:.68,spec:.58,specColor:"#ffecc4",rimColor:"#c9a365",rimStrength:.52}),_=a({color:"#0f1e28",id:.42,spec:.9,specColor:"#ffffff",rimStrength:.12}),T=a({color:"#ffffff",id:.42,emission:"#ffffff",strength:1.4,pulse:0}),V=a({color:"#78b4bc",id:.31,spec:.95,emission:"#38707a",strength:.35});function d(i,v,x=o,R=0,Z=0,ae=0,me=!0){const J=new ut(i,v);return J.position.set(R,Z,ae),me&&J.layers.enable(1),x.add(J),J}function N(i,v){const x=new Ee;d(Ec(i,wo,.222,36),u,x),d(Bc(i,.224),p,x);const R=new ht(.062,.062,i*.78,18);R.rotateZ(Math.PI*.5),d(R,p,x);const Z=new ht(.026,.026,i*.92,12);Z.rotateZ(Math.PI*.5),d(Z,f,x);const ae=Dc(.212,Math.min(.032,i*.16));for(let ye=0;ye<5;ye++){const ee=d(ae,p,x);ee.rotation.x=ye/5*oo}const me=new Io(.212,.0105,8,40);me.rotateY(Math.PI*.5);const J=i*.39;d(me,P,x,-J,0,0,!1),d(me,P,x,J,0,0,!1);const Ae=ur(v?.168:.145,v?.112:.095,.008),ne=new Io(v?.112:.095,.009,8,28);if(ne.rotateY(Math.PI*.5),v)for(const ye of[-1,1])d(Ae,m,x,ye*(i*.42),0,0,!1),d(ne,f,x,ye*(i*.41),0,0,!1);else{d(Ae,m,x,i*.46,0,0,!1),d(ne,f,x,i*.45,0,0,!1);const ye=ur(.135,.075,.01);d(ye,f,x,-i*.47,0,0,!1)}return x}const O=new Ee;O.position.set(0,qc,Oc),O.rotation.x=Hn,o.add(O);const Q=new Ee;O.add(Q);const te=new Ee;Q.add(te);const pe=new An;pe.moveTo(-.135,-.025),pe.quadraticCurveTo(0,-.065,.135,-.025),pe.quadraticCurveTo(.15,.015,.115,.035),pe.lineTo(-.115,.035),pe.quadraticCurveTo(-.15,.015,-.135,-.025),pe.closePath();const le=new Sn(pe,{depth:.024,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2});le.rotateX(Math.PI*.5),d(le,y,te,0,.045,0),d(le,y,Q,0,-.11,0),d(new ht(.026,.028,.032,12),f,te,0,.056,.004);const xe=new Ee;te.add(xe),xe.visible=!1;for(const i of[-1,1]){const v=i*.112;d(new ht(.029,.029,.16,16),f,xe,v,-.024,0),d(new ht(.021,.021,.009,12),M,xe,v,.058,0),d(new ht(.013,.013,.008,6),y,xe,v,.065,0)}const ve=new ht(.029,.026,.36,14),Ge=new ht(.021,.022,.29,14),Se=new ht(.032,.028,.058,12);for(const i of[-1,1])d(ve,f,Q,i*.112,-.13,0),d(Ge,M,Q,i*.112,-.43,0),d(Se,y,Q,i*.112,-g0+.015,0);const we=new Ee;we.position.set(0,-g0,0),we.rotation.x=-Hn,Q.add(we);const Me=N(.16,!0);we.add(Me);const Te=new Sn((()=>{const i=new An;return i.moveTo(-.028,-.048),i.lineTo(.022,-.052),i.quadraticCurveTo(.04,0,.022,.052),i.lineTo(-.028,.048),i.quadraticCurveTo(-.038,0,-.028,-.048),i.closePath(),i})(),{depth:.034,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2});Te.translate(0,0,-.017),Te.rotateY(Math.PI*.5);for(const i of[-1,1]){const v=d(Te,f,we,i*.078,-.02,.135);v.rotation.x=.25}const Ie=[];for(let i=0;i<=8;i++){const v=i/8,x=he(-1.25,.65,v),R=wo+.032;Ie.push({x:0,y:Math.cos(x)*R,z:Math.sin(x)*R,rx:he(.072,.095,Math.sin(v*Math.PI)),ry:.014,pitch:x,shape:(Z,ae,me)=>[ae,me*(Math.sin(Z)<0?.35:1.1)-.018*(ae/.09)*(ae/.09)]})}d(xt(Ie,14,!0,!0),y,we);const Ce=[new fs,new fs],je=new Ee;te.add(je);for(let i=0;i<2;i++){const v=i===0?-1:1,x=[[v*.115,.025,.005],[v*.22,.012,.035],[v*.34,-.005,.082]];d(_e(x,()=>.014,10,8),y,te);const R=[[v*.215,.012,.034],[v*.345,-.006,.084]];d(_e(R,()=>.021,8,10),u,te);const Z=d(new ht(.018,.015,.028,10),f,te,v*.356,-.008,.089);Z.rotation.z=v*Math.PI*.47,Z.rotation.y=-v*.34;const ae=[[v*.2,.01,.005],[v*.27,.004,-.012],[v*.335,-.004,.025]];d(_e(ae,ne=>he(.007,.0045,ne),10,6),f,je);const me=new ie().fromArray(R[1]).sub(new ie().fromArray(R[0])).normalize().multiplyScalar(v),J=new ie().crossVectors(me,new ie(0,Math.cos(Hn),-Math.sin(Hn))).normalize(),Ae=new ie().crossVectors(J,me);Ce[i].quaternion.setFromRotationMatrix(new uo().makeBasis(me,Ae,J)),Ce[i].position.set(v*.285,.004,.062),te.add(Ce[i])}const gt=new bs(.14,.068,.025),Mt=d(gt,y,te,0,.085,-.065,!1);Mt.rotation.x=-.55;const Fe=d(new bs(.115,.048,.006),L,te,0,.088,-.053,!1);Fe.rotation.x=-.55;const Ue=N(.24,!1);Ue.position.set(0,wo,wn),o.add(Ue);const Je=d(Te,f,o,.118,wo+.095,wn-.065);Je.rotation.x=-.9,Je.scale.setScalar(.84);for(const i of[-1,1]){const v=[[i*.125,.43,.15],[i*.155,.415,.38],[i*.158,wo+.01,wn]];d(_e(v,R=>[he(.028,.02,R),he(.046,.032,R)],16,8),y,o);const x=[[i*.128,.46,.18],[i*.148,.485,.42],[i*.155,wo+.032,wn-.05]];d(_e(x,()=>.014,12,6),y,o)}d(_e([[-.135,.425,.24],[0,.435,.26],[.135,.425,.24]],()=>.028,8,8),y,o),d(_e([[-.135,.47,.34],[-.142,.485,.56],[-.135,.445,.72]],()=>[.018,.012],12,6),y,o),d(_e([[-.118,.39,.12],[-.118,.445,.7]],()=>[.008,.012],6,6),b,o),d(_e([[-.118,.29,.12],[-.118,.225,.7]],()=>[.008,.012],6,6),b,o);const pt=new Ee;pt.position.set(0,.565,.25),pt.rotation.x=-.58,o.add(pt),d(new ht(.016,.016,.31,10),b,pt),d(new ht(.024,.024,.11,10),y,pt,0,.095,0),d(Wc(7,.036,.23,.0078),f,pt,0,-.005,0),d(new ht(.042,.042,.018,12),f,pt,0,.115,0),d(new ht(.042,.042,.018,12),f,pt,0,-.122,0);for(const i of[-1,1]){const v=[[i*.088,.84,-.49],[i*.155,.74,-.22],[i*.155,.6,.04],[i*.135,.43,.16]];d(_e(v,R=>[he(.024,.02,R),he(.036,.028,R)],16,8),y,o);const x=[[i*.13,.64,.06],[i*.125,.78,.42],[i*.085,.96,.88]];d(_e(x,R=>he(.018,.012,R),12,7),y,o)}const Xt=xt([{x:0,y:.42,z:-.34,rx:.13,ry:.15},{x:0,y:.41,z:-.15,rx:.165,ry:.19},{x:0,y:.4,z:.04,rx:.15,ry:.17},{x:0,y:.42,z:.14,rx:.12,ry:.12}],16);d(Xt,b,o);const Qt=new ht(.148,.148,.011,16);for(let i=0;i<6;i++){const v=d(Qt,b,o,0,.44+i*.028,-.24-i*.012);v.rotation.x=-.32,v.scale.set(1.08,1,.78)}const nt=new A0([new st(.004,.042),new st(.055,.042),new st(.088,.036),new st(.098,.018),new st(.098,0)],24);nt.rotateZ(-Math.PI*.5),d(nt,f,o,.145,.36,-.02);const It=new ht(.056,.064,.025,16);It.rotateZ(Math.PI*.5),d(It,y,o,.184,.36,-.02),d(new Io(.074,.008,8,24),f,o,.188,.36,-.02).rotation.y=Math.PI*.5;const Zt=d(nt,f,o,-.142,.37,-.05);Zt.rotation.y=Math.PI,Zt.scale.setScalar(.88);for(const i of[-1,1]){const v=d(new ht(.014,.014,.095,10),f,o,i*.215,.375,.25);v.rotation.z=Math.PI*.5,d(_e([[i*.14,.43,.16],[i*.18,.38,.25]],()=>.015,6,6),y,o)}const Xe=xt([{x:0,y:.26,z:-.6,rx:.075,ry:.07},{x:0,y:.22,z:-.42,rx:.175,ry:.095,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.62:x*1.15]},{x:0,y:.2,z:-.15,rx:.195,ry:.095,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.55:x*1.1]},{x:0,y:.22,z:.1,rx:.165,ry:.075,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.55:x]},{x:0,y:.26,z:.22,rx:.09,ry:.045}],18);d(Xe,y,o);for(const i of[-1,1]){const v=_e([[i*.125,.185,-.46],[i*.168,.162,-.18],[i*.145,.182,.12]],()=>.014,14,8);d(v,L,o,0,0,0,!1)}const Ao=xt([{x:0,y:.72,z:-1.03,rx:.042,ry:.036,shape:(i,v,x)=>[v*1.15,x]},{x:0,y:.74,z:-.95,rx:.155,ry:.095,shape:(i,v,x)=>[v,x+.025*Math.cos(i*2)]},{x:0,y:.76,z:-.78,rx:.235,ry:.165,shape:(i,v,x)=>[v*(Math.sin(i)<0?.92:1.05),x]},{x:0,y:.72,z:-.58,rx:.262,ry:.225,shape:(i,v,x)=>[v*(Math.sin(i)<0?.85:1.02),x]},{x:0,y:.64,z:-.34,rx:.255,ry:.215,shape:(i,v,x)=>[v*(Math.sin(i)<0?.78:.96),x]},{x:0,y:.56,z:-.15,rx:.195,ry:.135}],24);d(Ao,A,o);const Ot=new An;Ot.moveTo(0,0),Ot.bezierCurveTo(.06,-.015,.14,.005,.165,.042),Ot.lineTo(.145,.056),Ot.bezierCurveTo(.11,.025,.04,.025,0,.032),Ot.closePath();const Uo=new Sn(Ot,{depth:.16,bevelEnabled:!0,bevelSize:.005,bevelThickness:.006,bevelSegments:2});Uo.rotateY(Math.PI*.5),Uo.rotateZ(.08);for(const i of[-1,1]){const v=d(Uo,y,o,i*.215,.67,-.74);v.scale.x=i,v.rotation.y=i*-.28;const x=[[i*.085,.765,-.97],[i*.235,.805,-.74],[i*.268,.725,-.46],[i*.225,.59,-.18]];d(_e(x,me=>he(.009,.013,Math.sin(me*Math.PI)),16,6),f,o,0,0,0,!1);const R=_e([[i*.165,.895,-.76],[i*.295,.99,-.72],[i*.34,1.02,-.69]],()=>.009,8,6);d(R,y,o,0,0,0,!1),d(new qo(.046,12,10),A,o,i*.365,1.025,-.68,!1).scale.set(1.45,.58,.72),d(new qi(.036,12),V,o,i*.365,1.025,-.648,!1).scale.set(1.35,.52,1)}const yt=xt([{x:0,y:0,z:.03,rx:.056,ry:.028},{x:0,y:0,z:-.018,rx:.048,ry:.022}],14);for(const i of[-1,1]){const v=d(yt,z,o,i*.105,.742,-.962,!1);v.rotation.y=i*-.26,v.rotation.z=i*.22;const x=d(new ht(.036,.042,.085,14),y,o,i*.205,.485,-.74,!1);x.rotation.x=Math.PI*.5,x.rotation.z=i*-.08,d(new qo(.032,12,10),k,o,i*.208,.485,-.782,!1).scale.set(1,1,.55)}const Jt=xt([{x:0,y:.87,z:-.52,rx:.145,ry:.095},{x:0,y:.92,z:-.36,rx:.225,ry:.135,shape:(i,v,x)=>[v,Math.sin(i)>0?x*1.15:x*.7]},{x:0,y:.91,z:-.18,rx:.235,ry:.132,shape:(i,v,x)=>[v*(Math.sin(i)<-.1?.85:1),Math.sin(i)>0?x*1.1:x*.72]},{x:0,y:.85,z:-.02,rx:.185,ry:.095},{x:0,y:.81,z:.1,rx:.132,ry:.062}],22);d(Jt,h,o),d(_e([[0,.965,-.49],[0,1.055,-.3],[0,1.032,-.12],[0,.925,.04]],i=>[.022,.008],14,6),f,o,0,0,0,!1);const eo=d(new ht(.042,.046,.018,16),f,o,0,1.048,-.25,!1);eo.rotation.x=.08,d(new ht(.026,.026,.022,12),y,o,0,1.051,-.25,!1);const Wo=xt([{x:0,y:.81,z:.05,rx:.125,ry:.036},{x:0,y:.805,z:.22,rx:.148,ry:.042,shape:(i,v,x)=>[v,Math.sin(i)>0?x*.7:x*1.1]},{x:0,y:.835,z:.4,rx:.142,ry:.048}],16);d(Wo,y,o);const Ke=xt([{x:0,y:.82,z:.36,rx:.165,ry:.072},{x:0,y:.88,z:.56,rx:.158,ry:.088,shape:(i,v,x)=>[v,x+.02*Math.cos(i*2)]},{x:0,y:.96,z:.8,rx:.125,ry:.072,shape:(i,v,x)=>[v,x+.018*Math.cos(i*2)]},{x:0,y:1.045,z:1.04,rx:.072,ry:.042},{x:0,y:1.075,z:1.11,rx:.028,ry:.016}],18);d(Ke,h,o);for(const i of[-1,1])d(_e([[i*.148,.87,.44],[i*.132,.945,.72],[i*.068,1.03,1.02]],()=>.0085,10,6),f,o,0,0,0,!1);const So=_e([[-.082,1.01,1.035],[-.045,1.032,1.068],[0,1.038,1.078],[.045,1.032,1.068],[.082,1.01,1.035]],i=>[.015,.019],12,8);d(So,G,o,0,0,0,!1);const et=[];for(const i of[-1,1]){const v=_e([[i*.095,.3,-.25],[i*.155,.24,-.05],[i*.165,.36,.24],[i*.175,.65,.5]],()=>.024,16,8);d(v,M,o);const x=new Ee;x.position.set(i*.185,.73,.66),x.rotation.x=-.44,x.rotation.y=i*.08,o.add(x);const R=xt([{x:0,y:0,z:-.21,rx:.032,ry:.032},{x:0,y:0,z:-.15,rx:.052,ry:.062},{x:0,y:0,z:.26,rx:.056,ry:.068},{x:0,y:0,z:.31,rx:.046,ry:.054}],12);d(R,M,x),d(new Io(.062,.008,6,16),f,x,0,0,.04,!1).scale.set(.92,1.08,1);const ae=new ht(.044,.049,.065,14,1,!1);ae.rotateX(Math.PI*.5),d(ae,q,x,0,0,.325,!1);const me=new ht(.036,.036,.04,12);me.rotateX(Math.PI*.5),d(me,S,x,0,0,.342,!1);const J=new fs;J.position.set(0,0,.35),x.add(J),et.push({canGroup:x,nozzleMount:J,side:i})}const fo=new Ee;o.add(fo);const it=new Ee;fo.add(it);const ft=new Ee;ft.position.set(0,.83,.24),it.add(ft);const jt=xt([{x:0,y:-.05,z:.05,rx:.135,ry:.11,pitch:Math.PI*.5},{x:0,y:.02,z:.04,rx:.195,ry:.165,pitch:Math.PI*.5},{x:0,y:.16,z:.01,rx:.215,ry:.185,pitch:Math.PI*.5},{x:0,y:.31,z:-.02,rx:.195,ry:.162,pitch:Math.PI*.5},{x:0,y:.42,z:-.03,rx:.135,ry:.115,pitch:Math.PI*.5},{x:0,y:.47,z:-.035,rx:.082,ry:.075,pitch:Math.PI*.5}],20);d(jt,C,ft);const ot=new Ee;ot.position.set(0,.032,.172),ot.rotation.x=1.18,ft.add(ot);const no=l0(.185,.068),U=l0(.148,.054);d(no,C,ot,0,0,0);const F=d(U,C,ot,-.036,-.008,-.008);F.rotation.z=.3,F.rotation.y=-.22;const ue=d(U,C,ot,.036,-.008,-.008);ue.rotation.z=-.3,ue.rotation.y=.22;const oe=xt([{x:0,y:.04,z:.025,rx:.204,ry:.174,pitch:Math.PI*.5},{x:0,y:.17,z:.008,rx:.224,ry:.194,pitch:Math.PI*.5},{x:0,y:.32,z:-.02,rx:.206,ry:.172,pitch:Math.PI*.5},{x:0,y:.415,z:-.03,rx:.148,ry:.126,pitch:Math.PI*.5}],20);d(oe,X,ft);for(const i of[-1,1]){const v=_e([[i*.135,.405,-.07],[i*.195,.365,-.01],[i*.185,.26,.05]],()=>.012,10,6);d(v,f,ft,0,0,0,!1)}d(_e([[0,.06,-.15],[0,.22,-.185],[0,.39,-.145]],()=>.009,10,6),f,ft,0,0,0,!1);const g=xt([{x:0,y:.11,z:.185,rx:.065,ry:.024,pitch:Math.PI*.5},{x:0,y:.22,z:.198,rx:.098,ry:.044,pitch:Math.PI*.5},{x:0,y:.34,z:.172,rx:.088,ry:.042,pitch:Math.PI*.5},{x:0,y:.415,z:.115,rx:.052,ry:.022,pitch:Math.PI*.5}],14);d(g,y,ft),d(_e([[0,.13,.205],[0,.24,.242],[0,.36,.205]],()=>.009,10,6),f,ft,0,0,0,!1);const j=new ie(0,.435,-.035),K=[new ie(-.185,.355,-.015),new ie(.185,.355,-.015)],Y=13,$=12,Pe=$+1,Le=new Float32Array((Y+1)*Pe*3),Ve=new Float32Array(Le.length),bt=[];for(let i=0;i<Y;i++)for(let v=0;v<$;v++){const x=i*Pe+v,R=x+1,Z=(i+1)*Pe+v,ae=Z+1;bt.push(x,Z,R,R,Z,ae)}const Et=new Gt,ao=new Rt(Le,3).setUsage(lo),Oe=new Rt(Ve,3).setUsage(lo);Et.setAttribute("position",ao),Et.setAttribute("normal",Oe),Et.setIndex(bt);const ko=d(Et,I,it);ko.frustumCulled=!1;const zo=new Float32Array(Pe),po=new Float32Array(Pe);for(let i=0;i<=$;i++){const v=i/$*oo;zo[i]=Math.cos(v),po[i]=Math.sin(v)}const He=new Ee;He.position.set(0,1.48,-.02),it.add(He);const kn=new qo(.112,20,16);kn.scale(.98,.96,1.08),d(kn,C,He,0,.032,.005);const zn=xt([{x:0,y:.088,z:-.108,rx:.072,ry:.028},{x:0,y:.095,z:-.068,rx:.118,ry:.062,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.25:x*1.05]},{x:0,y:.062,z:.008,rx:.128,ry:.096,shape:(i,v,x)=>[v,Math.sin(i)<-.25?x*.55:x*1.02]},{x:0,y:.052,z:.088,rx:.122,ry:.092,shape:(i,v,x)=>[v,Math.sin(i)<-.35?x*.65:x*.98]},{x:0,y:.058,z:.145,rx:.076,ry:.052},{x:0,y:.072,z:.172,rx:.034,ry:.018}],22);d(zn,ce,He);const Xn=_e([[0,.112,-.105],[0,.156,-.035],[0,.162,.055],[0,.132,.132],[0,.085,.168]],()=>[.022,.0085],16,8);d(Xn,f,He,0,0,0,!1);for(const i of[-1,1]){const v=d(new ht(.017,.017,.014,12),f,He,i*.126,.052,.012,!1);v.rotation.z=Math.PI*.5,d(_e([[i*.118,.082,-.035],[i*.126,.088,.045],[i*.105,.084,.112]],()=>[.006,.011],8,6),f,He,0,0,0,!1)}d(_e([[-.125,.046,-.015],[-.129,.048,.068],[0,.052,.152],[.129,.048,.068],[.125,.046,-.015]],()=>[.008,.016],16,6),y,He,0,0,0,!1);const nn=_e([[-.114,.072,-.045],[-.068,.076,-.112],[0,.074,-.132],[.068,.076,-.112],[.114,.072,-.045]],()=>.0085,16,7),an=_e([[-.114,.016,-.045],[-.068,.012,-.112],[0,.022,-.128],[.068,.012,-.112],[.114,.016,-.045]],()=>.0085,16,7);d(nn,f,He,0,0,0,!1),d(an,f,He,0,0,0,!1);for(const i of[-1,1]){const v=d(new Io(.028,.0055,8,16),f,He,i*.064,.044,-.082,!1);v.rotation.y=i*.42,d(new qo(.021,12,10),_,He,i*.068,.044,-.088,!1).scale.set(.85,1,.72),d(new qo(.007,8,8),T,He,i*.074,.052,-.101,!1);const R=_e([[i*.032,.062,-.104],[i*.068,.072,-.09],[i*.098,.068,-.058]],()=>.008,8,6);d(R,C,He,0,0,0,!1)}const mo=new Ee;mo.position.set(0,.002,-.085),He.add(mo);const Bt=xt([{x:0,y:.026,z:.02,rx:.066,ry:.042,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.22:x*1.05]},{x:0,y:.024,z:-.08,rx:.058,ry:.036,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.18:x*(1+.18*Math.pow(Math.max(0,Math.sin(i)),3))]},{x:0,y:.018,z:-.22,rx:.05,ry:.028,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.16:x*(1+.22*Math.pow(Math.max(0,Math.sin(i)),3))]},{x:0,y:.012,z:-.36,rx:.054,ry:.023,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.16:x*1.1]},{x:0,y:.006,z:-.45,rx:.046,ry:.017,shape:(i,v,x)=>[v,Math.sin(i)<0?x*.2:x]},{x:0,y:-.004,z:-.48,rx:.024,ry:.012}],18);d(Bt,E,mo);const Co=_e([[0,.006,-.452],[0,-.004,-.485],[0,-.028,-.496],[0,-.044,-.478]],i=>[he(.021,.006,i),he(.014,.007,i)],10,8);d(Co,H,mo);const Fo=13,ho=24,to=ho+1,Pn=new Ss([new ie(.065,-.028,.06),new ie(-.03,-.072,.074),new ie(-.15,-.095,.078),new ie(-.29,-.078,.064),new ie(-.41,-.038,.044),new ie(-.474,-.011,.015)]),Qn=new Ss([new ie(.044,.04,.04),new ie(.088,.09,.11),new ie(.104,.12,.12),new ie(.082,.07,.08),new ie(.042,.03,.04),new ie(.011,0,0)]),Cn=[];for(let i=0;i<Fo;i++){const v=i/(Fo-1),x=Pn.getPoint(v),R=Qn.getPoint(v),Z=vt(R.y,0,.16),ae=vt(R.z,0,.16);Cn.push({x:0,y:x.y,z:x.x,rx:Math.max(.01,x.z),ry:Math.max(.008,R.x),shape:(me,J,Ae)=>{const ne=Math.sin(me);return[J*(1-Z*ne),Ae*(1-ae*ne)]}})}const No=xt(Cn,ho,!0,!0),vo=No.attributes.position,sn=No.attributes.normal;vo.setUsage(lo),sn.setUsage(lo);const Fn=new Float32Array(vo.array),Vs=d(No,w,mo);for(const i of[-1,1])d(_e([[i*.056,.008,.01],[i*.054,.004,-.18],[i*.046,-.002,-.38],[i*.016,-.008,-.47]],()=>.0075,10,6),E,mo,0,0,0,!1);const so=new Ee;it.add(so);const Ln=new Io(.105,.036,12,24);Ln.rotateX(Math.PI*.5),Ln.scale(1.05,.95,1.18),d(Ln,D,so),d(new qo(.044,12,10),D,so,-.095,-.005,.085).scale.set(1.1,.85,1.15),d(new Io(.028,.007,8,16),f,so,-.098,-.005,.092,!1);function B(i=14){const v=new Float32Array((i+1)*6),x=new Float32Array((i+1)*6),R=[];for(let Ae=0;Ae<i;Ae++){const ne=Ae*2;R.push(ne,ne+1,ne+2,ne+1,ne+3,ne+2)}const Z=new Gt,ae=new Rt(v,3).setUsage(lo),me=new Rt(x,3).setUsage(lo);Z.setAttribute("position",ae),Z.setAttribute("normal",me),Z.setIndex(R);const J=d(Z,D,it);return J.frustumCulled=!1,{mesh:J,geo:Z,pAttr:ae,nAttr:me,pos:v,norm:x,segs:i,cx:new Float32Array(i+1),cy:new Float32Array(i+1),cz:new Float32Array(i+1),tx:new Float32Array(i+1),ty:new Float32Array(i+1),tz:new Float32Array(i+1)}}const fe=B(14),ge=B(14),qe=.36,Be=.34,tt=xt([{x:0,y:0,z:0,rx:.068,ry:.072},{x:0,y:.008,z:qe*.42,rx:.074,ry:.064,shape:(i,v,x)=>[v*1.1,Math.sin(i)<0?x*.72:x*1.12]},{x:0,y:.004,z:qe*.85,rx:.056,ry:.052},{x:0,y:0,z:qe,rx:.044,ry:.044}],14),Ze=xt([{x:0,y:0,z:0,rx:.046,ry:.048},{x:0,y:-.012,z:Be*.38,rx:.052,ry:.068,shape:(i,v,x)=>[v*.88,Math.sin(i)<0?x*1.38:x*.78]},{x:0,y:-.01,z:Be*.74,rx:.042,ry:.054,shape:(i,v,x)=>[v*.88,Math.sin(i)<0?x*1.25:x*.78]},{x:0,y:0,z:Be,rx:.032,ry:.032}],14),ct=xt([{x:0,y:0,z:-.055,rx:.038,ry:.036},{x:0,y:.004,z:0,rx:.045,ry:.042},{x:0,y:-.006,z:.048,rx:.036,ry:.034}],12);function lt(i,v,x){const R=new Ee,Z=new Ee,ae=new fs,me=new Ee;i.add(R,Z),v.add(me),i.visible=me.visible=!1,R.add(ae),ae.position.set(x*.033,.006,.076);const J=new qo(1,16,10);function Ae(ee,ze,be,Re,ke,De,Qe,We){const Ne=d(J,ze,ee,be,Re,ke);return Ne.scale.set(De,Qe,We),Ne}d(xt([{z:-.018,y:.033,rx:.039,ry:.009},{z:.003,y:.039,rx:.055,ry:.018},{z:.023,y:.029,rx:.056,ry:.026},{z:.041,y:.014,x:x*.009,rx:.052,ry:.035},{z:.065,y:.007,x:x*.024,rx:.044,ry:.037},{z:.083,y:.005,x:x*.033,rx:.034,ry:.03}]),X,R),d(_e([[-x*.022,.015,.046],[-x*.047,.006,.035],[-x*.052,-.022,.027],[-x*.041,-.036,.005],[-x*.031,-.033,-.009]],ee=>he(.019,.012,ee),16,12),ce,R),Ae(R,h,x*.009,.047,.031,.038,.009,.022).rotation.x=.29;for(const ee of[-1,1])d(_e([[.009*x+ee*.021,.058,.021],[.012*x+ee*.011,.056,.032],[.014*x,.052,.041]],()=>.0026,6,6),f,R);const ne=-x*.08;Z.position.set(ne,0,-.055),Ae(i,y,ne,0,-.021,.016,.018,.044),d(new ht(.009,.009,.039,8),f,i,ne,0,-.055),d(_e([[0,0,0],[x*.035,0,-.011],[x*.084,0,-.011],[x*.144,.002,-.007]],ee=>he(.007,.005,ee),16,10),f,Z),Ae(Z,f,x*.144,.002,-.007,.009,.009,.009);for(let ee=0;ee<4;ee++){const ze=x<0&&ee<2,be=x*(ee-1.5)*.025,ke=_e(ze?[[be,.039,.008],[be,.036,-.022],[be,.02,-.064],[be,.005,-.082],[be,-.012,-.075],[be,-.016,-.065]]:[[be,.038,.008],[be,.032,-.017],[be,.008,-.033],[be,-.017,-.029],[be,-.032,-.011],[be,-.032,.005]],De=>he(.013,.01,De),18,12);ze&&ke.translate(-ne,0,.055),d(ke,ce,ze?Z:R),Ae(R,y,be,.049,-.005,.0125,.01,.019),Ae(R,f,be,.055,-.006,.009,.006,.013)}const ye=xt([{z:0,rx:.004,ry:.003},{z:.065,rx:.02,ry:.011},{z:.113,rx:.017,ry:.012},{z:.138,rx:.009,ry:.006}],10);for(let ee=-1;ee<=1;ee++){const ze=d(ye,ee?C:W,me,ee*.032,.034-Math.abs(ee)*.009,.152+Math.abs(ee)*.009);ze.rotation.y=-ee*.07,ze.rotation.z=-ee*.46}d(xt([{z:.263,rx:.048,ry:.061,y:-.009},{z:.28,rx:.05,ry:.06,y:-.008},{z:.319,rx:.045,ry:.045},{z:.346,rx:.039,ry:.039}]),ce,me);for(const ee of[.276,.324]){const ze=d(new Io(.045,.004,8,24),f,me,0,ee<.3?-.008:0,ee);ee<.3&&ze.scale.set(1.1,1.34,1)}return{palm:R,lever:Z,wrist:ae,gauntlet:me}}const dt=[];for(let i=0;i<2;i++){const v=i===0?-1:1,x=new Ee,R=new Ee,Z=new Ee;fo.add(x,R,Z),d(tt,W,x),d(new qo(.072,12,10),X,x,0,0,.025),d(Ze,W,R);const ae=l0(.145,.042);for(let ne=0;ne<3;ne++){const ye=d(ae,W,R,v*.015,-.042,.09+ne*.065,!1);ye.rotation.x=-1.78,ye.rotation.y=v*.25}d(ct,X,Z);const me=d(new bs(.058,.016,.034),f,Z,0,.038,.01,!1);me.rotation.x=.22,d(new Io(.036,.007,6,14),f,Z,0,0,-.045,!1).scale.set(1.05,.95,1);const Ae=lt(Ce[i],R,v);dt.push({side:v,upperGroup:x,forearmGroup:R,gloveGroup:Z,...Ae})}const mt=new Ee;it.add(mt);const Pt=Hc(),Lo=xt([{x:0,y:0,z:0,rx:.052,ry:.054,pitch:Math.PI*.5},{x:0,y:.09,z:.005,rx:.058,ry:.058,pitch:Math.PI*.5},{x:0,y:.145,z:.01,rx:.062,ry:.052,pitch:Math.PI*.5}],12);for(const i of[-1,1]){const v=[[i*.155,.8,.22],[i*.235,.7,.08],[i*.252,.585,-.02],[i*.232,.49,.11],[i*.215,.415,.23]];d(_e(v,me=>me<.45?he(.082,.064,me/.45):he(.062,.044,(me-.45)/.55),18,10),se,mt);const x=d(new qo(.058,12,10),f,mt,i*.268,.585,-.032);x.scale.set(.75,1.05,1.18),x.rotation.y=i*-.25;const R=new Ee;R.position.set(i*.218,.388,.242),R.rotation.y=i*-.14,R.rotation.x=.12,mt.add(R),d(Pt,re,R,0,-.012,-.025);const Z=d(Lo,re,R,0,.005,.015);Z.rotation.x=-.38;const ae=d(new Io(.054,.0085,6,16),f,R,0,.048,.002,!1);ae.rotation.x=Math.PI*.5-.35;for(const me of[-.082,0,.082]){const J=me===0?-.185:-.16,Ae=d(new Oi(.011,.032,6),f,R,me,.012,J,!1);Ae.rotation.x=-Math.PI*.55}}const rn=[o,Q,te,xe,je,we,Me,Ue,it,ft,ot,He,so,...Ce,...dt.flatMap(i=>[i.upperGroup,i.forearmGroup,i.gloveGroup,i.gauntlet,i.palm,i.lever])],Dt=new Set([...rn,O,fo,fe.mesh,ge.mesh,ko,Vs]),jo=new Set;for(const i of rn)for(const v of Uc(i,Dt))jo.add(v);jo.forEach(i=>i.dispose());const Zn=ir(c,{tint:"#28bfa8",edge:"#c6fff6",opacity:.24,fresnelPower:2.3,streak:.48,softSpan:.018}),Jn=new ut(jc(),Zn);Jn.renderOrder=3,s.add(Jn);const Oa=ir(c,{tint:"#38e8d8",edge:"#d8ffff",opacity:.26,fresnelPower:2.1,streak:.58,softSpan:.014}),ea=new ut(_c(),Oa);ea.renderOrder=3,l.add(ea);const Rn=new Ls(1,1);Rn.rotateX(-Math.PI*.5);const Vn=ws(c,{color:"#24ffda",intensity:.55,falloff:3.4,softSpan:.035}),Xr=Vn.uniforms.uColor.value.clone(),Qr=new Mo("#a343ff"),Zr=new Mo("#13dfff"),Ea=new ut(Rn,Vn);Ea.position.set(0,.045,-.05),Ea.scale.set(1.85,1,2.75),Ea.renderOrder=1,r.add(Ea);const L0=ws(c,{color:"#d8fff6",intensity:0,falloff:3.1,softSpan:.07}),cn=new ut(Rn,L0);cn.position.set(0,.085,-8.5),cn.scale.set(5.4,1,14.5),cn.renderOrder=1,r.add(cn);const R0=ws(c,{color:"#ffb942",intensity:0,falloff:2.9,softSpan:.07}),ta=new ut(Rn,R0);ta.position.set(0,.078,-5.8),ta.scale.set(6.2,1,9.2),ta.renderOrder=1,r.add(ta);const V0=cr(c,{color:"#dcfff7",intensity:0,softSpan:.28}),G0=cr(c,{color:"#ffbe4a",intensity:0,softSpan:.28}),Jr=c0(.052,1.35,11.5,22),ei=c0(.042,1.25,7.6,20),Gs=[],Is=[];for(const i of[-1,1]){const v=new ut(Jr,V0);v.position.set(i*.105,.735,-.98),v.rotation.x=-.085,v.rotation.y=i*-.035,v.renderOrder=2,v.frustumCulled=!1,s.add(v),Gs.push(v);const x=new ut(ei,G0);x.position.set(i*.208,.482,-.8),x.rotation.x=-.105,x.rotation.y=i*-.095,x.renderOrder=2,x.frustumCulled=!1,s.add(x),Is.push(x)}const ti=Nc(.056,16,48),I0=et.map((i,v)=>{const x=cc(c,v*3.14159),R=new ut(ti,x);return R.renderOrder=4,R.frustumCulled=!1,s.add(R),{mesh:R,mat:x,nozzleMount:i.nozzleMount,canGroup:i.canGroup,side:i.side}}),oi=rt(Ye+`
in vec3 position,normal;in vec2 uv;
uniform mat4 modelViewMatrix,projectionMatrix;
uniform mat3 normalMatrix;
out vec2 vUv;out vec3 vEye,vNormal;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  vEye=-p.xyz;vNormal=normalMatrix*normal;vUv=uv;
  gl_Position=projectionMatrix*p;
}`,Ye+$t+`
in vec2 vUv;in vec3 vEye,vNormal;
uniform float uTime,uOverdrive,uOverdrivePulse;
out vec4 result;
void main(){
  float t=vUv.y,angle=vUv.x*6.2831853;
  float fade=smoothstep(40./130.,62./130.,uOverdrive);
  float peak=smoothstep(95./130.,1.,uOverdrive);
  float fres=1.-clamp(abs(dot(normalize(vNormal),normalize(vEye))),0.,1.);
  float swirl=sin(5.*angle+uTime*6.+t*4.)+.36*sin(13.*angle-uTime*9.);
  float ripple=.5+.5*sin(37.*t-uTime*42.+swirl*1.8);
  float lip=abs(t-.78-.028*swirl);
  float crest=exp(-lip*36.)+.36*exp(-abs(lip-.092)*65.);
  float mist=smoothstep(.04,.52,t)*(1.-smoothstep(.76,1.,t));
  float flicker=.85+.15*sin(21.*uTime+swirl)+peak*(.48+.25*sin(33.*uTime));
  float a=fade*flicker*mist*(.045+.17*fres*fres+.33*crest)*(.56+.44*ripple);
  vec3 tint=mix(vec3(.29,1.24,1.62),vec3(.92,.65,1.55),.5+.48*sin(angle*3.+swirl));
  tint+=crest*vec3(.58,.74,.62)+uOverdrivePulse*vec3(1.25,.84,.14);
  result=vec4(tint,min(.68,a)*softVisibility(.16));
}`,c,{transparent:!0,depthWrite:!1,depthTest:!1,blending:Do,side:Yt,forceSinglePass:!0}),oa=new ut(c0(.18,1.18,-1.75,72),oi);oa.position.set(0,.96,-1.18),oa.renderOrder=5,s.add(oa);const qt=96,Ba=new Float32Array(qt*4*3),q0=new Float32Array(qt*4*2),Da=new Float32Array(qt*4*3),O0=[];for(let i=0;i<qt;i++){const v=i*4;O0.push(v,v+1,v+2,v+1,v+3,v+2),q0.set([-1,-1,1,-1,-1,1,1,1],v*2)}const na=new Gt,E0=new Rt(Ba,3).setUsage(lo),B0=new Rt(Da,3).setUsage(lo);na.setAttribute("position",E0),na.setAttribute("uv",new Rt(q0,2)),na.setAttribute("aMeta",B0),na.setIndex(O0);const ni=rt(Ye+`
in vec3 position,aMeta;in vec2 uv;
uniform mat4 modelViewMatrix,projectionMatrix;
out vec2 vQuad;out float vAlpha,vSnow;
void main(){
  vQuad=uv; vAlpha=aMeta.y; vSnow=aMeta.z;
  vec4 eye=modelViewMatrix*vec4(position,1.);
  eye.xy+=uv*aMeta.x;
  gl_Position=projectionMatrix*eye;
}`,Ye+$t+`
in vec2 vQuad;in float vAlpha,vSnow;
uniform vec3 uMist;uniform float uDay,uLamps,uFlash;
out vec4 result;
void main(){
  if(vAlpha<=.002) discard;
  float r2=dot(vQuad,vQuad);
  if(r2>=1.) discard;
  float soft=exp(-r2*3.1)*smoothstep(1.,.12,sqrt(r2));
  float grain=.78+.22*sin(vQuad.x*14.+vQuad.y*17.);
  vec3 waterCol=mix(vec3(.52,.68,.76),uMist*1.15+vec3(.24,.38,.44),.55)*(.48+.52*uDay+.32*uLamps+.25*uFlash);
  vec3 snowCol=mix(vec3(.86,.93,.98),uMist*1.15+vec3(.32,.36,.40),.32)*(.72+.35*uDay+.22*uLamps);
  vec3 col=mix(waterCol*grain,snowCol,vSnow);
  float a=clamp(soft*vAlpha*mix(.46,.66,vSnow),0.,.85)*softVisibility(.18);
  if(a<=.001) discard;
  result=vec4(clamp(col,0.,4.),a);
}`,c,{transparent:!0,depthWrite:!1,depthTest:!1,side:Yt}),Ua=new ut(na,ni);Ua.renderOrder=5,Ua.frustumCulled=!1,r.add(Ua);const qs=new Float32Array(qt),Wa=new Float32Array(qt),Os=new Float32Array(qt),Es=new Float32Array(qt),Bs=new Float32Array(qt),D0=new Float32Array(qt),Na=new Float32Array(qt),ja=new Float32Array(qt),U0=new Float32Array(qt),W0=new Float32Array(qt);let Ds=0,_a=0;const aa=6,ln=10,sa=(ln+1)*2,un=new Float32Array(aa*sa*3),ra=new Float32Array(aa*sa*2),Us=new Float32Array(aa*sa),Ws=[];for(let i=0;i<aa;i++){const v=i*sa,x=i*1.17;for(let R=0;R<=ln;R++){const Z=R/ln,ae=v+R*2;ra[ae*2]=Z,ra[ae*2+1]=0,ra[(ae+1)*2]=Z,ra[(ae+1)*2+1]=1,Us[ae]=x,Us[ae+1]=x,R<ln&&Ws.push(ae,ae+1,ae+2,ae+1,ae+3,ae+2)}}const Gn=new Gt,N0=new Rt(un,3).setUsage(lo);Gn.setAttribute("position",N0),Gn.setAttribute("uv",new Rt(ra,2)),Gn.setAttribute("aPhase",new Rt(Us,1)),Gn.setIndex(Ws);const j0=rt(Ye+`
in vec3 position;in vec2 uv;in float aPhase;
uniform mat4 modelViewMatrix,projectionMatrix;
out vec2 vUv;out float vPhase;
void main(){
  vUv=uv; vPhase=aPhase;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Ye+$t+`
in vec2 vUv;in float vPhase;
uniform float uTime,uAirStrength,uOverdrive,uOverdrivePulse;
out vec4 result;
void main(){
  if(uAirStrength<=.002) discard;
  float edge=sin(vUv.y*3.14159265);
  float ends=smoothstep(0.,.14,vUv.x)*pow(clamp(1.-vUv.x,0.,1.),1.25);
  float wave=.42+.58*pow(.5+.5*sin(vUv.x*10.-uTime*30.+vPhase),2.);
  float a=edge*ends*wave*uAirStrength*.46*softVisibility(.10);
  if(a<=.001) discard;
  vec3 col=mix(vec3(.55,1.45,1.55),vec3(1.55,2.25,2.45),wave);
  col+=vec3(.03,.48,.96)*uOverdrive+vec3(1.6,.89,.12)*uOverdrivePulse;
  result=vec4(clamp(col,0.,4.),clamp(a,0.,1.));
}`,{...c,uAirStrength:de(0)},{transparent:!0,depthWrite:!1,depthTest:!1,blending:Do,side:Yt}),ia=new ut(Gn,j0);ia.renderOrder=6,ia.frustumCulled=!1,s.add(ia);const Ct=320,Ha=new Float32Array(Ct*4*3),Ka=new Float32Array(Ct*4*3),Ns=new Float32Array(Ct*4*2),_0=new Float32Array(Ct*4*2),H0=[];for(let i=0;i<Ct;i++){const v=i*4;H0.push(v,v+1,v+2,v+1,v+3,v+2),_0.set([0,-1,0,1,1,-1,1,1],v*2)}const fn=new Gt,K0=new Rt(Ha,3).setUsage(lo),Y0=new Rt(Ka,3).setUsage(lo),$0=new Rt(Ns,2).setUsage(lo);fn.setAttribute("position",K0),fn.setAttribute("aTail",Y0),fn.setAttribute("aMeta",$0),fn.setAttribute("uv",new Rt(_0,2)),fn.setIndex(H0);const ai=rt(Ye+`
in vec3 position,aTail;in vec2 uv,aMeta;
uniform mat4 modelViewMatrix,projectionMatrix;
out vec2 vUv;out float vHeat;flat out float vIon;
void main(){
  vUv=uv; vHeat=aMeta.y;
  vIon=float((gl_VertexID/16)%2);
  vec4 eyeH=modelViewMatrix*vec4(position,1.);
  vec4 eyeT=modelViewMatrix*vec4(aTail,1.);
  vec2 diff=eyeH.xy-eyeT.xy;
  float len=length(diff);
  vec2 dir=len>1e-4?diff/len:vec2(1.,0.);
  vec2 perp=vec2(-dir.y,dir.x);
  vec4 eye=mix(eyeT,eyeH,uv.x);
  float taper=mix(.45,1.15,uv.x);
  eye.xy+=perp*uv.y*aMeta.x*taper;
  gl_Position=projectionMatrix*eye;
}`,Ye+$t+`
in vec2 vUv;in float vHeat;flat in float vIon;
uniform float uOverdrive,uOverdrivePulse;
out vec4 result;
void main(){
  if(vHeat<=.002) discard;
  float across=1.-vUv.y*vUv.y;
  float along=smoothstep(0.,.22,vUv.x)*(1.-smoothstep(.88,1.,vUv.x)*.35);
  float core=pow(clamp(across,0.,1.),1.35)*along;
  vec3 tailCol=vec3(2.9,.95,.14);
  vec3 hotCol=vec3(4.6,3.4,1.35);
  float plasma=smoothstep(20./130.,60./130.,uOverdrive);
  tailCol=mix(tailCol,mix(vec3(3.7,1.58,.26),vec3(.03,1.38,3.4),vIon),plasma);
  hotCol=mix(hotCol,mix(vec3(4.9,4.45,3.6),vec3(.64,3.6,5.2),vIon),plasma);
  hotCol+=uOverdrivePulse*vec3(1.6,1.4,.75);
  vec3 col=mix(tailCol,hotCol,smoothstep(.25,.95,vUv.x)*across)*(.65+1.25*vHeat);
  float a=clamp(core*vHeat,0.,1.)*softVisibility(.06);
  if(a<=.001) discard;
  result=vec4(clamp(col,0.,9.),a);
}`,c,{transparent:!0,depthWrite:!1,depthTest:!1,blending:Do,side:Yt}),Ya=new ut(fn,ai);Ya.renderOrder=7,Ya.frustumCulled=!1,s.add(Ya);const $a=new Float32Array(Ct),In=new Float32Array(Ct),Xa=new Float32Array(Ct),Qa=new Float32Array(Ct),pn=new Float32Array(Ct),ca=new Float32Array(Ct),la=new Float32Array(Ct),ua=new Float32Array(Ct),js=new Float32Array(Ct),_s=new Float32Array(Ct);let dn=0,Xo=0,Hs=1369949137;function at(){return Hs=Hs*1664525+1013904223>>>0,Hs/4294967296}const X0=new uo,Za=new uo,si=new ie,ro=new ie,Ro=new ie,mn=new ie,Vo=new ie,Ja=new ie,qn=new ie,go=new ie,hn=new ie,On=new ie,vn=new ie,Ks=new ie,fa=new ie,pa=new ie,da=new ie,ma=new ie;new ie,new ie,new ie;const Q0=new ie,Z0=new Ui,ri=new ie,En=new uo,Qo=new ie,ii=new ie(-.098,.018,.105),ci=new ie(-.072,.012,.112),li=new ie(1,0,0),J0=new ie(0,1,0);let ha=0,_t=0,gn="off",er="low",Bn=.65,_o=0,Dn=0,es=0,Ho=0,tr=0,Ys=0,$s=0,va=!1,Xs=0,Qs=0;function ts(){n.updateMatrixWorld(!0),r.matrix.copy(n.matrixWorld),r.matrixWorldNeedsUpdate=!0,s.matrix.copy(o.matrixWorld),s.matrixWorldNeedsUpdate=!0,l.matrix.copy(He.matrixWorld),l.matrixWorldNeedsUpdate=!0}function ui(i,v){ft.updateMatrix(),ro.copy(j).applyMatrix4(ft.matrix),Vo.set(v*.045,he(1.48,1.21,i),he(-.02,-.34,i)),Ro.set(v*.015,ro.y+he(.14,.06,i),ro.z+he(-.08,-.14,i)),mn.set(v*.035,Vo.y-he(.11,-.02,i),Vo.z+he(.06,.14,i)),He.position.copy(Vo),He.rotation.set(he(-.02,.11,i),v*.24,-v*.08),so.position.set(he(ro.x,Ro.x,.28),he(ro.y,Ro.y,.28)-.01,he(ro.z,Ro.z,.28)),so.rotation.set(he(-.22,-.78,i),0,0);for(let x=0;x<=Y;x++){const R=x/Y,Z=1-R,ae=Z*Z*Z,me=3*Z*Z*R,J=3*Z*R*R,Ae=R*R*R;Ja.set(ae*ro.x+me*Ro.x+J*mn.x+Ae*Vo.x,ae*ro.y+me*Ro.y+J*mn.y+Ae*Vo.y,ae*ro.z+me*Ro.z+J*mn.z+Ae*Vo.z);const ne=-3*Z*Z,ye=3*Z*Z-6*Z*R,ee=6*Z*R-3*R*R,ze=3*R*R;qn.set(ne*ro.x+ye*Ro.x+ee*mn.x+ze*Vo.x,ne*ro.y+ye*Ro.y+ee*mn.y+ze*Vo.y,ne*ro.z+ye*Ro.z+ee*mn.z+ze*Vo.z),qn.lengthSq()<1e-8?qn.set(0,1,0):qn.normalize(),go.crossVectors(li,qn),go.lengthSq()<1e-8?go.set(0,0,1):go.normalize(),hn.crossVectors(qn,go).normalize();const be=he(.088,.068,R)-.012*Math.sin(R*Math.PI),Re=he(.084,.072,R)-.008*Math.sin(R*Math.PI);for(let ke=0;ke<=$;ke++){const De=zo[ke],Qe=po[ke],We=(x*Pe+ke)*3;Le[We]=Ja.x+hn.x*(De*be)+go.x*(Qe*Re),Le[We+1]=Ja.y+hn.y*(De*be)+go.y*(Qe*Re),Le[We+2]=Ja.z+hn.z*(De*be)+go.z*(Qe*Re);const Ne=hn.x*De+go.x*Qe,St=hn.y*De+go.y*Qe,kt=hn.z*De+go.z*Qe,Tt=Math.hypot(Ne,St,kt)||1;Ve[We]=Ne/Tt,Ve[We+1]=St/Tt,Ve[We+2]=kt/Tt}}ao.needsUpdate=!0,Oe.needsUpdate=!0}function or(i,v,x,R,Z,ae,me,J,Ae,ne,ye,ee,ze,be){const{segs:Re,pos:ke,norm:De,pAttr:Qe,nAttr:We,cx:Ne,cy:St,cz:kt,tx:Tt,ty:Ut,tz:Ft}=i,zt=vt(J/220,0,1),Go=vt(ne,0,1),yn=Z/Re,os=Math.tanh(Ae*.42),Un=vt(-os+Go*.22,-1.06,1.06),ga=he(.11,.23,zt)+Go*.06,Ti=he(.055,.11,zt)+Go*.025;Ne[0]=v,St[0]=x,kt[0]=R;for(let $e=1;$e<=Re;$e++){const Ht=($e-.5)/Re,Js=($e-.5)*yn,io=Ht*6.8-es+me,yo=Ht*11.8-es*1.46+me*1.65,xo=.22+.78*Math.sin(Ht*Math.PI*.78),xn=Un*.54*xo+ze*(1-.45*Ht),bn=(Math.sin(io)*.72+Math.cos(yo)*.28)*ga*(.28+.72*Ht),ya=vt(xn+bn,-1.02,1.02),e0=(.14+.86*ee)*Math.exp(-Js*4.2),t0=-ye*(1-zt*.84)*At(.12,.92,Ht),o0=Math.cos(io*.92)*Ti*At(.08,.75,Ht),ns=vt(e0+t0+o0,-.42,.82),Ko=Math.cos(ns),xa=Math.sin(ya)*Ko,Wn=Math.sin(ns),ba=Math.cos(ya)*Ko;Tt[$e]=xa,Ut[$e]=Wn,Ft[$e]=ba,Ne[$e]=Ne[$e-1]+xa*yn,St[$e]=St[$e-1]+Wn*yn,kt[$e]=kt[$e-1]+ba*yn}Tt[0]=Tt[1],Ut[0]=Ut[1],Ft[0]=Ft[1];for(let $e=0;$e<=Re;$e++){const Ht=$e/Re,Js=Ht*6.8-es+me;let io,yo,xo;if($e===0)io=Tt[1],yo=Ut[1],xo=Ft[1];else if($e===Re)io=Tt[Re],yo=Ut[Re],xo=Ft[Re];else{io=Tt[$e]+Tt[$e+1],yo=Ut[$e]+Ut[$e+1],xo=Ft[$e]+Ft[$e+1];const a0=Math.hypot(io,yo,xo)||1;io/=a0,yo/=a0,xo/=a0}let xn=xo,bn=-io;const ya=Math.hypot(xn,bn)||1;xn/=ya,bn/=ya;const e0=yo*bn,t0=xo*xn-io*bn,o0=-yo*xn,ns=At(0,.16,Ht),Ko=ae*he(.42,1,ns)*(.66+.44*Math.sin(Ht*Math.PI*.85))*(1-Ht*.34),xa=he(be*1.08,be,At(0,.35,Ht))+Math.sin(Js*.84)*.32*Ht,Wn=Math.cos(xa),ba=Math.sin(xa),as=e0*Wn+xn*ba,ss=t0*Wn,rs=o0*Wn+bn*ba;let is=yo*rs-xo*ss,cs=xo*as-io*rs,ls=io*ss-yo*as;const n0=Math.hypot(is,cs,ls)||1;is/=n0,cs/=n0,ls/=n0;const co=$e*6;ke[co]=Ne[$e]-as*Ko,ke[co+1]=St[$e]-ss*Ko,ke[co+2]=kt[$e]-rs*Ko,ke[co+3]=Ne[$e]+as*Ko,ke[co+4]=St[$e]+ss*Ko,ke[co+5]=kt[$e]+rs*Ko,De[co]=is,De[co+1]=cs,De[co+2]=ls,De[co+3]=is,De[co+4]=cs,De[co+5]=ls}Qe.needsUpdate=!0,We.needsUpdate=!0}function Zs(){o.updateWorldMatrix(!0,!0),Za.copy(o.matrixWorld).invert();for(let i=0;i<2;i++){const v=dt[i];va?(On.set(v.side*.29,1.2-.035*_t,.195),vn.setFromMatrixPosition(v.wrist.matrixWorld),pa.set(v.side*.64,-.83,.14)):(On.copy(K[i]).applyMatrix4(ft.matrix),vn.setFromMatrixPosition(Ce[i].matrixWorld),pa.set(v.side*.88,-.45,.14)),vn.applyMatrix4(Za),Ks.subVectors(vn,On);const x=Ks.length(),R=vt(x,Math.abs(qe-Be)+.02,qe+Be-.005);x>1e-6?fa.copy(Ks).divideScalar(x):fa.set(0,0,-1),pa.normalize(),da.copy(pa).addScaledVector(fa,-pa.dot(fa)),da.lengthSq()<1e-6?da.set(v.side,0,0):da.normalize();const Z=vt((qe*qe+R*R-Be*Be)/(2*qe*R),-1,1),ae=Math.sqrt(Math.max(0,1-Z*Z));ma.copy(On).addScaledVector(fa,qe*Z).addScaledVector(da,qe*ae),v.upperGroup.position.copy(On),En.lookAt(ma,On,J0),v.upperGroup.quaternion.setFromRotationMatrix(En),v.forearmGroup.position.copy(ma),En.lookAt(vn,ma,J0),v.forearmGroup.quaternion.setFromRotationMatrix(En),va?v.forearmGroup.scale.z=ma.distanceTo(vn)/Be:(v.gloveGroup.position.copy(vn),v.gloveGroup.quaternion.copy(v.forearmGroup.quaternion))}}function fi(i,v,x){const R=vo.array,Z=sn.array,ae=At(55,210,v),me=(.004+.011*ae+.0045*x)*(.25+.75*ae),J=22+28*ae,Ae=Fo*to;for(let ne=0;ne<Ae;ne++){const ye=ne*3,ee=Fn[ye],ze=Fn[ye+1],be=Fn[ye+2],Re=At(-.02,-.14,ze)*At(-.455,-.25,be)*At(.045,-.05,be),ke=Math.sin(be*24-i*J)*Math.cos(ee*18+i*(J*.73));R[ye]=ee+Math.sin(be*19+i*(J*.8))*me*.42*Re,R[ye+1]=ze+ke*me*Re,R[ye+2]=be}for(let ne=0;ne<Fo;ne++){const ye=ne>0?ne-1:0,ee=ne<Fo-1?ne+1:Fo-1;for(let ze=0;ze<=ho;ze++){const be=ze===ho?0:ze,Re=(be+ho-1)%ho,ke=(be+1)%ho,De=(ne*to+Re)*3,Qe=(ne*to+ke)*3,We=(ye*to+be)*3,Ne=(ee*to+be)*3,St=R[Qe]-R[De],kt=R[Qe+1]-R[De+1],Tt=R[Qe+2]-R[De+2],Ut=R[Ne]-R[We],Ft=R[Ne+1]-R[We+1],zt=R[Ne+2]-R[We+2],Go=Ft*Tt-zt*kt,yn=zt*St-Ut*Tt,os=Ut*kt-Ft*St,Un=Math.hypot(Go,yn,os),ga=(ne*to+ze)*3;Un>1e-8&&(Z[ga]=Go/Un,Z[ga+1]=yn/Un,Z[ga+2]=os/Un)}}vo.needsUpdate=!0,sn.needsUpdate=!0}function pi(i,v,x){const R=At(158,205,v),Z=At(160,220,v),ae=At(310,350,v);if(j0.uniforms.uAirStrength.value=R*(1+.26*Z+.65*ae),ia.visible=R>.003,!ia.visible)return;const me=He.position.y+.08,J=He.position.z+.04,Ae=he(1.55,2.75,R)+.48*Z+1.42*ae;for(let ne=0;ne<aa;ne++){const ye=ne%2===0?-1:1,ee=Math.floor(ne/2);let ze,be,Re,ke;ee===0?(ze=ye*.165,be=me,Re=J,ke=.017):ee===1?(ze=ye*.355,be=.69,Re=-.62,ke=.022):(ze=ye*.145,be=1.03,Re=.94,ke=.018);const De=ee===0?0:Z;ke*=1+.28*De;const Qe=ne*sa;for(let We=0;We<=ln;We++){const Ne=We/ln,St=Math.sin(Ne*(7.5+3*De)-i*29+ne*1.3)*.035*Ne,kt=ze+ye*(.06+.18*De)*Ne-x*.16*Ne*Ne+St,Tt=be+(ee===0?-.06*Ne:.04*Ne)+Math.cos(Ne*6-i*22+ne)*.022*Ne,Ut=Re+Ne*Ae,Ft=ke*(1-Ne*.45),zt=(Qe+We*2)*3,Go=zt+3;un[zt]=kt,un[zt+1]=Tt-Ft,un[zt+2]=Ut,un[Go]=kt,un[Go+1]=Tt+Ft,un[Go+2]=Ut}}N0.needsUpdate=!0}function di(i,v,x,R){const Z=R?.wet??0,ae=R?.snowCover??0,me=R?.wind??0,J=Math.max(Z,ae),Ae=v>18&&J>.15,ne=ae>.12?vt(ae/Math.max(.01,ae+Z*.8),0,1):0;if(Ae&&i>0){const ee=he(22,165,vt((v-18)/202,0,1))*vt(J,.2,1);_a=Math.min(_a+ee*i,16);const ze=v/3.6;for(;_a>=1;){_a-=1;const be=Ds;Ds=(Ds+1)%qt;const Re=at()<.74,ke=(at()-.5)*(Re?.22:.15);qs[be]=ke,Wa[be]=.03+at()*.05,Os[be]=(Re?wn+.08:v0+.1)+(at()-.5)*.12,Es[be]=ke*3.8+(at()-.5)*.9-x*.75+me*1.1,Bs[be]=(Re?1.15:.65)+at()*(Re?1.85:.95)*vt(v/140,.4,1.3),D0[be]=2.6+ze*(Re?.26:.22)*(.75+at()*.5),Na[be]=0,ja[be]=.26+at()*.34,U0[be]=(Re?.13:.09)+at()*.14,W0[be]=ne}}let ye=!1;for(let ee=0;ee<qt;ee++){let ze=0,be=0;if(ja[ee]>0&&Na[ee]<ja[ee]){i>0&&(Na[ee]+=i,Bs[ee]-=4.2*i,Es[ee]*=Math.max(0,1-1.8*i),qs[ee]+=Es[ee]*i,Wa[ee]=Math.max(.02,Wa[ee]+Bs[ee]*i),Os[ee]+=D0[ee]*i);const ke=vt(Na[ee]/ja[ee],0,1);ke<1&&(ye=!0,ze=Math.sin(ke*Math.PI)*(1-ke*.35),be=U0[ee]*(.75+2.25*ke))}const Re=ee*4;for(let ke=0;ke<4;ke++){const De=(Re+ke)*3;Ba[De]=qs[ee],Ba[De+1]=Wa[ee],Ba[De+2]=Os[ee],Da[De]=be,Da[De+1]=ze,Da[De+2]=W0[ee]}}Ua.visible=ye,(ye||Ae)&&(E0.needsUpdate=!0,B0.needsUpdate=!0)}function mi(i,v,x,R){const Z=x>240?Ct:180;dn%=Z,fn.setDrawRange(0,Z*6),x>200?gn="continuous":x>160?gn="burst":gn="off";const ae=x/3.6;if(gn!=="off"&&i>0)if(gn==="burst"){if(Math.sin(v*8.4)*Math.sin(v*3.1+.7)>.12||Math.abs(R)>.35){const ne=he(95,220,vt((x-160)/40,0,1));for(Xo=Math.min(Xo+ne*i,18);Xo>=1;){Xo-=1;const ye=dn;dn=(dn+1)%Z,$a[ye]=(at()-.5)*.16,In[ye]=.025+at()*.04,Xa[ye]=wn+.06+(at()-.5)*.14,Qa[ye]=(at()-.5)*2.4-R*.9,pn[ye]=1.2+at()*3.4,ca[ye]=7.5+ae*.28+at()*5.5,la[ye]=0,ua[ye]=.16+at()*.24,js[ye]=.0085+at()*.0085,_s[ye]=.032+at()*.028}}}else{const J=At(200,220,x),Ae=he(445,740,J)+625*At(240,335,x);for(Xo=Math.min(Xo+Ae*i,24);Xo>=1;){Xo-=1;const ne=dn;dn=(dn+1)%Z;const ye=ne&3,ee=ye<2,ze=(ye&1)===0,be=ee?v0:wn,Re=ze?.228:wo+.006,ke=ha*1.15+ye*(Math.PI*.5)+(at()-.5)*.85,De=at()<.5?-1:1,Qe=ee?ze?.072:.078:ze?.105:.118;$a[ne]=De*(Qe*(.72+at()*.35)),In[ne]=wo+Math.sin(ke)*Re,Xa[ne]=be+Math.cos(ke)*Re;const We=5.4+at()*4.2,Ne=1.1+at()*1.4,St=Math.cos(ke)*We+Math.sin(ke)*Ne,kt=-Math.sin(ke)*We+Math.cos(ke)*Ne;Qa[ne]=De*(.65+at()*1.35)*(1+.46*J)-R*.8,pn[ne]=St*(1+.14*J),ca[ne]=kt+6.5+ae*(.15+.05*J),la[ne]=0,ua[ne]=.11+at()*.17,js[ne]=.009+at()*.0095,_s[ne]=(.026+at()*.024)*(1+.18*J)}}let me=!1;for(let J=0;J<Ct;J++){let Ae=0,ne=0,ye=0,ee=0,ze=0,be=0,Re=0,ke=0;if(ua[J]>0&&la[J]<ua[J]){i>0&&(la[J]+=i,pn[J]-=11.5*i,ca[J]+=18*i,$a[J]+=Qa[J]*i,In[J]+=pn[J]*i,Xa[J]+=ca[J]*i,In[J]<.018&&(In[J]=.018,pn[J]=Math.abs(pn[J])*.45));const Qe=vt(la[J]/ua[J],0,1);if(Qe<1){me=!0,Ae=(1-Qe)*(1-Qe*.35),ne=js[J]*(.65+.55*(1-Qe)),ye=$a[J],ee=In[J],ze=Xa[J];const We=_s[J];be=ye-Qa[J]*We,Re=Math.max(.01,ee-pn[J]*We),ke=ze-ca[J]*We}}const De=J*4;for(let Qe=0;Qe<4;Qe++){const We=(De+Qe)*3,Ne=(De+Qe)*2;Ha[We]=ye,Ha[We+1]=ee,Ha[We+2]=ze,Ka[We]=be,Ka[We+1]=Re,Ka[We+2]=ke,Ns[Ne]=ne,Ns[Ne+1]=Ae}}Ya.visible=me,(me||gn!=="off")&&(K0.needsUpdate=!0,Y0.needsUpdate=!0,$0.needsUpdate=!0)}function hi(i,v){const x=v?.headlight||"daytime";er=x;let R=0,Z=0,ae=0;x==="low"?R=.78:x==="high"?(R=1.25,Z=1):x==="fog"?(R=.18,ae=1.15):(x==="fog-low"||x==="low-fog")&&(R=.72,ae=1.05);const me=i>0?1-Math.exp(-i*7.5):1;Bn=he(Bn,R,me),_o=he(_o,Z,me),Dn=he(Dn,ae,me),z.uniforms.uGlow.value=.35+Bn*3.1,k.uniforms.uGlow.value=.12+Dn*3.4;const J=Bn>.02;V0.uniforms.uIntensity.value=Bn;const Ae=he(.88,1.65,_o),ne=he(-.095,-.025,_o);for(let ee=0;ee<Gs.length;ee++){const ze=Gs[ee];ze.visible=J,ze.scale.set(he(.95,1.25,_o),he(.85,1.15,_o),Ae),ze.rotation.x=ne}const ye=Dn>.02;G0.uniforms.uIntensity.value=Dn;for(let ee=0;ee<Is.length;ee++)Is[ee].visible=ye;L0.uniforms.uIntensity.value=Bn*.44,cn.visible=J,cn.position.z=he(-7.8,-13.5,_o),cn.scale.set(he(4.8,6.8,_o),1,he(12.5,22,_o)),R0.uniforms.uIntensity.value=Dn*.56,ta.visible=ye}function vi(i,v,x,R){const Z=vt(v/220,0,1),ae=vt((v-220)/130,0,1),me=At(220,270,v),J=At(260,350,v);oa.visible=v>260;const Ae=.86+.46*J+.026*Math.sin(i*23);oa.scale.set(Ae,Ae,1+.33*J);const ne=At(155,212,v),ye=R?.wet??0,ee=R?.lamps??.5,ze=vt(R?.day??c.uDay?.value??0,0,1),be=3.2+Z*14,Re=.85+.15*Math.sin(i*be)+me*(.26+.1*Math.sin(i*31)),ke=.72+.48*ee+.22*ye,De=he(1,.25,ze);P.uniforms.uGlow.value=(2.1+2.5*Z+.9*ne)*Re*ke,L.uniforms.uGlow.value=(1.7+1.8*Z)*Re*ke,Vn.uniforms.uIntensity.value=(.34+.34*Z+.24*ee)*Re*De,Vn.uniforms.uColor.value.lerpColors(Qr,Zr,.5+.5*Math.sin(i*10)).lerp(Xr,1-me),G.uniforms.uGlow.value=x?7.8:2.1+1.1*ee+.6*ne,o.updateMatrixWorld(!0),Za.copy(o.matrixWorld).invert();const Qe=vt(v/160,0,1),We=At(146,172,v),Ne=At(160,220,v),St=he(.9+.14*Math.sin(i*21),.96+.13*Math.sin(i*32)+.055*Math.sin(i*47),We),kt=(he(.18,.52,Qe)+We*1.14+Ne*1.06+.14*me+.34*ae)*he(St,.96,.68*ae),Tt=he(.75,1.46,ne)+.24*me+.21*ae,Ut=(he(.28,.62,Qe)+.44*We+.68*Ne)*(1+Ne*(St-.96)*.63);for(let Ft=0;Ft<I0.length;Ft++){const zt=I0[Ft];En.multiplyMatrices(Za,zt.nozzleMount.matrixWorld),En.decompose(Q0,Z0,ri),zt.mesh.position.copy(Q0),zt.mesh.quaternion.copy(Z0),zt.mesh.scale.set(Tt,Tt,Math.max(.08,kt)),zt.mat.uniforms.uTurbo.value=ne,zt.mat.uniforms.uIntensity.value=Ut}}function gi(i){n.visible=r.visible=s.visible=i,l.visible=i&&!va}function yi(i){va=!!i,it.visible=je.visible=!i,l.visible=n.visible&&!i;for(let x=0;x<dt.length;x++){const R=dt[x];R.gloveGroup.visible=!i,R.gauntlet.visible=Ce[x].visible=va,R.forearmGroup.scale.z=1,i?Ce[x].position.set(R.side*.28,.003,.059):Ce[x].position.set(R.side*.285,.004,.062)}const v=i?2*ln*6:0;Gn.setDrawRange(v,Ws.length-v),xe.visible=!!i,i?te.position.set(0,.14,-.06):te.position.set(0,0,0),Zs(),ts()}function xi(i,v,x,R,Z=0,ae=0){$s=Number.isFinite(Z)?Z:0,Ys=Number.isFinite(ae)?vt(ae,-.32,.32):0,n.position.copy(i),X0.makeBasis(x,R,si.copy(v).negate()),n.quaternion.setFromRotationMatrix(X0),o.rotation.z=$s,Q.rotation.y=Ys,Zs(),ts()}function nr(i,v,x,R=0,Z=!1,ae=null,me=!1){const J=Math.max(0,Number.isFinite(i)?i:0),Ae=vt(Number.isFinite(x)?x:0,0,350),ne=Number.isFinite(R)?R:0,ye=ae?.wind??.2;if(tr=Ae,J>0){const be=Ae/3.6/wo;ha+=be*J,es+=(3.2+Ae*.145+ye*5.2)*J,Ho=he(Ho,ne,1-Math.exp(-J*11))}else Ho=ne;Me.rotation.x=-ha,Ue.rotation.x=-ha,_t=At(80,145,Ae);const ee=Math.sin(v*(28+Ae*.22))*.003;ft.rotation.x=he(-.31,-.94,_t)+ee,ft.position.y=he(.83,.805,_t),ft.position.z=he(.24,.18,_t),ot.rotation.x=he(1.18,1.86,_t);const ze=vt(-Ho*.45,-.55,.55);if(ui(_t,ze),fi(v,Ae,ye),so.updateMatrix(),Qo.copy(ii).applyMatrix4(so.matrix),or(fe,Qo.x,Qo.y+.014*_t,Qo.z+.018*_t,1.38,.08,0,Ae,Ho,ye,.22,_t,-.055,.96),Qo.copy(ci).applyMatrix4(so.matrix),or(ge,Qo.x,Qo.y+.022*_t,Qo.z+.022*_t,.88,.062,1.85,Ae,Ho,ye,.28,_t,.055,-.88),J>0){const be=1-Math.exp(-18*J);Xs=he(Xs,Z?.145:0,be),Qs=he(Qs,me&&!Z?.19:0,be),dt[0].lever.rotation.y=Xs,dt[1].palm.rotation.x=Qs}Zs(),hi(J,ae),vi(v,Ae,!!Z,ae),pi(v,Ae,Ho),di(J,Ae,Ho,ae),mi(J,v,Ae,Ho),ts()}function bi(i){n.position.sub(i),ts()}function wi(){return{tuck:_t,sparkMode:gn,headlightMode:er,wheelSpinRad:ha,speedKmh:tr,roll:$s,steerAngle:Ys}}function Mi(){t.remove(n),e.remove(r,s,l);const i=new Set,v=new Set;for(const x of[n,r,s,l])x.traverse(R=>{R.isMesh&&(R.geometry&&i.add(R.geometry),R.material&&(Array.isArray(R.material)?R.material.forEach(Z=>v.add(Z)):v.add(R.material)))});i.forEach(x=>x.dispose()),v.forEach(x=>x.dispose())}return nr(0,0,90,0,!1,null),{root:n,fxGround:r,fxBody:s,fxHead:l,setFirstPerson:yi,setVisible:gi,setPose:xi,update:nr,recenter:bi,getState:wi,dispose:Mi}}const en=4,Yc=3.6,Nt=40,Tn=480,k0=2*Math.PI,Or=3360,z0=k0/Or,La=[[18,6],[10,4],[7,2]],Ra=[[3.2,2],[1.4,3],[1.25,7]],Er=(t,e)=>(t%e+e)%e;function Eo(t,e,c){let n=0;for(let o=0;o<e.length;o++){const r=e[o],s=r[1],l=s*z0;n+=r[0]*(c===0?Math.sin(s*t):c===1?l*Math.cos(s*t):-l*l*Math.sin(s*t))}return n}const y0=[],tn=512,Br=new Float64Array(tn),Dr=new Float64Array(tn);let Ur=0;for(let t=0;t<tn;t++){const e=k0*t/tn,c=Eo(e,La,1),n=Eo(e,Ra,1),o=Eo(e,La,2),r=Eo(e,Ra,2),s=Math.sqrt(1-c*c-n*n);Br[t]=s,Ur+=s/tn;const l=-(c*o+n*r)/s;Dr[t]=-n*(s*o-c*l)/(1-n*n)}for(let t=1;t<=100;t++){let e=0,c=0;for(let o=0;o<tn;o++){const r=k0*t*o/tn;e+=Br[o]*Math.cos(r),c+=Dr[o]*Math.sin(r)}const n=2/(tn*t*z0);e*=n,c*=n,Math.abs(e)+Math.abs(c)>1e-12&&y0.push([t,e,c])}const Wr=t=>(t-1.5)*Yc;function x0(t){const e=Er(t,Tn);return e>=40&&e<200?"cableBridge":e>=280&&e<400?"barrier":"open"}function To(t,e={}){const c=z0*Er(t,Or),n=Eo(c,La,1),o=Eo(c,Ra,1),r=Math.sqrt(1-n*n-o*o),s=Math.sqrt(1-o*o),l=n/s,a=r/s,u=Eo(c,La,2),p=Eo(c,Ra,2),m=-(n*u+o*p)/r,f=(r*u-n*m)/(s*s*s),y=-.055*Math.tanh(f*380);let b=-Ur*t,A=y;for(let q=0;q<y0.length;q++){const S=y0[q],P=S[0]*c;b-=S[1]*Math.sin(P),A+=S[2]*(1-Math.cos(P))}const h=Math.sin(A),M=Math.cos(A);return(e.pos??=new ie).set(Eo(c,La,0),Eo(c,Ra,0),b),(e.tangent??=new ie).set(n,o,-r),(e.right??=new ie).set(a*M-l*o*h,s*h,l*M+a*o*h),(e.up??=new ie).crossVectors(e.right,e.tangent),e.s=t,e.bank=y,e.curvature=f,e.zone=x0(t),e}const b0=t=>.055*(1-(t/7.2)**2);function Kn(t,e,c=0,n){const o=To(t,n),r=Wr(e);return o.pos.addScaledVector(o.right,r).addScaledVector(o.up,b0(r)+c),o}const Nr=["#c27867","#658db8","#967fb2","#be9d63","#5da8a2","#ba6f79","#6f94ab","#89a874"],Ms=[{type:"sedan",length:4.5,width:1.84,height:1.42,r:.315,front:-1.39,rear:1.37},{type:"suv",length:4.75,width:1.96,height:1.78,r:.375,front:-1.46,rear:1.45},{type:"coupe",length:4.45,width:1.92,height:1.24,r:.32,front:-1.36,rear:1.39},{type:"van",length:5.4,width:2.04,height:2.48,r:.38,front:-1.81,rear:1.61}],$c=14,jr=.45,w0=.65,hs=1.6,wa=56,fr=(1<<en)-1,Ma={casual:{max:6,interval:1.4,jitter:1,slow:.4,medium:.8,ranges:[62,90,92,122,125,148]},challenge:{max:12,interval:.25,jitter:.14,slow:.54,medium:.74,ranges:[44,78,84,116,140,174]}};function M0(t,e,c,n,o,r){let s=0,l=1;const a=e-t,u=n-c;if(a===0){if(Math.abs(t)>o)return!1}else{const f=(-o-t)/a,y=(o-t)/a;s=Math.max(s,Math.min(f,y)),l=Math.min(l,Math.max(f,y))}if(u===0)return Math.abs(c)<=r&&s<=l;const p=(-r-c)/u,m=(r-c)/u;return Math.max(s,Math.min(p,m))<=Math.min(l,Math.max(p,m))}class Va{vertices=[];quad(e,c,n,o){this.vertices.push(...e,...c,...n,...e,...n,...o)}join(e,c){for(let n=0;n<e.length;n++){const o=(n+1)%e.length;this.quad(e[n],e[o],c[o],c[n])}}loft(e){for(let o=1;o<e.length;o++)this.join(e[o-1],e[o]);const c=e[0],n=e.at(-1);for(let o=2;o<c.length;o++)this.vertices.push(...c[0],...c[o],...c[o-1],...n[0],...n[o-1],...n[o])}box(e,c,n,o,r,s,l=0,a=0){const u=Math.cos(a),p=Math.sin(a),m=Math.min(l,o*.49,r*.49),f=o/2,y=r/2,b=m?[[-f+m,-y],[f-m,-y],[f,-y+m],[f,y-m],[f-m,y],[-f+m,y],[-f,y-m],[-f,-y+m]]:[[-f,-y],[f,-y],[f,y],[-f,y]];this.loft([-s/2,s/2].map(A=>b.map(([h,M])=>[e+u*h-p*M,c+p*h+u*M,n+A])))}geometry(){const e=new Gt;return e.setAttribute("position",new wt(this.vertices,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function Xc(t){const e=new Va,c=new Va,n=(r,s)=>Array.from({length:24},(l,a)=>{const u=a*Math.PI/12;return[r,Math.cos(u)*s,Math.sin(u)*s]}),o=[[-.112,.77],[-.095,.94],[-.068,1],[.068,1],[.095,.94],[.112,.78],[.11,.67],[.09,.61]];for(let r=1;r<o.length;r++){const[s,l]=o[r-1],[a,u]=o[r];e.join(n(s,t*l),n(a,t*u))}e.loft([n(-.11,t*.79),n(.089,t*.66)]),c.join(n(.09,t*.665),n(.114,t*.655)),c.join(n(.114,t*.655),n(.114,t*.565)),c.loft([n(.09,t*.19),n(.122,t*.19)]);for(let r=0;r<5;r++){const s=r*Math.PI*.4;for(const l of[-1,1]){const a=(p,m)=>[.112,Math.cos(m)*t*p,Math.sin(m)*t*p],u=s+l*.17;c.quad(a(.15,s-.2),a(.6,u-.072),a(.6,u+.072),a(.15,s+.2))}}return[e.geometry(),c.geometry()]}function Qc(t){const{type:e,width:c,height:n,length:o,r,front:s,rear:l}=t,a=c/2,u=o/2,p=e==="suv",m=e==="coupe",f=e==="van",y={};for(const O of["paint","glass","trim","alloy","head","fog","tail","stop","left","right"])y[O]=new Va;const{paint:b,glass:A,trim:h,alloy:M,head:q,fog:S,tail:P,stop:L}=y;function G(O,Q,te){O.loft(te.map(([pe,le,xe,ve])=>[[-le+ve,Q,pe],[le-ve,Q,pe],[le,Q+ve,pe],[le,xe-ve,pe],[le-ve,xe,pe],[-le+ve,xe,pe],[-le,xe-ve,pe],[-le,Q+ve,pe]]))}const z=f?1.12:p?1.06:m?.77:.88,k=f?2.04:p?n-.105:n,C=a-.082;if(f){G(b,.3,[[-u+.04,.83,1.04,.1],[-u+.21,C,z,.1],[-.87,C,z,.08]]);const O=y.cargo=new Va;G(O,.69,[[-.86,a-.09,n-.08,.1],[-.76,a-.025,n,.11],[u-.17,a-.025,n,.11],[u-.085,a-.09,n-.06,.09]]),h.box(0,.52,.7,1.78,.34,3.82,.08),h.box(0,1.56,u-.078,1.82,1.64,.033,.055);for(const Q of[-1,1]){O.box(.447*Q,1.56,u-.053,.864,1.57,.045,.03),M.box(.29*Q,1.56,u-.023,.043,1.42,.032),h.box(.29*Q,1.12,u-.015,.16,.074,.03);for(let te=0;te<6;te++)M.box(Q*(a-.022),.92+te*.25,.92,.044,.045,3.26,.012);for(const te of[-.7,2.47])M.box(Q*(a-.026),1.57,te,.045,1.61,.078);P.box(Q*.78,2.345,u-.047,.15,.069,.077,.02),q.box(Q*.78,2.35,-.824,.15,.078,.08,.02)}}else{const O=m?.5:p?.92:.65;G(b,m?.135:p?.265:.205,[[-u+.055,a-.19,O,.088],[-u+.26,a-.075,O+.065,.105],[s,a-.035,z-.05,.104],[-.71,a-.049,z,.092],[.59,a-.052,z+.012,.097],[l,a-.029,z+.036,.1],[u-.26,a-.061,z+.015,.096],[u-.05,a-.132,z-(m?.045:.018),.067]])}const[I,W,X,ce]=f?[-2.56,-2.29,-1.04,-.94]:p?[-1.34,-.71,1.77,2.2]:m?[-1.32,-.41,.48,1.86]:[-1.26,-.53,.8,1.67],E=z-.034,H=k-.069,w=C-(p||f?.082:.167),D=(O,Q,te,pe)=>[[-Q,O,te],[Q,O,te],[Q,O,pe],[-Q,O,pe]],se=D(E,C,I,ce),re=D(H,w,W,X);A.join(re,se),G(b,H-.012,[[W-.04,w+.015,k-.02,.022],[W+.13,w,k,.035],[X-.09,w,k,.035],[X+.066,w+.014,k-.024,.022]]);for(const O of[-1,1]){const Q=(te,pe,le,xe)=>{const ve=O*(C+.009),Ge=O*(w+.01),Se=[ve,E,te-le],we=[ve,E,te+le],Me=[Ge,H,pe+le],Te=[Ge,H,pe-le];O>0?xe.quad(Se,Te,Me,we):xe.quad(Se,we,Me,Te)};if(Q(I,W,.057,b),Q(ce,X,m?.11:.085,b),f||Q(m?.17:.235,m?.14:.27,.045,h),p&&Q(1.27,1.23,.041,h),M.box(O*C,z+.009,(I+ce)/2,.028,.023,ce-I),b.box(O*(a-.075),z+.106,I+.29,.15,.096,.205,.038),h.box(O*(a-.054),z-.125,f?-1.15:.07,.035,.04,.18,.012),!m&&!f&&h.box(O*(a-.041),z-.104,1.1,.034,.04,.17,.012),h.box(O*(a-.067),f?.36:m?.175:p?.305:.232,(s+l)/2,.108,.105,l-s-.54,.032),p){for(const te of[-.45,1.42])h.box(O*.68,k+.029,te,.09,.058,.13);M.box(O*.68,k+.073,.48,.071,.064,2.31,.023)}for(const te of[s,l]){const pe=p?6:14,le=(xe,ve,Ge)=>{const Se=xe*Math.PI/pe,we=Math.sin(Se),Me=Math.cos(Se),Te=p?1/Math.max(.81,Math.abs(we),Math.abs(Me)):1;return[O*Ge,r+we*ve*Te,te+Me*ve*Te]};for(let xe=0;xe<pe;xe++){const ve=xe+1,Ge=(Se,we,Me,Te)=>{const Ie=le(xe,we,Te),Ce=le(xe,Me,Te),je=le(ve,Me,Te),gt=le(ve,we,Te);we?O>0?Se.quad(Ie,gt,je,Ce):Se.quad(Ie,Ce,je,gt):O>0?Se.vertices.push(...Ie,...je,...Ce):Se.vertices.push(...Ie,...Ce,...je)};Ge(h,0,r+.043,a-.024),Ge(p||f?h:b,r+.012,r+(p?.083:.052),a)}}}const _=f?.415:p?.443:m?.255:.33;h.box(0,_,-u+.117,c-.25,.19,.21,.063),h.box(0,_,u-.11,c-.22,.187,.194,.06),M.box(0,_-.064,u-.022,m?1.32:1.05,.044,.04,.014);const T=f?.82:p?.788:m?.441:.553;h.box(0,T-.048,-u+.055,.89,m?.099:.214,.084,.038);for(let O=0;O<(m?1:3);O++)M.box(0,T-.105+O*.057,-u+.009,.756,.018,.015);const V=f?.584:p?.926:m?.625:.717;h.box(0,V,u-.066,c-.22,.145,.102,.039),!f&&!p&&P.box(0,V,u-.02,1.46,m?.032:.045,.032,.01),M.box(0,V-.149,u-.024,.385,.122,.041,.018);for(const O of[-1,1]){const Q=O<0?y.left:y.right;if(q.box(O*(a-.289),T,-u+.054,.341,m?.067:.114,.106,.026,O*(m?.16:.045)),S.box(O*(a-.285),_,-u+.021,.21,.056,.042,.021),Q.box(O*(a-.101),T,-u+.067,.085,.091,.13,.02),Q.box(O*(a-.109),V,u-.056,.106,.094,.112,.019),P.box(O*(a-.3),V,u-.041,.291,m?.061:.104,.082,.024,O*(m?.22:0)),p&&P.box(O*.77,1.146,u-.063,.095,.51,.1,.029),m){h.box(O*.52,.87,1.89,.071,.306,.143,.025),h.box(O*.868,1.05,1.94,.044,.191,.38,.02);for(let te=0;te<3;te++)M.box(O*(.26+te*.128),.219,u-.052,.03,.145,.1,.012)}}m&&(y.wing=new Va,y.wing.box(0,1.033,1.96,1.762,.069,.306,.024)),p&&b.box(0,H+.029,1.95,1.58,.075,.465,.028);const d=f?u-.024:p?2.173:m?2.115:1.67;L.box(0,f?2.31:p?H:m?1.031:z+.046,d,.65,.054,.047,.016);const N={};for(const O in y)N[O]=y[O].geometry();return{spec:t,geometry:N,wheels:Xc(r)}}function Zc(t,e,c){const n=Ms.map(Qc),o=new Set;function r(z,k,C=0,I=z,W=0){const X=qa(c,{color:z,id:k,spec:C,emission:I,strength:W,protect:!0,speedProtect:!1,pulse:0});return o.add(X),X}const s=Nr.map(z=>r(z,.27,.41)),l={paint:s[0],glass:r("#244052",.53,.82),trim:r("#263340",.14,.11),alloy:r("#bdc8c6",.67,.63),cargo:r("#e8e5d9",.39,.17),wing:r("#31405a",.86,.62),head:r("#cadada",.77,.27,"#fff4d6"),fog:r("#d4ad74",.77,.13,"#ffbe50"),tail:r("#ab283b",.77,.23,"#ff192c"),stop:r("#771b2e",.77),left:r("#a66428",.77)};l.right=l.left;const a=r("#ff3428",.77,0,"#ff1120",8.7),u=r("#ffae36",.77,0,"#ff9c11",6.4),p=r("#1f2934",.14,.04),m=r("#a6b9c3",.66,.72),f=ws(c,{color:"#ffedbe",falloff:2.6,softSpan:.055}),y=new Ls(4.5,9).rotateX(-Math.PI/2),b=new Ee,A=new Ee;t.add(b),e.add(A);const h=Kn(0,0),M=new uo,q=new ie;function S(){const z=new Ee,k=new Ee,C={},I=[],W=new ut(y,f);b.add(z),A.add(W),z.add(k),z.visible=W.visible=!1;function X(ce,E,H){const w=new ut(E,H);return w.layers.enable(1),ce.add(w),w}for(const ce in l)C[ce]=X(k,n[0].geometry[ce]||n[0].geometry.paint,l[ce]);for(let ce=0;ce<4;ce++){const E=new Ee;z.add(E),I.push(E);for(const H of[p,m]){const w=X(E,n[0].wheels[0],H);ce&1||(w.rotation.y=Math.PI)}}return{car:z,body:k,parts:C,axles:I,spot:W}}function P(z,k,C){const{geometry:I,wheels:W,spec:X}=n[k],{car:ce,parts:E,axles:H}=z;ce.visible=!0;for(const w in E)E[w].visible=!!I[w],I[w]&&(E[w].geometry=I[w]);E.paint.material=s[C];for(let w=0;w<4;w++){const D=H[w];D.position.set((w&1?1:-1)*(X.width/2-.125),X.r,w<2?X.front:X.rear),D.children[0].geometry=W[0],D.children[1].geometry=W[1]}}function L(z,k,C){const I=C.headlight,W=I!=="daytime",X=I==="fog"||I==="low-fog"||I==="fog-low";l.head.uniforms.uGlow.value=I==="high"?4.5:I==="fog"?.8:W?2.8:0,l.fog.uniforms.uGlow.value=X?3.8:0,l.tail.uniforms.uGlow.value=W?2.5:.44,f.uniforms.uIntensity.value=I==="high"?.59:X?.46:.31;for(let ce=0;ce<z.length;ce++){const E=z[ce];if(!E.active)continue;const{car:H,body:w,parts:D,axles:se,spot:re,spec:_}=E,T=Vt.lerp(E.prevS,E.s,k),V=Vt.lerp(E.prevLane,E.lane,k),{pos:d,right:N,up:O,tangent:Q}=Kn(T,V,0,h);H.position.copy(d).sub(c.uOriginOffset.value),M.makeBasis(N,O,q.copy(Q).negate()),H.quaternion.setFromRotationMatrix(M);const te=E.state==="evading"?E.clock/w0:0,pe=(E.targetLane-E.from)*Math.sin(Math.PI*te);H.rotateY(-.085*pe),w.rotation.z=.064*pe*Math.cos(te*Math.PI);const le=-(E.spin-(E.s-T)/_.r);for(let ve=0;ve<4;ve++)se[ve].rotation.x=le;D.stop.material=E.braking?a:l.stop,D.tail.material=E.braking?a:l.tail;const xe=E.signal!==0&&(E.clock+(E.state==="evading"?jr:0))*3.2%1<.52;D.left.material=xe&&E.signal<0?u:l.left,D.right.material=xe&&E.signal>0?u:l.right,re.visible=W,W&&(re.quaternion.copy(H.quaternion),re.position.copy(H.position).addScaledVector(Q,_.length*.5+3.4).addScaledVector(O,.072))}}function G(){t.remove(b),e.remove(A);for(const z of n){for(const k in z.geometry)z.geometry[k].dispose();for(const k of z.wheels)k.dispose()}o.forEach(z=>z.dispose()),f.dispose(),y.dispose()}return{makeSlot:S,fit:P,present:L,dispose:G}}function Jc(t,e,c){const n=Zc(t,e,c),o=Array.from({length:$c},(w,D)=>({...n.makeSlot(),slot:D,active:!1,serial:0,spec:Ms[0],s:0,prevS:0,lane:0,prevLane:0,from:0,targetLane:0,mask:0,v:0,cruise:0,state:"cruising",signal:0,clock:0,spin:0,braking:!1,passed:!1,considered:!1})),r=new Array(o.length);let s=Ma.casual,l=0,a=0,u=0,p=0,m=0,f=0,y=0,b=0;function A(){return b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296}function h(){return s.interval+s.jitter*A()}function M(w){w.active=w.car.visible=w.spot.visible=!1,l--}function q(w,D){for(let se=-1;se<o.length;se++){if(se>=0&&!o[se].active)continue;const re=se<0?w:o[se].s;if(re>w||w-re>wa)continue;let _=D;for(let T=0;T<o.length;T++){const V=o[T];V.active&&V.s>=re&&V.s-re<=wa&&(_|=V.mask)}if(_===fr)return!0}return!1}function S(w,D,se,re,_=!1){let T=0;for(;o[T].active;)T++;const V=o[T];return V.active=!0,l++,V.serial=++u,V.spec=Ms[re],V.s=V.prevS=w,V.lane=V.prevLane=V.from=V.targetLane=D,V.mask=1<<D,V.v=V.cruise=se/3.6,V.state="cruising",V.clock=V.signal=V.spin=0,V.passed=V.braking=!1,V.considered=_,n.fit(V,re,Math.floor(A()*Nr.length)),V.slot}function P(w="casual",D=0){if(w!=="casual"&&w!=="challenge")throw new RangeError("Invalid mode");for(let se=0;se<o.length;se++)o[se].active&&M(o[se]);s=Ma[w],a=m=0,b=83617,s===Ma.casual?(S(D+26,2,83,0),S(D+53,0,139,2),S(D+83,0,89,1),S(D+130,3,70,3)):(S(D+29,2,54,3),S(D+45,0,158,2),S(D+66,3,72,1),S(D+86,0,68,1),S(D+111,1,150,2),S(D+128,3,48,3),S(D+151,1,62,1),S(D+174,2,104,0)),p=h()}function L(w,D,se){const re=s===Ma.challenge,_=A(),T=_<s.slow?0:_<s.medium?2:4,V=Vt.lerp(s.ranges[T],s.ranges[T+1],A()),d=T===4?2:T===0&&A()<.58?3:re&&T===0?1:A()<.5?0:1,N=V>D+8&&A()<.75;for(let O=0;O<(re?24:12);O++){const Q=T===4?Math.floor(A()*2):re&&T===0&&O<2?2+Math.floor(A()*2):Math.floor(A()*en),te=w+(N?-71+A()*12:177+se+A()*(re?58:147)),pe=1<<Q;if(q(te,pe))continue;let le=!0;for(let xe=0;xe<o.length;xe++){const ve=o[xe];if(ve.active&&ve.mask&pe&&Math.abs(ve.s-te)<(re?15:19)){le=!1;break}}if(le){S(te,Q,V,d);return}}}function G(w,D,se,re,_=0){if(!Number.isInteger(D)||D<0||D>=en||!Number.isFinite(se)||!Number.isFinite(re)||re<0||!Number.isInteger(_)||!Ms[_])throw new RangeError("Invalid test car");const T=w+se,V=1<<D;for(let d=0;d<o.length;d++){const N=o[d];N.active&&N.mask&V&&Math.abs(N.s-T)<12&&M(N)}for(;l>=s.max||q(T,V);){let d=null;for(let N=0;N<o.length;N++){const O=o[N];!O.active||l<s.max&&Math.abs(O.s-T)>wa||(!d||Math.abs(O.s-w)>Math.abs(d.s-w))&&(d=O)}M(d)}return S(T,D,re,_,!0)}function z(w,D,se){for(let re=0;re<o.length;re++){const _=o[re];_.active&&(_.serial===se||_.mask&1<<D&&Math.abs(_.s-w)<=55)&&M(_)}}function k(w,D,se){if(D<0||D>=en)return!1;const re=1<<D;for(let _=0;_<o.length;_++){const T=o[_];if(T===w||!T.active||!(T.mask&re))continue;const V=T.s-w.s,d=(w.spec.length+T.spec.length)*.5+(se?60:6);if(M0(V,V+(T.v-w.v)*hs,0,0,d,0))return!1}return!q(w.s,re|w.mask)}function C(w,D){w.from=w.lane=w.targetLane=D,w.mask=1<<D,w.clock=w.signal=0,w.state="cruising"}function I(w,D,se,re,_){if(w.state==="signaling"){if(w.clock+=D,w.clock+1e-9>=jr){if(!k(w,w.targetLane,!1)){C(w,w.from);return}w.state="evading",w.clock=0,a++}return}if(w.state==="evading"){w.clock+=D;const N=Math.min(1,w.clock/w0);w.lane=w.from+w.signal*N*N*(3-2*N),w.clock+1e-9>=w0&&C(w,w.targetLane);return}let T=!1,V=!1;for(let N=0;N<o.length;N++){const O=o[N];if(!O.active||O.s<=w.s||!(w.mask&O.mask)||w.cruise<=O.v)continue;const Q=O.s-w.s;if(M0(Q,Q+(O.v-w.cruise)*hs,0,0,(w.spec.length+O.spec.length)*.5+5,0)){T=!0;break}}if(!T&&s===Ma.casual&&!w.considered&&m>1.2&&Math.abs(re-w.lane)<.25&&w.s-se>22&&w.s-se<52&&_>w.v*3.6+10&&(w.considered=!0,V=A()<.09),!T&&!V)return;let d=w.from-1;!k(w,d,V)&&(d=w.from+1,!k(w,d,V))||(w.targetLane=d,w.signal=d-w.from,w.mask|=1<<d,w.state="signaling",w.clock=0)}function W(w,D,se){let re=w.cruise,_=1/0,T=w.mask,V=!1;for(let N=D-1;N>=0;N--){const O=r[N],Q=O.prevS-w.prevS;if(O.mask&w.mask){const te=(w.spec.length+O.spec.length)*.5+2;_=Math.min(_,O.s-te),re=Math.min(re,O.v+Math.max(0,Q-te-2)/hs)}T|=O.mask,T===fr&&(V=!0),V&&(_=Math.min(_,O.s-wa-.001),re=Math.min(re,O.v+Math.max(0,Q-wa-1)/hs))}const d=w.v;w.v=Math.max(0,Math.min(d+se*3.4,Math.max(d-se*11,re),(_-w.s)/se)),w.braking=w.v<d-.001,w.s+=w.v*se,w.spin=(w.spin+w.v*se/w.spec.r)%(Math.PI*2)}function X(w,D,se,re){Math.abs(re-f)<.05&&Math.abs(se-y)<.001?m+=w:m=0,f=re,y=se;let _=0;for(let V=0;V<o.length;V++){const d=o[V];if(!d.active)continue;d.prevS=d.s,d.prevLane=d.lane,I(d,w,D,se,re);let N=_++;for(;N>0&&r[N-1].s<d.s;)r[N]=r[N-1],N--;r[N]=d}const T=108*Vt.clamp((re-220)/130,0,1);for(let V=0;V<_;V++){const d=r[V];W(d,V,w),(d.s<D-75||d.s>D+360+T)&&M(d)}p-=w,p<=0&&l<s.max&&(L(D,re,T),p=h())}function ce(w){return o.filter(D=>D.active).map(D=>({slot:D.slot,type:D.spec.type,lane:D.lane,targetLane:D.targetLane,relS:D.s-w,speed:D.v*3.6,braking:D.braking,signal:D.signal}))}function E(w){for(let D=0;D<o.length;D++){const se=o[D];se.active&&(se.car.position.sub(w),se.spot.position.sub(w))}}function H(){for(let w=0;w<o.length;w++)o[w].active&&M(o[w]);n.dispose()}return P(),{slots:o,reset:P,step:X,spawnTrafficTest:G,clearRecovery:z,snapshot:ce,recenter:E,dispose:H,present(w,D){n.present(o,w,D)},get max(){return s.max},get active(){return l},get avoidances(){return a}}}const zs=1.9,P0=Ye+`
in vec3 position;
uniform mat4 modelViewMatrix,projectionMatrix;
uniform float uAge;
out vec2 vP;
out float vLife;
`,C0=Ye+$t+`
in vec2 vP;
in float vLife;
out vec4 result;
`,el=P0+`
void main(){
  vLife=min(1.,uAge/.65);
  vP=position.xy;
  float radius=.55+6.9*vLife*(1.6-.6*vLife);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(vP.x*radius,.105,-vP.y*radius,1.);
}`,tl=C0+`
void main(){
  float d=length(vP)-.87;
  float edge=exp(-abs(d)*63.);
  float halo=exp(-abs(d+.045)*15.);
  vec3 radiance=vec3(.68,3.2,4.1)*edge+vec3(3.4,1.19,.22)*halo;
  result=vec4(radiance,(1.-vLife)*softVisibility(.075));
}`,pr=P0+`
in vec4 aJet;
uniform float uSmoke;
out float vSeed;
void main(){
  float q=aJet.w;
  vSeed=q*37.;
  float delay=mix(.18*q,.115+.34*q,uSmoke);
  float duration=mix(.58+.39*q,1.33+.09*q,uSmoke);
  float t=max(0.,uAge-delay);
  vLife=clamp(t/duration,0.,1.);
  float spread=1.-exp(-t*mix(5.2,2.1,uSmoke));
  vec3 center=vec3(0.,.73,0.)+aJet.xyz*spread;
  center.y+=t*mix(.84,1.92,uSmoke);
  center.z+=t*uSmoke*.84;
  vec4 eye=modelViewMatrix*vec4(center,1.);
  float size=(.22+spread*(.77+.50*q))*(1.+uSmoke*.28);
  float angle=vSeed+t*(q*4.-2.);
  vP=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*position.xy;
  eye.xy+=position.xy*size;
  gl_Position=projectionMatrix*eye;
}`,dr=C0+`
in float vSeed;
uniform float uSmoke;
void main(){
  vec2 p=vP;
  float folds=sin(9.*p.x+vSeed+sin(p.y*6.))*cos(8.*p.y+vLife*5.);
  float r=length(p)+.072*folds+.032*sin(p.x*19.+p.y*12.+vSeed);
  float opacity=(1.-smoothstep(.48,1.,r))*smoothstep(0.,.09,vLife)
    *(1.-smoothstep(.42,1.,vLife))*softVisibility(.46);
  float heat=clamp(1.-vLife*.98-.56*r,0.,1.);
  vec3 fire=mix(vec3(.68,.022,.009),vec3(4.3,.84,.046),smoothstep(.08,.53,heat));
  fire=mix(fire,vec3(6.8,4.9,2.6),smoothstep(.56,.91,heat));
  vec3 soot=mix(vec3(.024,.032,.047),vec3(.19,.21,.24),clamp(.28+.36*r+.19*folds+.18*p.y,0.,1.));
  result=vec4(mix(fire,soot,uSmoke),opacity*mix(.58,.82,uSmoke));
}`,ol=P0+`
in vec4 aJet;
void main(){
  float t=max(0.,uAge-aJet.w*.11);
  vLife=clamp(t/(.66+.63*aJet.w),0.,1.);
  vec3 head=vec3(0.,.83,0.)+aJet.xyz*t;
  head.y-=10.5*t*t;
  vec3 velocity=aJet.xyz-vec3(0.,21.*t,0.);
  vec4 eye=modelViewMatrix*vec4(head,1.);
  vec3 dir=mat3(modelViewMatrix)*velocity;
  vec2 side=vec2(dir.y,-dir.x)/max(.01,length(dir.xy));
  vP=position.xy;
  eye.xyz-=dir*(1.-vP.y)*min(.026,.5*t);
  eye.xy+=side*vP.x*(.014+.013*aJet.w);
  if(head.y<.04)vLife=1.;
  gl_Position=projectionMatrix*eye;
}`,nl=C0+`
void main(){
  float streak=(1.-vP.x*vP.x)*(.5+.5*vP.y)*(1.-vLife*vLife);
  result=vec4(mix(vec3(5.6,1.4,.09),vec3(10.,6.4,1.8),vP.y*.5+.5),streak*softVisibility(.11));
}`;function al(t,e,c){const n=new Ee,o=new Ee,r=de(0),s=new uo,l=new ie,a=new ie,u=new Ls(2,2);function p(k,C,I,W=!1){const X=new Cr;if(X.setIndex(u.index),X.setAttribute("position",u.attributes.position),X.instanceCount=I,I>1){const H=new Fr(new Float32Array(I*4),4);for(let w=0;w<I;w++){const D=w*2.4,se=w/I,re=I===36?6+Math.random()*13:.3+Math.random()*1.37,_=I===36?1.3+Math.random()*11:Math.random()*1.29;H.setXYZW(w,re*Math.sin(D),_,re*Math.cos(D),se)}X.setAttribute("aJet",H)}const ce=rt(k,C,{...c,uAge:r,uSmoke:de(+W)},{transparent:!0,depthTest:!1,depthWrite:!1,blending:W?Ni:Do}),E=new ut(X,ce);return E.frustumCulled=!1,E.renderOrder=10+o.children.length,o.add(E),E}const m=p(el,tl,1),f=p(pr,dr,12,!0),y=p(pr,dr,16),b=p(ol,nl,36),A=qa(c,{color:"#b4c6cf",id:.69,spec:.9,finish:2}),h=qa(c,{color:"#249c7b",id:.33,spec:.62}),M=[new bs,new Wi(.71)],q=Array.from({length:14},(k,C)=>{const I=new ut(M[C%2],C%3?h:A);I.layers.enable(1),n.add(I);const W=new ie(.09+Math.random()*.24,.064+Math.random()*.07,.095+Math.random()*.21);return{mesh:I,size:W,velocity:new ie,rotation:new ie}});t.add(n),e.add(o);function S(){n.visible=o.visible=!1,r.value=0,a.set(0,0,0)}function P(k,C,I,W){s.makeBasis(C,I,l.copy(W).negate()),n.position.copy(k),o.position.copy(k),n.quaternion.setFromRotationMatrix(s),o.quaternion.copy(n.quaternion),n.visible=o.visible=!0,r.value=0;for(let X=0;X<q.length;X++){const{mesh:ce,size:E,velocity:H,rotation:w}=q[X],D=X*2.4,se=2.3+Math.random()*4.4;ce.scale.copy(E),ce.position.set(0,.66,.05),ce.rotation.set(D,D*.32,0),H.set(Math.sin(D)*se,2.4+Math.random()*6.2,Math.cos(D)*se*.74),w.set(6+Math.random()*11,-8+Math.random()*15,4+Math.random()*14)}L(0)}function L(k){if(!o.visible)return;const C=r.value+=k;if(C+1e-9>=zs){S();return}m.visible=C<.65,y.visible=C<1.16,f.visible=C>.11,b.visible=C<1.4;const I=.19*Math.exp(-4.7*C);a.set(Math.sin(C*121+.8),Math.cos(C*145)*.69,Math.sin(C*81)*.53).multiplyScalar(I);for(let W=0;W<q.length;W++){const{mesh:X,size:ce,velocity:E,rotation:H}=q[W];E.y-=16.8*k,X.position.addScaledVector(E,k),X.position.y<=.06&&E.y<0&&(X.position.y=.06,E.y*=-.42,E.x*=.7,E.z*=.7,H.multiplyScalar(.68)),X.rotation.x+=H.x*k,X.rotation.y+=H.y*k,X.rotation.z+=H.z*k,X.scale.copy(ce).multiplyScalar(Math.min(1,(zs-C)/.32))}}function G(k){n.position.sub(k),o.position.sub(k)}function z(){S(),t.remove(n),e.remove(o);for(const k of o.children)k.material.dispose(),k.geometry.dispose();u.dispose(),A.dispose(),h.dispose(),M[0].dispose(),M[1].dispose()}return S(),{trigger:P,update:L,reset:S,recenter:G,dispose:z,getCameraShake:()=>a,getFlashAmount:()=>o.visible?.46*Math.max(0,1-r.value/.2)**2:0}}const Yo=(t,e)=>(t%e+e)%e,Yn=(t,e,c)=>new ie(t,e,c),jn=16,Ps=[-7.2,-3.6,0,3.6,7.2],vs=15,u0=[1.8,.93,.32],mr=[1.42,1.58,1.48],sl=[.2,1.05,.76],rl=[2.6,.032,.018];let il=class{p=[];n=[];uv=[];c=[];index=[];vertex(e,c,n=0,o=0,r){this.p.push(e.x,e.y,e.z),this.n.push(c.x,c.y,c.z),this.uv.push(n,o),r&&this.c.push(...r)}quad(e,c,n,o,r=[0,0,1,0,1,1,0,1],s){const l=this.p.length/3,a=c.clone().sub(e).cross(n.clone().sub(e)).normalize();[e,c,n,o].forEach((u,p)=>this.vertex(u,a,r[p*2],r[p*2+1],s)),this.index.push(l,l+1,l+2,l,l+2,l+3)}geometry(){const e=new Gt;for(const[c,n,o]of[["position",this.p,3],["normal",this.n,3],["uv",this.uv,2],["color",this.c,3]])n.length&&e.setAttribute(c,new wt(n,o));return e.setIndex(this.index),e.computeBoundingSphere(),e}};function gs(t,e,c,n,o=n,r=null,s=!1){const l=c.clone().sub(e).normalize(),a=(Math.abs(l.y)>.88?Yn(0,0,1):Yn(0,1,0)).cross(l).normalize(),u=l.clone().cross(a),p=[],m=[],f=s?6:4;for(let y=0;y<f;y++){const b=(y+.5)*2*Math.PI/f,A=s?.5:Math.SQRT1_2,h=a.clone().multiplyScalar(n*A*Math.cos(b)).addScaledVector(u,o*A*Math.sin(b));p.push(e.clone().add(h)),m.push(c.clone().add(h))}for(let y=0;y<f;y++){const b=(y+1)%f;t.quad(p[y],p[b],m[b],m[y],void 0,r)}s||(t.quad(p[3],p[2],p[1],p[0],void 0,r),t.quad(...m,void 0,r))}function cl(t,e,c){const n=t*Nt,o=new Ee,r=new Ee,s=To(n).pos;o.name=`Viaduct ${t}`,r.name=`Viaduct FX ${t}`,o.position.copy(s).sub(c),r.position.copy(o.position);const l=new Map;function a(S){return l.has(S)||l.set(S,To(n+S)),l.get(S)}function u(S,P,L){const G=a(S);return G.pos.clone().sub(s).addScaledVector(G.right,P).addScaledVector(G.up,L)}const p=new Map;function m(S){return p.has(S)||p.set(S,new il),p.get(S)}const f=(S,P,L,G,z=G,k=null,C=!1)=>gs(m(S),u(...P),u(...L),G,z,k,C);function y(S,P,L,G,z){const k=m(S);for(let C=0;C<jn;C++){const I=C*Nt/jn,W=(C+1)*Nt/jn;k.quad(u(I,P,L),u(I,G,z),u(W,G,z),u(W,P,L),[0,I,1,I,1,W,0,W])}}const b=m("deck");for(let S=0;S<=jn;S++){const P=S*Nt/jn,L=a(P);for(let G=0;G<Ps.length;G++){const z=Ps[G],k=L.up.clone().addScaledVector(L.right,.11*z/(7.2*7.2)).normalize();if(b.vertex(u(P,z,b0(z)),k,G/4,n+P),S<jn&&G<4){const C=S*5+G;b.index.push(C,C+1,C+6,C,C+6,C+5)}}}function A(S,P){for(let L=1;L<P.length;L++)y(S,...P[L-1],...P[L])}A("concrete",[[7.55,.02],[7.55,-.5],[6.88,-.8],[4.9,-.98],[4.14,-2.06],[3.74,-2.22],[-3.74,-2.22],[-4.14,-2.06],[-4.9,-.98],[-6.88,-.8],[-7.55,-.5],[-7.55,.02]]);for(const S of[-1,1]){let P=function(L,G){const z=G.map(([k,C])=>[k*S,C]);A(L,S===1?z:z.reverse())};P("concrete",[[7.2,0],[7.24,.27],[7.58,.27],[7.58,.02]]);for(const L of[.64,1.02])P("alloy",[[7.27,L-.09],[7.24,L],[7.27,L+.09],[7.45,L+.09],[7.46,L-.09],[7.27,L-.09]]);for(let L=2;L<Nt;L+=4)f("alloy",[L,7.39*S,.25],[L,7.39*S,1.13],.13,.18)}for(let S=5;S<Nt;S+=10)for(const P of[-7,-3.6,0,3.6,7]){const L=b0(P);f("alloy",[S-.13,P,L+.032],[S+.13,P,L+.032],.16,.052),f("marker",[S-.085,P,L+.06],[S+.085,P,L+.06],.098,.03,Math.abs(P)>6?u0:mr)}function h(S,P,L){const G=7.55*P;f("alloy",[S,G,0],[S,G,5.66],.19,.19,null,!0);for(const z of L?[-.82,.82]:[0]){let k=[S,G,5.66];for(let ce=1;ce<=6;ce++){const E=ce*Math.PI/12,H=[S+z*(1-Math.cos(E)),G-P*2.45*(1-Math.cos(E)),5.66+1.63*Math.sin(E)];f("alloy",k,H,.125,.125,null,!0),k=H}const[C,I,W]=k;f("alloy",[C,I+P*.16,W],[C,I-P*.83,W],.35,.13),f("marker",[C,I+P*.06,W-.085],[C,I-P*.72,W-.085],.27,.046,mr);const X=u(C,I-P*.38,W-.18);m("halo").quad(X,X,X,X)}}const M=x0(n+20);if(h(28,Yo(t,2)?1:-1,M==="cableBridge"),M==="barrier")for(const S of[-1,1]){const P=G=>[S*(7.72-.86*G*G),.85+3.42*G],L=x0(n+Nt)!=="barrier";for(let G=0;G<Nt;G+=5){f("alloy",[G,...P(1)],[G+5,...P(1)],.12);for(let z=0;z<5;z++){const k=P(z/5),C=P((z+1)/5);m("glass").quad(u(G,...k),u(G,...C),u(G+5,...C),u(G+5,...k),[z/5,0,(z+1)/5,0,(z+1)/5,1,z/5,1]),f("alloy",[G,...k],[G,...C],.088,.12),L&&G+5===Nt&&f("alloy",[Nt,...k],[Nt,...C],.088,.12)}}}f("concrete",[16,-4.75,-2.19],[16,4.75,-2.19],1.75,1.55);for(const S of[-1,1])f("concrete",[16,S*3.13,-46],[16,S*3.13,-2.65],1.72,2.05);if(Yo(t,4)===2){for(const L of[-1,1])f("alloy",[32,L*7.84,-.35],[32,L*7.84,7.25],.37,.42),f("alloy",[32,L*7.84,5.14],[32,L*6.3,6.63],.17);for(const L of[6.6,7.42])f("alloy",[32,-8,L],[32,8,L],.24);for(let L=0;L<12;L++){const G=-8+L*16/12;f("alloy",[32,G,L%2?7.42:6.6],[32,G+16/12,L%2?6.6:7.42],.13)}const P="sign"+Yo(Math.floor(t/4),e.signCount);f("alloy",[32,-5.64,7.15],[32,5.64,7.15],.38,2.84),m(P).quad(u(32-.38,-5.52,5.77),u(32-.38,5.52,5.77),u(32-.38,5.52,8.53),u(32-.38,-5.52,8.53));for(const L of[-1,1])f("marker",[32,L*5.9,7.05],[32,L*5.9,7.43],.22,.22,u0)}const q=Yo(t,12)===1||Yo(t,12)===4;if(q){for(const P of[-1,1]){const L=P*8.8;f("concrete",[20,L,-40],[20,L,5.2],2.45,2.72),f("concrete",[20,L,4.75],[20,P*2.28,29.85],2.06,2.42),f("marker",[20-1.24,L,5.1],[20-1.24,P*2.28,29.65],.13,.13,sl),f("marker",[20,P*2.28,30.08],[20,P*2.28,30.43],.32,.32,rl);for(const G of[-1,1])for(let z=0;z<9;z++){const k=21.5+z*.8,C=20+G*(11+z*5.45),I=P*(8.8-(k-5)*6.52/24.85);f("cable",[20+G*.83,I,k],[C,P*7.61,.35],.115,.115,null,!0)}}f("concrete",[20,-5.68,17.5],[20,5.68,17.5],1.48,1.29),f("marker",[20-.78,-5.34,17.39],[20-.78,5.34,17.39],.1,.1,u0),f("concrete",[20,-3.14,29.8],[20,3.14,29.8],2.38,.92)}if(Yo(t,4)===2){let C=function(W,X,ce){const E=Math.max(0,Math.abs(W)-340)/220;return P.clone().addScaledVector(L,W).addScaledVector(z,X).addScaledVector(G,ce-k*E*E*(3-2*E))},I=function(W,X){gs(m("concrete"),C(W,0,-.96),C(X,0,-.96),10.6,1.8),m("traffic").quad(C(W,-5,0),C(X,-5,0),C(X,5,0),C(W,5,0),[0,W,0,X,1,X,1,W]);for(const ce of[-1,1])gs(m("alloy"),C(W,5.18*ce,.22),C(X,5.18*ce,.22),.23,.6)};const S=a(17),P=u(17,0,-16),L=S.right.clone().addScaledVector(S.tangent,.34).normalize();L.y=0,L.normalize();const G=Yn(0,1,0),z=G.clone().cross(L).normalize(),k=s.y+P.y+36;I(-340,340);for(let W=340;W<560;W+=22)I(W,W+22),I(-W-22,-W);for(let W=-506;W<=506;W+=44){const X=C(W,0,-1.5);s.y+X.y>-32&&gs(m("concrete"),C(W,0,-35),X,2,2.6)}}for(const[S,P]of p){const L=P.geometry();if(S==="deck"){const z=P.uv.map((k,C)=>C%2?k-n+Yo(n,160):k);L.setAttribute("uv1",new wt(z,2))}const G=new ut(L,e[S]);S==="halo"||S==="glass"?(r.add(G),G.renderOrder=S==="halo"?4:1):(o.add(G),(["alloy","concrete","cable"].includes(S)||S.startsWith("sign"))&&G.layers.enable(1))}return{id:t,root:o,fx:r,tower:q,deck:o.children[0].geometry.attributes.position}}function hr(t){for(const e of[t.root,t.fx])e.removeFromParent(),e.traverse(c=>c.geometry?.dispose())}function ll(t,e,c,n){const o=(M,q)=>qa(c,{color:M,id:0,protect:!1,finish:q,side:Yt}),r={deck:tc(c,n),concrete:o("#899594",0),alloy:o("#91a4a6",2),cable:o("#bfd0cb",2),glass:ac(c),marker:rc(c),traffic:sc(c),halo:ic(c),signCount:n.signs.length};n.signs.forEach((M,q)=>{r["sign"+q]=nc(c,M)});const s=new Array(vs),l=c.uOriginOffset.value;let a=1/0,u=0,p=0,m=0;const f=Yn(),y=Yn(),b=Yn();function A(M){const q=Math.floor(M/Nt)-2;if(a!==q){a=q,m=0,u=0;for(let S=q;S<q+vs;S++){const P=Yo(S,vs);if(s[P]?.id!==S){s[P]&&hr(s[P]);const z=s[P]=cl(S,r,l);t.add(z.root),e.add(z.fx)}const L=s[P];if(m+=+L.tower,S===q)continue;const G=s[Yo(S-1,vs)];for(let z=0;z<Ps.length;z++)f.fromBufferAttribute(G.deck,G.deck.count-Ps.length+z).add(G.root.position),y.fromBufferAttribute(L.deck,z).add(L.root.position),u=Math.max(u,f.distanceTo(y))}}}function h(M,q,S){b.set(M,q,S),l.add(b),p++;for(const P of s)P&&(P.root.position.sub(b),P.fx.position.copy(P.root.position))}return{update:A,recenter:h,getMetrics:()=>({activeChunks:s.filter(Boolean).length,seamMaxError:u,recenterCount:p,landmarkCount:m}),dispose(){for(const M of s)M&&hr(M);s.fill(null),Object.values(r).forEach(M=>M.dispose?.())}}}const Cs=2*Nt,f0=10,Ca=-32,bo=0,vr=1,Kt=2,Zo=3,Ta=4,_n=5,gr=6,Ga=(t,e)=>(t%e+e)%e;function yr(t){let e=Math.imul(t,839047)+617453;return()=>{e=Math.imul(e,170237)+741103|0;let c=Math.imul(e^e>>>13,270077);return((c^c>>>16)>>>0)/4294967296}}class ul{position=[];normal=[];uv=[];meta=[];phase=[];indices=[];quad(e,c,n,o,r,s,l,a){const u=this.position.length/3;if(this.position.push(...e,...c,...n,...o),this.indices.push(u,u+1,u+2,u,u+2,u+3),this.uv.push(...r),!l){const p=c[0]-e[0],m=c[1]-e[1],f=c[2]-e[2],y=o[0]-e[0],b=o[1]-e[1],A=o[2]-e[2],h=m*A-f*b,M=f*y-p*A,q=p*b-m*y,S=Math.hypot(h,M,q);l=a=[h/S,M/S,q/S]}this.normal.push(...l,...a,...a,...l),s&&this.meta.push(...s,...s,...s,...s)}flare(e,c){const n=this.position.length/3;this.position.push(...e,...e,...e,...e),this.uv.push(0,0,1,0,1,1,0,1),this.phase.push(c,c,c,c),this.indices.push(n,n+1,n+2,n,n+2,n+3)}geometry(){const e=new Gt;for(const[c,n,o]of[["position",this.position,3],["normal",this.normal,3],["uv",this.uv,2],["aMeta",this.meta,4],["aPhase",this.phase,1]])n.length&&e.setAttribute(c,new wt(n,o));return e.setIndex(this.indices),e.computeBoundingSphere(),this.phase.length&&(e.boundingSphere.radius+=7),e}}function fl(t){const e=[],c=[],n=[],o={};for(let l=t-100;l<=t+Cs+100;l+=2){const{pos:a,zone:u}=To(l,o),p=u==="cableBridge"||Ga(l,Tn)===200;e.push({x:a.x,z:a.z,radius:p?56:20.2})}const r=Math.floor(t/Tn);for(let l=r-1;l<=r+1;l++){const a=To(l*Tn+40).pos,u=To(l*Tn+200,o).pos,p=Math.hypot(u.x-a.x,u.z-a.z);n.push({x:(a.x+u.x)*.5,z:(a.z+u.z)*.5,nx:(u.x-a.x)/p,nz:(u.z-a.z)/p,half:p*.5+10})}const s=4*Nt;for(let l=Math.floor(t/s)-2;l<=Math.floor(t/s)+2;l++){const a=To(l*s+2*Nt+17,o),u=a.pos.addScaledVector(a.up,-16),p=a.right.addScaledVector(a.tangent,.34);p.y=0,p.normalize(),c.push({x:u.x,z:u.z,nx:p.z,nz:-p.x})}return{road:e,crossings:c,bays:n,frame:o}}function Aa(t,e,c,n,o,r,s){const{pos:l,right:a}=To(e,t.frame),u=c/Math.hypot(a.x,a.z),p=a.x*u,m=a.z*u,f=r*.5+1,y=s*.5+.8;for(const h of t.road){const M=h.x-l.x,q=h.z-l.z,S=Math.max(0,Math.abs(q*p-M*m)-y);S<h.radius&&(n=Math.max(n,M*p+q*m+f+Math.sqrt(h.radius*h.radius-S*S)))}if(o===0&&n>32||o===4&&n>43)return null;const b=l.x+p*n,A=l.z+m*n;for(const h of t.bays){const M=b-h.x,q=A-h.z,S=Math.abs(p*h.nx+m*h.nz),P=Math.abs(p*h.nz-m*h.nx);if(Math.abs(M*h.nx+q*h.nz)<h.half+f*S+y*P&&Math.abs(M*h.nz-q*h.nx)<51+f*P+y*S)return null}for(const h of t.crossings){const M=f*Math.abs(p*h.nx+m*h.nz)+y*Math.abs(p*h.nz-m*h.nx);if(Math.abs((b-h.x)*h.nx+(A-h.z)*h.nz)<M+5.7)return null}return{x:b,z:A,rx:p,rz:m,deck:l.y,side:c}}const ys=[0,0,1,0,1,1,0,1];function p0(t,e,c,n,o,r,s,l,a,u){const{rx:p,rz:m,deck:f,side:y}=c,b=c.x-e.x,A=c.z-e.z,h=o===0?f-11:o===1?-24:Ca,M=h+l,q=u()*350,S=u(),P=t("building"),L=[S,bo,q,[.018,.052,.16,.44,.045][o]],G=(T,V,d)=>[b+T*p-d*m,V,A+T*m+d*p],z=(T,V,d)=>t("light").flare(G(T,V,d),q);function k(T,V,d,N,O,Q,te=Kt,pe=0,le=!1,xe=0){const ve=Math.cos(xe),Ge=Math.sin(xe),Se=[],we=[];for(let Me=0;Me<4;Me++){const Te=(Me<2?-.5:.5)*N,Ie=(Me===0||Me===3?-.5:.5)*Q,Ce=T+Te*ve+Ie*Ge,je=d+Ie*ve-Te*Ge;Se.push(G(Ce,V+(le?Te*pe:0),je)),we.push(G(Ce,V+O+Te*pe,je))}L[1]=te;for(let Me=0;Me<4;Me++){const Te=(Me+1)%4,Ie=Me%2?N:Q;P.quad(Se[Me],Se[Te],we[Te],we[Me],[0,Se[Me][1]-h,Ie,Se[Te][1]-h,Ie,we[Te][1]-h,0,we[Me][1]-h],L)}P.quad(we[0],we[1],we[2],we[3],ys,L),o<3&&P.quad(Se[3],Se[2],Se[1],Se[0],ys,L)}function C(T){const d=2*Math.PI/12;let N;for(let O=0;O<T.length;O++){const[Q,te,pe]=T[O],le=[],xe=[],ve=O?Q-T[O-1][0]:0,Ge=O?T[O-1][1]-te:0;for(let Se=0;Se<12;Se++){const we=Math.cos(d*Se),Me=-Math.sin(d*Se);le.push(G(te*we,Q,te*Me)),xe.push([(p*we-m*Me)*ve,Ge,(m*we+p*Me)*ve])}if(N){L[1]=pe;const Se=N[0][1]-h,we=Q-h,Me=d*(te+T[O-1][1])*.5;for(let Te=0;Te<12;Te++){const Ie=(Te+1)%12,Ce=Te*Me,je=Ce+Me;P.quad(N[Te],N[Ie],le[Ie],le[Te],[Ce,Se,je,Se,je,we,Ce,we],L,xe[Te],xe[Ie])}}if(!O||O===T.length-1){L[1]=Kt;const Se=O?le:le.slice().reverse();for(let we=1;we<11;we+=2)P.quad(Se[0],Se[we],Se[we+1],Se[we+2],ys,L)}N=le}}switch(h>Ca&&k(0,Ca,0,r*.89,h-Ca,s*.89),n){case"terrace":{k(0,h,0,r,l*.61,s,vr),k(.11*r,h+l*.61,0,r*.68,l*.39,s*.8,bo),k(-.36*r,h+l*.61,0,r*.16,.8,s*.69,gr);break}case"horizon":{const T=u()<.47,V=T?l*.82:l;k(0,h,0,r,V,s,bo),T&&k(.08*r,h+V,0,r*.64,l-V,s*.72,bo,y*(u()-.5)*.46);break}case"setback":{const T=l*.54,V=l*.81;k(0,h,0,r,T,s,bo),k(0,h+T,0,r*.79,V-T,s*.81,bo),k(0,h+V,0,r*.58,l-V-2,s*.61,bo),k(0,h+T-.51,0,r+.28,.52,s+.28),k(0,h+V-.38,0,r*.81,.39,s*.83,Ta),k(0,M-2,0,r*.56,1.38,s*.59,Zo),k(0,M-.62,0,r*.64,.62,s*.67);for(const d of[-1,1]){k(d*r*.29,M+.68,0,.25,.18,s*.61),k(0,M+.68,d*s*.305,r*.58,.18,.25);for(const N of[-1,1])k(d*r*.29,M-4.4,N*s*.305,.42,5.25,.42)}k(0,M,0,r*.39,1.35,s*.42),z(0,M+1.64,0);break}case"crown":{const T=Math.tan((35+10*u())*Math.PI/180)*y,V=r*Math.abs(T),d=l-V-2.3;k(0,h,0,r,d,s,bo),k(0,h+d,0,r,V*.5+2.3,s,_n,T),k(0,M-V*.5-.57,0,r+.24,.64,s+.24,Kt,T,!0),k(0,M-V*.5-1,0,r+.16,.45,s+.16,Ta,T,!0);for(const N of l>69?[.41,.75]:[.62]){const O=h+d*N;k(0,O-.32,0,r+.42,2.26,s+.42),k(0,O,0,r+.55,1.54,s+.55,u()>.46?Zo:Ta)}z(y*r*.49,M+.31,0);break}case"twins":{for(const V of[-1,1]){const d=V*r*.34,N=l*(V<0?.91:1);k(d,h,0,r*.32,N,s,bo),k(d,h+N-1.15,0,r*.33,1.22,s+.22,Ta),k(d,h+N,0,r*.26,1.55,s*.76),k(d+V*r*.15,h,0,.57,N+2.5,s*.32)}const T=h+l*.65;k(0,T,0,r*.4,3.5,s*.43,Zo);for(const V of[-.34,3.5])k(0,T+V,0,r*.41,.34,s*.5);for(let V=-1;V<=1;V++)k(V*r*.095,T,0,.22,3.5,s*.46);z(r*.49,M+2.78,0);break}case"round":{const T=Math.min(r,s)*.5,V=T*.69;C([[h,V],[M-13,V,bo],[M-11.5,T,Kt],[M-10.7,T,Zo],[M-8,T*.96,_n],[M-7.4,T,Zo],[M-6.8,T,Kt],[M-5.6,T*.46,Kt]]),k(0,M-5.6,0,.24,5.6,.24),z(0,M+.24,0);break}case"museum":{k(r*.08,h,0,r*.78,l*.29,s*.81,Kt),k(-r*.06,h+l*.29,0,r*.79,l*.24,s*.85,Zo),k(0,h+l*.53,0,r,l*.26,s,Kt),k(-r*.03,h+l*.56,-s*.08,r*.96,l*.12,s*.74,_n),k(r*.1,h+l*.79,s*.09,r*.74,l*.21,s*.78,bo),k(r*.1,M-.48,s*.09,r*.8,.5,s*.81),k(r*.26,M,0,r*.27,1.84,s*.34);for(let T=0;T<4;T++)k(r*.26,M,s*(T*.18-.22),r*.22,.65+.82*u(),s*.15,gr);break}case"residential":{k(0,h,0,r,l,s,vr);for(let T=1;T*6.2<l;T++)k(0,h+T*6.2,0,r+.87,.29,s+.89);for(const T of[-1,1])k(0,h,T*s*.275,r+.96,l+.48,.38),k(T*r*.27,h,0,.39,l+.48,s+.98);k(0,M,0,r+.61,.55,s+.62),k(.14*r,M+.55,0,r*.41,1.87,s*.47);break}case"spire":{const T=Math.min(r,s)*.5,V=h+l*.68;C([[h,T*.76],[h+l*.22,T*.36,Kt],[h+l*.53,T*.19,Kt],[V-6,T*.32,_n],[V-5,T*.55,Kt],[V-3.4,T*.83,Zo],[V-1.6,T*.97,_n],[V+1.6,T,Zo],[V+3.6,T*.84,_n],[V+5.2,T*.49,Kt],[V+6,T*.28,Ta],[M-14,T*.082,Kt]]),k(0,M-14,0,.51,14,.51);for(const d of[0,7])k(0,M-d-.42,0,.84,.44,.84),z(0,M-d+.25,0);break}}if(a==null)return;const I=a>=4,W=I?Math.min(6.8,s*.37):Math.min(13.6,s*.86),X=W*(I?2:.5),ce=I?0:y*.43,E=I?-r*.5-.72:-r*.105,H=I?y*s*.14:0,w=I?Math.min(f-1,M-X-.65):M+1.8,D=Math.cos(ce),se=Math.sin(ce),re=r*.32+.9;for(const T of[-1,1])I?k(E+re*.5,w+X*(.5+T*.36),H,re,.21,W*.78):k(E+T*W*.31*se,M-.23*l,H+T*W*.31*D,.27,.23*l+1.96,.27);k(E,w-.18,H,.32,X+.36,W+.36,Kt,0,!1,ce);const _=(T,V)=>G(E-.18*D+W*T*se,w+V*X,H+.18*se+W*T*D);t(a).quad(_(-.5,0),_(.5,0),_(.5,1),_(-.5,1),ys)}const pl=["setback","crown","twins","round","residential"];function dl(t,e,c){const n=t*Cs,o=yr(t),r=fl(n),s=To(n).pos,l=new Ee,a=new Ee,u=new Map;s.y=0,l.position.copy(s).sub(c),a.position.copy(l.position),l.name=`City ${t}`,a.name=`City FX ${t}`;function p(y){return u.has(y)||u.set(y,new ul),u.get(y)}const m=Ga(t,5)===1?-1:Ga(t,5)===4?1:0;for(const y of[-1,1])for(let b=0;b<3;b++){const A=b===0,h=b===2;let M=h&&m===y;for(let q=0;q<2;q++){const S=n+20+q*40,P=M?"spire":A?o()<.7?"museum":"residential":pl[Math.floor(o()*(h?4:5))],L=A?10+o()*3:P==="twins"?19+o()*3:P==="residential"?11+o()*3:h?17+o()*6:13+o()*5,G=A?15+o()*7:P==="twins"?11+o()*3:14+o()*6,z=M?95+40*o():A?16+22*o():h?65+80*o():42+63*o(),k=A?26+6*o():h?94+30*o():48+17*o(),C=(h?2:5)*(o()-.5)*2,I=Aa(r,S+C,y,k,b,L,G)||Aa(r,S-Math.sign(C)*(h?3:6),y,k,b,L,G);if(!I||(M=!1,A&&o()<.15||!A&&!h&&o()<.13))continue;let W=null;A&&o()<.76?W=P==="museum"&&o()<.69?Math.floor(4*o()):4+Math.floor(4*o()):b===1&&P!=="round"&&P!=="twins"&&o()<.43&&(W=4+Math.floor(4*o())),p0(p,s,I,P,b,L,G,z,W,o)}}const f=yr(t+37109);for(const y of[-1,1]){for(let b=0;b<2;b++){const A=b?77+f()*4:30+f()*9,h=9+f()*3,M=8+f()*3,q=Aa(r,n+40,y,A,b?2:4,h,M);q&&p0(p,s,q,"terrace",4,h,M,12+f()*13,null,f)}for(let b=0;b<3;b++){const A=(Ga(t+b,2)?202:148)+33*f(),h=n+(b+.5)*Cs/3,M=15+f()*8,q=13+f()*6,S=51+f()*51,P=Aa(r,h,y,A,3,M,q)||Aa(r,h,y,A<190?215:164,3,M,q);P&&p0(p,s,P,"horizon",3,M,q,S,null,f)}}for(const[y,b]of u){const A=new ut(b.geometry(),e[y]);y==="light"?(A.renderOrder=4,a.add(A)):l.add(A)}return{id:t,root:l,fx:a}}function xr(t){for(const e of[t.root,t.fx]){e.removeFromParent();for(const c of e.children)c.geometry.dispose()}}function ml(t,e,c,n){const o=new Array(f0),r=c.uOriginOffset.value,s={building:Zi(c),light:oc(c)};n.billboards.forEach((h,M)=>{s[M]=Ji(c,h)});const l=Array.from({length:3},()=>new ji),a=new ut(new Ls(2100,2100).rotateX(-Math.PI/2),ec(c,l));a.name="Yunjiang • Water & streets",t.add(a);let u=1/0,p=1/0;const m={},f={};function y(h,M){a.position.set(M.x,Ca-r.y,M.z);const q=Math.round((h-120)/Tn);if(p!==q){p=q;for(let P=0;P<l.length;P++){const L=(p+P-1)*Tn;To(L+40,m),To(L+200,f),l[P].set(m.pos.x,m.pos.z,f.pos.x,f.pos.z)}}const S=Math.floor(h/Cs)-1;if(u!==S){u=S;for(let P=S;P<S+f0;P++){const L=Ga(P,f0);if(o[L]?.id===P)continue;o[L]&&xr(o[L]);const G=o[L]=dl(P,s,r);t.add(G.root),e.add(G.fx)}}}function b(h){a.position.sub(h);for(const M of o)M&&(M.root.position.sub(h),M.fx.position.copy(M.root.position))}function A(){for(const h of o)h&&xr(h);o.fill(null);for(const h of Object.values(s))h.dispose();a.removeFromParent(),a.geometry.dispose(),a.material.dispose()}return{update:y,recenter:b,dispose:A,getMetrics:()=>({activeChunks:o.filter(Boolean).length})}}const hl=40,vl=1.48,gl=[42,78,115,152,188],yl=[38,73,109,145,180],xl=[[0,42,.12,.94],[38,78,.38,.95],[73,115,.43,.96],[109,152,.47,.96],[145,188,.51,.97],[180,220,.55,1],[220,350,.72,1]],bl=Object.freeze({rain:0,wet:0,wind:.05,typhoon:0,snow:0,thunder:0}),br=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],Sa=60/96/4,wl=.15,Ml=[[174.61,220,261.63,329.63,392],[196,246.94,293.66,329.63,440],[164.81,196,246.94,293.66,369.99],[220,261.63,329.63,392,493.88]],Tl=[87.31,98,82.41,110],Al=[0,0,523.25,0,0,659.25,0,0,0,587.33,0,0,0,0,440,0,0,0,587.33,0,0,0,659.25,0,0,0,493.88,0,0,440,0,0,0,0,493.88,0,0,587.33,0,0,0,659.25,0,0,0,0,392,0,0,0,523.25,0,0,659.25,0,0,0,783.99,0,0,0,659.25,0,0];function Lt(t,e,c){return t<e?e:t>c?c:t}function _r(t){let e=t>>>0;return()=>{e=e+1831565813|0;let c=Math.imul(e^e>>>15,1|e);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296}}function Sl(t=2.4){const c=new Float32Array(2048),n=Math.tanh(t);for(let o=0;o<2048;o++){const r=o*2/2047-1;c[o]=Math.tanh(r*t)/n}return c}function d0(t,e,c=3,n=101){const o=t.sampleRate,r=Math.max(1024,Math.floor(o*c)),s=Math.min(Math.floor(o*.08),Math.floor(r*.1)),l=r+s,a=new Float32Array(l),u=_r(n);if(e==="white")for(let b=0;b<l;b++)a[b]=u()*2-1;else if(e==="pink"){let b=0,A=0,h=0,M=0,q=0,S=0,P=0;for(let L=0;L<l;L++){const G=u()*2-1;b=.99886*b+G*.0555179,A=.99332*A+G*.0750759,h=.969*h+G*.153852,M=.8665*M+G*.3104856,q=.55*q+G*.5329522,S=-.7616*S-G*.016898,a[L]=(b+A+h+M+q+S+P+G*.5362)*.11,P=G*.115926}}else{let b=0;for(let A=0;A<l;A++){const h=u()*2-1;b=(b+.024*h)/1.024,a[A]=b*3.2}}const p=t.createBuffer(1,r,o),m=p.getChannelData(0);let f=.001;for(let b=0;b<r;b++){let A=a[b];if(b<s){const M=.5-.5*Math.cos(Math.PI*b/s);A=a[b]*M+a[r+b]*(1-M)}m[b]=A;const h=Math.abs(A);h>f&&(f=h)}const y=.86/f;for(let b=0;b<r;b++)m[b]*=y;return p}function kl(t){const e=t.sampleRate,n=Math.max(1024,Math.floor(e*.68)),o=t.createBuffer(2,n,e),r=_r(8087),s=[[.011,.42],[.022,.31],[.035,.22],[.051,.15]],l=[[.013,.4],[.025,.29],[.039,.2],[.056,.14]];for(let a=0;a<2;a++){const u=o.getChannelData(a);let p=0;for(let f=0;f<n;f++){const y=f/e,b=r()*2-1;p=p*.62+b*.38;const A=Math.exp(-y*7.2)*(1-Math.exp(-y*85));u[f]=p*A*.28}const m=a===0?s:l;for(let f=0;f<m.length;f++){const y=Math.floor(m[f][0]*e);y>0&&y<n&&(u[y]+=m[f][1])}}return o}function ka(t,e){if(typeof t.createStereoPanner=="function"){const c=t.createStereoPanner();return c.pan.value=Lt(e,-1,1),c}return t.createGain()}function zl(){const t=typeof globalThis<"u"&&(globalThis.AudioContext||globalThis.webkitAudioContext)||null;let e=null,c=!1,n=!1,o=!1,r=!1,s=!1,l=1,a=.12,u=0,p=0,m=0,f=0,y=0,b=!1,A=0,h=0,M=1,q=0,S=0,P=0,L=null,G=null,z=null,k=null,C=null,I=null,W=null,X=null,ce=null,E=null,H=null,w=null,D=null,se=null,re=null,_=null,T=null,V=null,d=null,N=null,O=null,Q=null;const te=[];let pe=null,le=null,xe=null,ve=null,Ge=null,Se=null,we=null,Me=null,Te=null,Ie=null,Ce=null,je=null,gt=null,Mt=null;const Fe=[];function Ue(){if(!e||!L||s)return;const U=e.currentTime,F=n||r||!c?0:.78;L.gain.setTargetAtTime(F,U,.03)}function Je(){if(!e||!Ce||s)return;const U=e.currentTime,F=o&&!n&&!r&&c;Ce.gain.setTargetAtTime(F?.28:0,U,.03),F?P<=U&&(P=U+.04):P=0}function pt(U,F){const ue=e.createBufferSource();return ue.buffer=U,ue.loop=!0,ue.connect(F),ue.start(),Fe.push(ue),ue}function Xt(){if(e||!t||s)return;e=new t,je=d0(e,"white",3,131),gt=d0(e,"pink",3,257),Mt=d0(e,"brown",3,521),G=e.createDynamicsCompressor(),G.threshold.value=-8,G.knee.value=14,G.ratio.value=6,G.attack.value=.004,G.release.value=.14,G.connect(e.destination),L=e.createGain(),L.gain.value=0,L.connect(G),z=e.createGain(),z.gain.value=1,z.connect(L),k=e.createGain(),k.gain.value=.85,I=e.createConvolver(),I.buffer=kl(e),C=e.createGain(),C.gain.value=.06,k.connect(I),I.connect(C),C.connect(L),W=e.createGain(),W.gain.value=1,W.connect(z),W.connect(k);const U=e.createGain();U.gain.value=.5;const F=e.createGain();F.gain.value=.62,X=e.createOscillator(),X.type="triangle",X.frequency.value=72,X.connect(F),F.connect(U);const ue=e.createGain();ue.gain.value=.28,ce=e.createOscillator(),ce.type="sine",ce.frequency.value=144,ce.connect(ue),ue.connect(U);const oe=e.createGain();oe.gain.value=.34,E=e.createOscillator(),E.type="triangle",E.frequency.value=36.2,E.connect(oe),oe.connect(U);const g=e.createWaveShaper();g.curve=Sl(2.35),g.oversample="2x",U.connect(g),w=e.createBiquadFilter(),w.type="peaking",w.frequency.value=420,w.Q.value=2,w.gain.value=4.2,D=e.createBiquadFilter(),D.type="peaking",D.frequency.value=1050,D.Q.value=2.4,D.gain.value=2.6,H=e.createBiquadFilter(),H.type="lowpass",H.frequency.value=640,H.Q.value=1.15,se=e.createGain(),se.gain.value=.14,g.connect(w),w.connect(D),D.connect(H),H.connect(se),se.connect(W),re=e.createBiquadFilter(),re.type="bandpass",re.frequency.value=620,re.Q.value=1.25,_=e.createGain(),_.gain.value=.015,re.connect(_),_.connect(W),pt(gt,re),X.start(),ce.start(),E.start(),Fe.push(X,ce,E),d=e.createOscillator(),d.type="sine",N=e.createGain(),N.gain.value=0,d.connect(N),N.connect(W),d.start(),Fe.push(d),O=e.createBiquadFilter(),O.type="lowpass",O.Q.value=2.2,Q=e.createGain(),Q.gain.value=0,O.connect(Q),Q.connect(z),pt(Mt,O);for(let K=0;K<7;K++){const Y=e.createOscillator(),$=e.createGain();Y.type=K===1||K===3?"triangle":"sine",$.gain.value=0,Y.connect($),$.connect(z),K!==2&&$.connect(k),Y.start(),Fe.push(Y),te.push({hz:Y.frequency,gain:$.gain})}T=e.createBiquadFilter(),T.type="bandpass",T.frequency.value=360,T.Q.value=.72,V=e.createGain(),V.gain.value=.02,T.connect(V),V.connect(z),pt(gt,T),pe=e.createBiquadFilter(),pe.type="bandpass",pe.frequency.value=1950,pe.Q.value=.65,le=e.createGain(),le.gain.value=0,pe.connect(le),le.connect(z),pt(je,pe),xe=e.createBiquadFilter(),xe.type="bandpass",xe.frequency.value=1250,xe.Q.value=1.1,ve=e.createGain(),ve.gain.value=0,xe.connect(ve),ve.connect(z),ve.connect(k),pt(gt,xe),Ge=e.createBiquadFilter(),Ge.type="bandpass",Ge.frequency.value=460,Ge.Q.value=5.4,Se=e.createGain(),Se.gain.value=0,Ge.connect(Se),Se.connect(z),pt(gt,Ge),we=e.createBiquadFilter(),we.type="lowpass",we.frequency.value=310,we.Q.value=.9,Me=e.createGain(),Me.gain.value=0,we.connect(Me),Me.connect(z),pt(Mt,we);const j=e.createBiquadFilter();j.type="lowpass",j.frequency.value=3400,j.Q.value=.55,Te=e.createGain(),Te.gain.value=1,Ie=e.createGain(),Ie.gain.value=1,Ce=e.createGain(),Ce.gain.value=0,Te.connect(j),j.connect(Ie),Ie.connect(Ce),Ce.connect(L),e.onstatechange=()=>{!e||s||(c=e.state==="running",Ue(),Je())},e.state==="running"&&(c=!0,Ue(),Je())}function Qt(){if(s||!t)return!1;const U=typeof navigator<"u"&&navigator.userActivation&&!navigator.userActivation.isActive;return U&&!e||(e||Xt(),!e)?!1:(e.state==="suspended"?U||e.resume().then(()=>{!e||s||(c=e.state==="running",Ue(),Je())}).catch(()=>{}):e.state==="running"&&(c=!0,Ue(),Je()),c)}function nt(){return!!(e&&c&&!n&&!r&&!s)}function It(U,F,ue){if(!e||!z)return;const oe=e.createOscillator(),g=e.createGain();oe.type="sine";const j=F?64:74,K=F?38:44;oe.frequency.setValueAtTime(j,U),oe.frequency.exponentialRampToValueAtTime(K,U+.068),g.gain.setValueAtTime(1e-4,U),g.gain.linearRampToValueAtTime(.18*ue,U+.004),g.gain.exponentialRampToValueAtTime(1e-4,U+.078),oe.connect(g),g.connect(z),g.connect(k),oe.start(U),oe.stop(U+.085);const Y=e.createBufferSource();Y.buffer=Mt;const $=e.createBiquadFilter();$.type="bandpass",$.frequency.setValueAtTime(F?155:190,U),$.Q.value=1.6;const Pe=e.createGain();Pe.gain.setValueAtTime(1e-4,U),Pe.gain.linearRampToValueAtTime(.11*ue,U+.003),Pe.gain.exponentialRampToValueAtTime(1e-4,U+.042),Y.connect($),$.connect(Pe),Pe.connect(z),Pe.connect(k),Y.start(U,y*.73%2.2,.05)}function Zt(){if(!nt())return;const U=e.currentTime+.004,F=e.createOscillator(),ue=e.createGain();F.type="triangle";const oe=86+y*37%22;F.frequency.setValueAtTime(oe,U),F.frequency.exponentialRampToValueAtTime(48,U+.058),ue.gain.setValueAtTime(1e-4,U),ue.gain.linearRampToValueAtTime(.075,U+.006),ue.gain.exponentialRampToValueAtTime(1e-4,U+.065),F.connect(ue),ue.connect(W),F.start(U),F.stop(U+.072)}function Xe(U,F){const ue=U>>4&3,oe=U&15;if(oe===0||oe===10){const j=Ml[ue],K=oe===0?Sa*11:Sa*5.5,Y=oe===0?.058:.036;for(let $=0;$<j.length;$++){const Pe=e.createOscillator(),Le=e.createGain();Pe.type=$%2===0?"triangle":"sine",Pe.frequency.setValueAtTime(j[$],F),Le.gain.setValueAtTime(1e-4,F),Le.gain.linearRampToValueAtTime(Y,F+.035),Le.gain.exponentialRampToValueAtTime(1e-4,F+K),Pe.connect(Le),Le.connect(Te),Pe.start(F),Pe.stop(F+K+.02)}}if(oe===0||oe===6||oe===8||oe===12){const j=Tl[ue],K=oe===12?j*1.12246:j,Y=oe===6?Sa*1.8:Sa*3.4,$=e.createOscillator(),Pe=e.createBiquadFilter(),Le=e.createGain();$.type="triangle",$.frequency.setValueAtTime(K,F),Pe.type="lowpass",Pe.frequency.setValueAtTime(240,F),Le.gain.setValueAtTime(1e-4,F),Le.gain.linearRampToValueAtTime(.22,F+.015),Le.gain.exponentialRampToValueAtTime(1e-4,F+Y),$.connect(Pe),Pe.connect(Le),Le.connect(Te),$.start(F),$.stop(F+Y+.02)}if(oe===0||oe===8||oe===10){const j=e.createOscillator(),K=e.createGain();j.type="sine",j.frequency.setValueAtTime(112,F),j.frequency.exponentialRampToValueAtTime(42,F+.11);const Y=oe===10?.14:.21;K.gain.setValueAtTime(1e-4,F),K.gain.linearRampToValueAtTime(Y,F+.005),K.gain.exponentialRampToValueAtTime(1e-4,F+.14),j.connect(K),K.connect(Te),j.start(F),j.stop(F+.15)}if(oe===4||oe===12){const j=e.createBufferSource();j.buffer=gt;const K=e.createBiquadFilter();K.type="bandpass",K.frequency.setValueAtTime(1250,F),K.Q.value=1.2;const Y=e.createGain();Y.gain.setValueAtTime(1e-4,F),Y.gain.linearRampToValueAtTime(.09,F+.005),Y.gain.exponentialRampToValueAtTime(1e-4,F+.095),j.connect(K),K.connect(Y),Y.connect(Te),j.start(F,U*.19%2.4,.11)}if((oe&1)===0||oe===15){const j=e.createBufferSource();j.buffer=je;const K=e.createBiquadFilter();K.type="highpass",K.frequency.setValueAtTime(6200,F);const Y=e.createGain(),$=oe%4===2?.042:.022;Y.gain.setValueAtTime(1e-4,F),Y.gain.linearRampToValueAtTime($,F+.002),Y.gain.exponentialRampToValueAtTime(1e-4,F+.032),j.connect(K),K.connect(Y),Y.connect(Te),j.start(F,U*.11%2.6,.04)}const g=Al[U&63];if(g>0){const j=e.createOscillator(),K=ka(e,U&2?.35:-.35),Y=e.createGain();j.type="sine",j.frequency.setValueAtTime(g,F),Y.gain.setValueAtTime(1e-4,F),Y.gain.linearRampToValueAtTime(.048,F+.01),Y.gain.exponentialRampToValueAtTime(1e-4,F+.42),j.connect(Y),Y.connect(K),K.connect(Te),j.start(F),j.stop(F+.44)}}function Ao(U,F,ue,oe){if(oe){l=1,a=0;return}const g=l;for(U>220?l=7:l===7&&(l=6);l<6&&U>=gl[l-1];)l++;for(;l>1&&U<yl[l-2];)l--;l>g&&(m=.055);const j=xl[l-1],K=Lt((U-j[0])/(j[1]-j[0]),0,1),Y=F>.5?.025:ue>.5?-.02:0;a=Lt(j[2]+(j[3]-j[2])*K+Y,0,1)}function Ot(U,F){if(s)return;const ue=U>0&&Number.isFinite(U)?U<.25?U:.25:0;y+=ue;const oe=F||null,g=oe&&Number.isFinite(oe.speedKmh)?oe.speedKmh:0,j=Lt(g,0,350),K=oe&&oe.throttle?1:0,Y=oe&&oe.braking?1:0,$=!!(oe&&oe.crashing),Pe=oe&&oe.sectionTheme?oe.sectionTheme:"open",Le=oe&&oe.weather||bl,Ve=oe&&Number.isFinite(oe.distanceS)?oe.distanceS:A;Ao(j,K,Y,$),m>0&&(m=m>ue?m-ue:0),f>0&&(f=f>ue?f-ue:0);const bt=Math.floor(Ve/hl);if(!b)b=!0,h=bt,A=Ve;else{const to=Ve-A;if(to>0&&to<25&&bt>h&&!$&&j>15&&nt()){const Pn=e.currentTime+.004,Qn=j/3.6,Cn=Lt(vl/Qn,.018,.42),No=.36+.64*Lt(j/190,0,1);It(Pn,!1,No),It(Pn+Cn,!0,No*.92)}h=bt,A=Ve}const Et=p>.5&&K<.5&&j>95,ao=Y>.5&&j>95&&j<u-.1;if(!$&&f<=0&&(Et||ao)){const to=Math.sin(y*17.3+Ve*.13);(Et||to>.52)&&(Zt(),f=.24+.28*(.5+.5*Math.cos(y*9.1)))}if(u=j,p=K,!e)return;const Oe=e.currentTime,ko=Math.min(1,j/220),zo=$?0:Math.max(0,(j-220)/130);d.frequency.setTargetAtTime(840+zo*(870+165*K)+28*a,Oe,.085),N.gain.setTargetAtTime(zo*(.018+.009*K),Oe,.065),O.frequency.setTargetAtTime(160+zo*360,Oe,.08),Q.gain.setTargetAtTime(.24*zo,Oe,.09);const po=j<3?Math.sin(y*22)*1.4:0,He=54+a*166+po;X.frequency.setTargetAtTime(He,Oe,.042),ce.frequency.setTargetAtTime(He*2,Oe,.042),E.frequency.setTargetAtTime(He*.502,Oe,.045),w.frequency.setTargetAtTime(340+a*340,Oe,.06),D.frequency.setTargetAtTime(920+a*720,Oe,.06),H.frequency.setTargetAtTime(280+a*1850+K*420,Oe,.05);const kn=m>0?.58:1,zn=$?0:(.095+a*.115+K*.038+ko*.03)*kn;se.gain.setTargetAtTime(zn,Oe,$?.1:.045),re.frequency.setTargetAtTime(420+a*1420,Oe,.06),_.gain.setTargetAtTime($?0:.012+a*.055+K*.032,Oe,.06);const Xn=Pe==="barrier"?.42:Pe==="cableBridge"?.12:.06;C.gain.setTargetAtTime(Xn,Oe,.24);const Po=Lt(Le.wind||0,0,1),nn=Lt(Le.rain||0,0,1),an=Lt(Le.wet||0,0,1),mo=Lt(Le.typhoon||0,0,1),Bt=Lt(Le.snow||0,0,1),Co=.5+.5*Math.sin(y*.72+Math.sin(y*.27)),Fo=Lt(ko*.78+Po*.52,0,1.25);T.frequency.setTargetAtTime(230+ko*780+Po*320+Co*110,Oe,.12),V.gain.setTargetAtTime(.018+Fo*.135,Oe,.12),pe.frequency.setTargetAtTime(1650+nn*650+Po*380,Oe,.14),le.gain.setTargetAtTime(nn*(.095+Po*.04),Oe,.14);const ho=$?0:an*Lt(j/150,0,1.15);if(xe.frequency.setTargetAtTime(860+ko*1240,Oe,.1),ve.gain.setTargetAtTime(ho*.115,Oe,.1),Ge.frequency.setTargetAtTime(340+Co*310+ko*140,Oe,.18),Se.gain.setTargetAtTime(mo*(.055+Co*.055),Oe,.16),we.frequency.setTargetAtTime(220+Po*180+Co*70,Oe,.18),Me.gain.setTargetAtTime(Bt*(.085+Co*.035),Oe,.16),Oe>=q&&Ie.gain.setTargetAtTime(1,Oe,.28),o&&c&&!n&&!r)for((P<=0||Oe-P>.35)&&(P=Oe+.04);P<Oe+wl;)Xe(S,P),S=S+1&63,P+=Sa}function Uo(U=1){if(!nt())return;const F=e.currentTime+.01,oe=(Lt(Math.trunc(U),0,2)-1)*.65,g=ka(e,oe);g.connect(L);const j=e.createBufferSource();j.buffer=je;const K=e.createBiquadFilter();K.type="bandpass",K.frequency.setValueAtTime(1600,F),K.frequency.exponentialRampToValueAtTime(360,F+.34),K.Q.value=.85;const Y=e.createGain();Y.gain.setValueAtTime(1e-4,F),Y.gain.linearRampToValueAtTime(.46,F+.008),Y.gain.exponentialRampToValueAtTime(.05,F+.14),Y.gain.linearRampToValueAtTime(.28,F+.185),Y.gain.exponentialRampToValueAtTime(1e-4,F+.42),j.connect(K),K.connect(Y),Y.connect(g),j.start(F,y*.47%2.1,.45);const $=e.createBufferSource();$.buffer=Mt,$.loop=!0;const Pe=e.createBiquadFilter();Pe.type="lowpass",Pe.frequency.setValueAtTime(175,F+.04),Pe.frequency.exponentialRampToValueAtTime(54,F+3.1);const Le=e.createGain();Le.gain.setValueAtTime(1e-4,F+.03),Le.gain.linearRampToValueAtTime(.56,F+.18),Le.gain.linearRampToValueAtTime(.32,F+.85),Le.gain.linearRampToValueAtTime(.42,F+1.35),Le.gain.exponentialRampToValueAtTime(1e-4,F+3.25),$.connect(Pe),Pe.connect(Le),Le.connect(g),$.start(F+.03,y*.31%2,3.3);const Ve=e.createOscillator();Ve.type="sine",Ve.frequency.setValueAtTime(56,F+.04),Ve.frequency.exponentialRampToValueAtTime(31,F+2.4);const bt=e.createGain();bt.gain.setValueAtTime(1e-4,F+.04),bt.gain.linearRampToValueAtTime(.24,F+.14),bt.gain.exponentialRampToValueAtTime(1e-4,F+2.5),Ve.connect(bt),bt.connect(g),Ve.start(F+.04),Ve.stop(F+2.55)}function yt(U,F,ue,oe,g,j,K){const{hz:Y,gain:$}=te[U];Y.cancelScheduledValues(F),Y.setValueAtTime(ue,F),Y.exponentialRampToValueAtTime(oe,F+K),$.cancelScheduledValues(F),$.setValueAtTime(1e-4,F),$.linearRampToValueAtTime(g,F+j),$.exponentialRampToValueAtTime(1e-4,F+K),$.linearRampToValueAtTime(0,F+K+.005)}function Jt(U="safe"){if(!nt())return;const F=e.currentTime+.004,ue=U==="close"?880:659.25;yt(0,F,ue,ue*1.03,.1,.006,.23),yt(1,F+.043,ue*1.5,ue*1.53,.055,.005,.18)}function eo(U=0){if(!nt())return;const F=e.currentTime+.004,ue=Lt(U,0,13)/13,oe=440*(1+.5*ue);yt(2,F,103,18,.34,.006,.31),yt(3,F+.012,oe,oe*1.1,.105,.012,.46),yt(4,F+.049,oe*1.25,oe*1.375,.082,.01,.43),yt(5,F+.083,oe*1.5,oe*1.65,.072,.009,.52),yt(6,F,360,1930+ue*680,.048,.13,.4)}function Wo(U=60,F=1){if(!nt())return;const ue=e.currentTime+.004,oe=Lt((Number(U)||50)/110,.35,1.25);M=-M;const g=e.createBufferSource();g.buffer=gt;const j=e.createBiquadFilter();j.type="bandpass",j.frequency.setValueAtTime(1250+oe*850,ue),j.frequency.exponentialRampToValueAtTime(210,ue+.32),j.Q.value=1.9;const K=ka(e,M*.55);K.pan&&(K.pan.setValueAtTime(M*.55,ue),K.pan.linearRampToValueAtTime(-M*.45,ue+.32));const Y=e.createGain();Y.gain.setValueAtTime(1e-4,ue),Y.gain.linearRampToValueAtTime(.26*oe,ue+.055),Y.gain.exponentialRampToValueAtTime(1e-4,ue+.34),g.connect(j),j.connect(Y),Y.connect(K),K.connect(z),K.connect(k),g.start(ue,y*.89%2.1,.36);const $=Lt((Math.trunc(F)||1)-1,0,br.length-1),Pe=br[$],Le=Pe*1.4983,Ve=ka(e,M*.2);Ve.connect(z);for(let bt=0;bt<2;bt++){const Et=e.createOscillator(),ao=e.createGain(),Oe=ue+bt*.032;Et.type=bt===0?"sine":"triangle",Et.frequency.setValueAtTime(bt===0?Pe:Le,Oe),ao.gain.setValueAtTime(1e-4,Oe),ao.gain.linearRampToValueAtTime(bt===0?.12:.065,Oe+.012),ao.gain.exponentialRampToValueAtTime(1e-4,Oe+.38),Et.connect(ao),ao.connect(Ve),Et.start(Oe),Et.stop(Oe+.4)}}function Ke(U=1){if(!nt())return;const F=e.currentTime+.003,ue=U<0?-.36:.36,oe=e.createBufferSource();oe.buffer=gt;const g=e.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(480,F),g.frequency.exponentialRampToValueAtTime(980,F+.13),g.Q.value=1.5;const j=ka(e,ue),K=e.createGain();K.gain.setValueAtTime(1e-4,F),K.gain.linearRampToValueAtTime(.11,F+.025),K.gain.exponentialRampToValueAtTime(1e-4,F+.14),oe.connect(g),g.connect(K),K.connect(j),j.connect(z),oe.start(F,y*1.13%2.4,.16)}function So(){if(!nt())return;const U=e.currentTime+.004;Ie&&(Ie.gain.setTargetAtTime(.14,U,.02),q=U+2.05);const F=e.createOscillator(),ue=e.createGain();F.type="sine",F.frequency.setValueAtTime(125,U),F.frequency.exponentialRampToValueAtTime(26,U+.58),ue.gain.setValueAtTime(1e-4,U),ue.gain.linearRampToValueAtTime(.62,U+.008),ue.gain.exponentialRampToValueAtTime(1e-4,U+.72),F.connect(ue),ue.connect(z),F.start(U),F.stop(U+.76);const oe=e.createBufferSource();oe.buffer=Mt;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.setValueAtTime(760,U),g.frequency.exponentialRampToValueAtTime(95,U+1.28);const j=e.createGain();j.gain.setValueAtTime(1e-4,U),j.gain.linearRampToValueAtTime(.54,U+.015),j.gain.exponentialRampToValueAtTime(1e-4,U+1.32),oe.connect(g),g.connect(j),j.connect(z),j.connect(k),oe.start(U,.1,1.38);const K=e.createBufferSource();K.buffer=je;const Y=e.createBiquadFilter();Y.type="bandpass",Y.frequency.setValueAtTime(1850,U),Y.frequency.exponentialRampToValueAtTime(520,U+.65),Y.Q.value=1.05;const $=e.createGain();$.gain.setValueAtTime(1e-4,U),$.gain.linearRampToValueAtTime(.28,U+.012),$.gain.exponentialRampToValueAtTime(1e-4,U+.68),K.connect(Y),Y.connect($),$.connect(z),$.connect(k),K.start(U,.25,.72)}function et(U){n=!!U,Ue(),Je()}function fo(){return n}function it(U){o=!!U,Je()}function ft(){return o}function jt(U){r=!!U,Ue(),Je()}function ot(U={}){return U.audioUnlocked=c,U.audioMuted=n,U.radioEnabled=o,U.gear=l,U.rpmNorm=a,U}function no(){if(!s){s=!0,c=!1,o=!1;for(let U=0;U<Fe.length;U++)try{Fe[U].stop()}catch{}if(Fe.length=0,te.length=0,L)try{L.disconnect()}catch{}if(e){const U=e;e=null;try{const F=U.close();F&&typeof F.catch=="function"&&F.catch(()=>{})}catch{}}}}return{unlock:Qt,setMuted:et,isMuted:fo,setRadioEnabled:it,isRadioEnabled:ft,setPaused:jt,update:Ot,playThunder:Uo,playDodge:Jt,playExtremeDodge:eo,playNearMiss:Wo,playLaneChange:Ke,playExplosion:So,getState:ot,dispose:no}}const m0=["#7496a7","#83bbab","#8395c5","#ddb675","#c5dfe3","#bdad8b"];function Pl(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(hover: none) and (pointer: coarse)").matches}function za(){try{const t=screen.orientation?.lock?.("landscape");t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}function Hr(){const t=document.documentElement;if(!t)return null;if(t.requestFullscreen)try{return t.requestFullscreen({navigationUI:"hide"})}catch{return t.requestFullscreen()}return t.webkitRequestFullscreen?t.webkitRequestFullscreen():null}function Jo(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function Cl(){const t=document.documentElement;return!!(t&&(t.requestFullscreen||t.webkitRequestFullscreen))}function Fa(){const t=document.documentElement;if(!t)return!1;try{if(Jo()){const n=document.exitFullscreen||document.webkitExitFullscreen;if(!n)return!1;const o=n.call(document);return o?.catch&&o.catch(()=>{}),!0}if(!(t.requestFullscreen||t.webkitRequestFullscreen))return!1;const c=Hr();return c?.catch&&c.catch(()=>{}),!0}catch{return!1}}function Fl(t){const e=g=>document.getElementById(g),c=new AbortController,n=(g,j,K,Y)=>{g&&g.addEventListener(j,K,{signal:c.signal})},o=e("observatory"),r=e("eventBar"),s=e("weatherBoard"),l=e("presets"),a=e("weatherIndex"),u=e("weatherDetail"),p=e("progress"),m=e("progressValue"),f=e("view"),y=e("bolt"),b=e("fullscreen"),A=e("mute"),h=e("radio"),M=e("mode"),q=e("restart"),S=e("speed"),P=e("speedValue"),L=e("gearBadge"),G=e("lanes"),z=G?G.children:[],k=e("distance"),C=e("section"),I=e("nearMiss"),W=e("combo"),X=e("instruments"),ce=e("raceStats"),E=e("score"),H=e("bestScore"),w=e("overdrive"),D=e("fps"),se=e("simStatus"),re=e("shotNumber"),_=e("cameraLabel"),T=e("pauseModal"),V=T.querySelectorAll("[data-mode]"),d=T.querySelectorAll("[data-camera]"),N=e("pauseMute"),O=e("pauseRadio"),Q=e("pauseFullscreen"),te=e("drawerToggle"),pe=e("drawerClose"),le=e("mobileMode"),xe=e("mobileModeLabel"),ve=e("mobileMute"),Ge=e("mobileMuteLabel"),Se=e("mobileRestart"),we=e("mobileView"),Me=e("touchControls"),Te=e("touchLeft"),Ie=e("touchRight"),Ce=e("touchBrake"),je=e("touchThrottle"),gt=e("rotateEnterLandscape"),Mt=e("rotateDismiss");let Fe=!1,Ue=!1,Je=!1,pt=!1,Xt=Jo(),Qt=null;const nt=new Set,It={throttle:!1,brake:!1},Zt=[];function Xe(){t.onUserGesture?.()}function Ao(g=Jo()){Xt=g,Qt!==g&&(Qt=g,b&&(b.setAttribute("aria-pressed",String(g)),b.title=g?"退出全屏 [F]":"切换全屏 [F]",b.firstChild?.nodeType===Node.TEXT_NODE&&(b.firstChild.nodeValue=g?"退出 ":"全屏 ")),Q&&Q.setAttribute("aria-pressed",String(g)))}Cl()||(b&&(b.hidden=!0),Q&&(Q.hidden=!0)),Ao(Xt);const Ot=()=>{const g=Jo(),j=g!==Xt;Ao(g),g&&Pl()&&za(),j&&t.onFullscreenChange?.(g)};n(document,"fullscreenchange",Ot),n(document,"webkitfullscreenchange",Ot);function Uo(){if(Jo()){za();return}let g=null;try{g=Hr()}catch{g=null}g&&typeof g.then=="function"?g.then(za,()=>{za()}).catch(()=>{}):za()}n(gt,"click",()=>{Xe(),Uo()}),n(Mt,"click",()=>{Xe(),document.body.classList.add("portrait-dismissed")});function yt(g){Fe=!!g,s&&s.classList.toggle("open",Fe),te&&te.setAttribute("aria-expanded",String(Fe))}function Jt(){return Fe}function eo(){jt=null,nt.clear(),Je=!1,pt=!1;for(let g=0;g<Zt.length;g++)Zt[g]()}function Wo(g){g!==T.open&&(g?(T.showModal(),T.scrollTop=0):T.close())}function Ke(){Xe(),t.setPauseMenuOpen(!T.open)}n(e("menu"),"click",Ke),n(e("mobileMenu"),"click",Ke),n(e("resume"),"click",Ke),n(T,"cancel",g=>{g.preventDefault(),t.setPauseMenuOpen(!1)});for(const g of V)n(g,"click",()=>t.setMode(g.dataset.mode));for(const g of d)n(g,"click",()=>t.setCamera(Number(g.dataset.camera)));n(N,"click",t.toggleMute),n(O,"click",t.toggleRadio),n(Q,"click",()=>{Xe(),Fa()}),n(e("pauseRestart"),"click",()=>{Xe(),t.resetRun(),t.setPauseMenuOpen(!1)});function So(g,j,K){const Y=document.createElement("button");Y.type="button",Y.dataset.weather=j;const $=document.createElement("i");return Y.style.setProperty("--swatch",m0[K]),g===l&&(Y.title=`${Bo[j].label} [${K+1}]`),Y.append($,Bo[j].label),g.append(Y),n(Y,"click",()=>{Xe(),t.setWeather(j)}),Y}const et=ps.map((g,j)=>So(l,g,j)),fo=ps.map((g,j)=>So(e("pauseWeather"),g,j));n(f,"click",()=>{Xe(),t.cycleCamera()}),n(y,"click",()=>{Xe(),t.triggerLightning()}),n(b,"click",()=>{Xe(),Fa()}),n(A,"click",()=>{Xe(),t.toggleMute()}),n(h,"click",()=>{Xe(),t.toggleRadio()}),n(M,"click",()=>{Xe(),t.toggleMode()}),n(q,"click",()=>{Xe(),t.resetRun()}),n(S,"input",g=>{Xe(),t.setSpeed(g.target.valueAsNumber)}),n(te,"click",()=>{Xe(),yt(!Fe)}),n(pe,"click",()=>{Xe(),yt(!1)}),n(le,"click",()=>{Xe(),t.toggleMode()}),n(ve,"click",()=>{Xe(),t.toggleMute()}),n(Se,"click",()=>{Xe(),t.resetRun()}),n(we,"click",()=>{Xe(),t.cycleCamera()}),n(Me,"contextmenu",g=>g.preventDefault());function it(g,j){if(!g)return;const K=new Set,Y=$=>{$===void 0?K.clear():K.delete($),K.size===0&&g.classList.remove("active")};n(g,"pointerdown",$=>{$.preventDefault(),$.stopPropagation(),Xe(),Fe&&yt(!1);try{g.setPointerCapture($.pointerId)}catch{}K.add($.pointerId),g.classList.add("active"),t.steer(j)}),n(g,"pointerup",$=>Y($.pointerId)),n(g,"pointercancel",$=>Y($.pointerId)),n(g,"lostpointercapture",$=>Y($.pointerId)),Zt.push(()=>Y())}function ft(g,j){if(!g)return;const K=new Set,Y=$=>{$===void 0?K.clear():K.delete($);const Pe=K.size>0;g.classList.toggle("active",Pe),j(Pe)};n(g,"pointerdown",$=>{if($.preventDefault(),$.stopPropagation(),Xe(),Fe&&yt(!1),!Ue){try{g.setPointerCapture($.pointerId)}catch{}K.add($.pointerId),g.classList.add("active"),j(!0)}}),n(g,"pointerup",$=>Y($.pointerId)),n(g,"pointercancel",$=>Y($.pointerId)),n(g,"lostpointercapture",$=>Y($.pointerId)),Zt.push(()=>Y())}it(Te,-1),it(Ie,1),ft(Ce,g=>{pt=g}),ft(je,g=>{Je=g});let jt=null,ot=0,no=0;n(o,"pointerdown",g=>{if(Xe(),Fe&&yt(!1),jt===null){jt=g.pointerId,ot=g.clientX,no=g.clientY;try{o.setPointerCapture(jt)}catch{}}}),n(o,"pointermove",g=>{jt===g.pointerId&&(t.dragCamera(g.clientX-ot,g.clientY-no),ot=g.clientX,no=g.clientY)});const U=g=>{jt===g.pointerId&&(jt=null)};n(o,"pointerup",U),n(o,"pointercancel",U),n(o,"lostpointercapture",U),n(window,"keydown",g=>{if(!(g.ctrlKey||g.metaKey||g.altKey)){if(g.key==="Escape"||g.code==="Escape"){g.preventDefault(),g.repeat||Ke();return}if(T.open){/^(Key[WASD]|Arrow\w+|Space)$/.test(g.code)&&g.preventDefault();return}(g.code==="Space"||g.code.startsWith("Arrow"))&&g.preventDefault(),!g.repeat&&(Xe(),!Ue&&(g.code==="KeyW"||g.code==="KeyS"||g.code==="ArrowUp"||g.code==="ArrowDown")&&nt.add(g.code),g.code==="KeyA"||g.code==="ArrowLeft"?t.steer(-1):g.code==="KeyD"||g.code==="ArrowRight"?t.steer(1):/^Digit[1-6]$/.test(g.code)?t.setWeather(ps[Number(g.code.slice(-1))-1]):g.code==="KeyV"?t.cycleCamera():g.code==="KeyL"?t.triggerLightning():g.code==="KeyF"&&!g.shiftKey?Fa():g.code==="KeyM"?t.toggleMode():g.code==="KeyR"?t.resetRun():g.code==="KeyN"?t.toggleMute():g.code==="KeyB"?t.toggleRadio():g.code==="Space"&&t.togglePause())}}),n(window,"keyup",g=>nt.delete(g.code)),n(window,"blur",()=>{eo(),t.onBlur?.()}),n(document,"visibilitychange",()=>{document.hidden&&eo()});function F(){return Ue?(It.throttle=!1,It.brake=!1,It):(It.throttle=Je||nt.has("KeyW")||nt.has("ArrowUp"),It.brake=pt||nt.has("KeyS")||nt.has("ArrowDown"),It)}function ue(g){g.crashing&&!Ue&&eo(),Ue=!!g.crashing;const j=ps.indexOf(g.weatherKey);for(let Ve=0;Ve<et.length;Ve++)et[Ve].setAttribute("aria-pressed",String(Ve===j)),fo[Ve].setAttribute("aria-pressed",String(Ve===j));a&&(a.textContent=`0${j+1} / 06`),u&&(u.textContent=g.weatherDescription),p&&(p.style.transform=`scaleX(${g.transitionProgress})`),m&&(m.textContent=g.transitioning?`${Math.round(g.transitionProgress*100)}%`:"稳定");const K=g.gameMode==="challenge",Y=!g.audioMuted;for(const Ve of V)Ve.setAttribute("aria-pressed",String(Ve.dataset.mode===g.gameMode));for(const Ve of d)Ve.setAttribute("aria-pressed",String(Number(Ve.dataset.camera)===g.cameraPreset));N.setAttribute("aria-pressed",String(Y)),O.setAttribute("aria-pressed",String(g.radioEnabled)),Ao(Jo()),A&&A.setAttribute("aria-pressed",String(Y)),h&&h.setAttribute("aria-pressed",String(g.radioEnabled)),M&&M.setAttribute("aria-pressed",String(K)),le&&le.setAttribute("aria-pressed",String(K)),xe&&(xe.textContent=K?"挑战":"休闲"),ve&&ve.setAttribute("aria-pressed",String(Y)),Ge&&(Ge.textContent=Y?"音效":"静音"),te&&te.style.setProperty("--swatch",m0[j]||m0[0]);const $=Math.round(g.speed),Pe=g.speed>220;X.classList.toggle("cap-armed",g.isAtCurrentCap),ce.hidden=!K,w.textContent=`×${g.overdriveStacks}/13 · ${g.currentMaxSpeed}`,K&&(E.textContent=String(g.score),H.textContent=String(g.bestScore)),S&&(S.disabled=Ue,S.max=String(g.currentMaxSpeed),S.value=String($),S.style.setProperty("--fill",`${100*$/g.currentMaxSpeed}%`)),P&&(P.textContent=String($).padStart(3,"0"),P.classList.toggle("fast",g.speed>160&&!Pe),P.classList.toggle("overdrive",Pe)),L&&(L.textContent=Pe?"OD":`G${g.gear||1}`,L.classList.toggle("fast",g.speed>160&&!Pe),L.classList.toggle("overdrive",Pe)),I&&(I.textContent=String(g.nearMissCount)),W&&(W.textContent=`×${g.combo}`,W.classList.toggle("on",g.combo>0)),r&&(r.hidden=!g.eventActive,r.classList.toggle("crash",Ue),r.classList.toggle("challenge",K),r.classList.toggle("extreme",!Ue&&g.eventActive&&g.eventGrade==="extreme"),r.hidden||(r.textContent=Ue?`碰撞 · ${g.crashRemaining.toFixed(1)} s 后恢复`:g.eventText)),k&&(k.textContent=(g.distanceS/1e3).toFixed(2)),C&&(C.textContent=g.sectionLabel);const Le=Math.round(g.lane);G&&G.setAttribute("aria-label",`第 ${Le+1} 车道，共 ${en} 条`);for(let Ve=0;Ve<z.length;Ve++)z[Ve].classList.toggle("current",Ve===Le),z[Ve].classList.toggle("target",Ve===g.targetLane);Te&&Te.classList.toggle("at-edge",g.targetLane<=0),Ie&&Ie.classList.toggle("at-edge",g.targetLane>=en-1),D&&(D.textContent=String(Math.round(g.fps))),se&&(se.textContent=g.paused?"暂停":Ue?"恢复中":g.invulnerability>0?"保护中":"巡航"),re&&(re.textContent=`0${g.cameraPreset+1}`),_&&(_.textContent=g.cameraLabel)}function oe(){Wo(!1),eo(),c.abort()}return{sync:ue,getInputs:F,clearInputs:eo,setPauseMenuOpen:Wo,isPauseMenuOpen:()=>T.open,setDrawerOpen:yt,isDrawerOpen:Jt,isFullscreen:Jo,toggleFullscreen:Fa,dispose:oe}}const Fs=t=>document.getElementById(t),Ts=new URLSearchParams(location.search).get("debug")==="1",Kr=new AbortController,Ia=(t,e,c)=>t.addEventListener(e,c,{signal:Kr.signal});let Yr=0,T0=0,wr=0;const $r=console.error;Ts&&(console.error=(...t)=>{Yr++,$r.apply(console,t)},Ia(window,"error",()=>T0++),Ia(window,"unhandledrejection",()=>T0++));const Wt=(t,e,c)=>Math.min(c,Math.max(e,t)),Mn=220,Mr=10,Ll=.05,Tr=13;function Rl(){const t=Fs("observatory"),e=new _i({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),c=e.getContext(),n=new As,o=new As,r=Xi(),s=$i(),l=s.state,a=new Hi(48,1,r.uClip.value.x,r.uClip.value.y),u=mc(e,r),p=Ic(e,n,o,r),m=bc(e),f=ll(n,o,r,m),y=Ac(e),b=ml(n,o,r,y),A=Kc(n,o,r),h=Jc(n,o,r),M=al(n,o,r),q=zl(),S=[{eye:[.95,2.05,5.15],focus:[-.08,1.32,-8.5],fov:48,maxFov:66,odFov:75,drop:.22,label:"追尾纵深"},{eye:[3.95,1.48,2.35],focus:[-.15,1.08,-.55],fov:41,maxFov:50,odFov:56,drop:0,label:"电影侧后方"},{eye:[1.55,.72,3.65],focus:[.18,1.15,-6],fov:58,maxFov:72,odFov:80,drop:.14,label:"低机位狂飙"},{label:"第一人称",fov:62,maxFov:76,odFov:84,drop:0,firstPerson:!0}],P={open:"观景高架",cableBridge:"云江斜拉桥",barrier:"弧形声屏障"},L=!1;let G=0,z=90,k=!1,C=!1,I=0,W=0,X=0,ce=0,E=0,H=1,w=1,D=0,se=0,re=0,_=!1,T=!1,V=1,d=E,N=H,O=se,Q=re,te=-1/0,pe="casual",le=!1,xe=0,ve=0,Ge=0,Se=0,we=0,Me=0,Te=0,Ie=0,Ce=0,je=0,gt=0,Mt="",Fe=0,Ue=0,Je=Mn,pt=1,Xt="",Qt=0;const nt={serial:0,ttc:0,gap:0,wasAtCap:!1,speedAtStart:0,expiresAt:0};let It="",Zt=0,Xe=0,Ao=0,Ot=-10;const Uo=Fs("impactFlash");let yt=0,Jt=0,eo=0,Wo=-1,Ke=!0,So=!1;const et=1/60,fo=Vt.degToRad(22),it=Kn(E,H),ft=Kn(E,H),jt=r.uOriginOffset.value,ot=new ie,no=new ie,U={speedKmh:z,distanceS:E,throttle:!1,braking:!1,crashing:!1,sectionTheme:it.zone,weather:l,cameraPreset:G},F={weatherKey:l.weatherKey,weatherDescription:l.description,transitioning:l.transitioning,transitionProgress:l.transitionProgress,gameMode:pe,crashing:le,crashRemaining:0,invulnerability:ve,paused:k,speed:z,distanceS:E,sectionLabel:P[it.zone],lane:H,targetLane:w,nearMissCount:we,combo:Me,score:Ce,bestScore:je,overdriveStacks:Fe,currentMaxSpeed:Je,isAtCurrentCap:!1,eventGrade:Xt,eventText:It,eventActive:!1,fps:ce,cameraPreset:G,cameraLabel:S[G].label,audioMuted:!1,radioEnabled:!1,gear:1};function ue(){U.speedKmh=z,U.distanceS=E,U.throttle=T,U.braking=_,U.crashing=le,U.sectionTheme=it.zone,U.weather=l,U.cameraPreset=G}function oe(B,fe=!1){s.setWeather(B,fe),Ke=!0}function g(){}function j(){return!le&&z>=Je-1}function K(B){Fe=Wt(Math.trunc(B),0,Tr),Je=Mn+Fe*Mr,pt=1+Fe*Ll,z=Math.min(z,Je),Ke=!0}function Y(){nt.serial=Ue=Me=Ie=0,Xt="",K(0)}function $(){Y(),Ce=gt=0,Mt=""}function Pe(B){!le&&Number.isFinite(B)&&(z=Wt(B,0,Je)),ue(),q.update(0,U),Ke=!0}function Le(B,fe=1.55,ge=""){It=B,Xt=ge,Zt=I+fe,Ke=!0}function Ve(B){B!==pe&&(h.reset(B,E),pe=B,Qt=Vt.smoothstep(z,Mn,350),$(),ue(),q.update(0,U),Le(B==="casual"?"休闲模式 · 自由巡航":"挑战模式 · 高速穿插"))}function bt(){Ve(pe==="casual"?"challenge":"casual")}function Et(B){q.setMuted(!!B),Ke=!0}function ao(){q.unlock();const B=!q.isMuted();q.setMuted(B),Le(B?"音效已静音":"音效已开启",1.2)}function Oe(B){q.setRadioEnabled(!!B),Ke=!0}function ko(){q.unlock();const B=!q.isRadioEnabled();q.setRadioEnabled(B),Le(B?q.isMuted()?"都市电台已开启（当前静音）":"都市巡航电台 · 已开启":"都市巡航电台 · 已关闭",1.35)}function zo(){te=-1/0,$(),Qt=0,Bt.clearInputs(),_=T=le=!1,M.reset(),xe=ve=Ge=Se=we=Me=Te=Ie=0,E=D=se=re=Jt=0,H=w=V=1,z=90,h.reset(pe,E),He(),po(),ue(),q.update(0,U),Le("重新出发")}function po(){const{pos:B,tangent:fe,right:ge}=Kn(E,H,0,it);B.sub(jt),Math.hypot(B.x,B.z)>2e3&&(ot.set(B.x,0,B.z),f.recenter(ot.x,ot.y,ot.z),b.recenter(ot),p.recenter(ot),A.recenter(ot),h.recenter(ot),M.recenter(ot),B.sub(ot),ft.pos.sub(ot),a.position.sub(ot),no.sub(ot)),p.follow(B,fe,ge)}function He(){d=E,N=H,O=se,Q=re}function kn(B){if(!Number.isFinite(B))throw new RangeError("Invalid distance");nt.serial=0,te=-1/0,E=B,h.reset(pe,E),He(),po(),ue(),q.update(0,U),Ke=!0,vo()}function zn(B,fe=!0){if(!Number.isFinite(B))throw new RangeError("Invalid lane");if(le)return;const ge=Wt(Math.round(B),0,en-1);!fe&&ge!==w&&(ho(),q.playLaneChange(Math.sign(ge-w))),w=ge,Ke=!0,fe&&(nt.serial=0,H=w,D=se=re=0,V=H<1.5?1:-1,He(),po(),vo())}function Xn(B,fe,ge){const{pos:qe,tangent:Be,right:tt,up:Ze}=ft,ct=S[G],lt=Vt.smoothstep(z,115,220),dt=Vt.smoothstep(z,Mn,350),mt=Vt.smoothstep(Ue,.25,1);let Pt=0;if(!k&&!le&&z>110){Pt=lt*lt*(.01*Math.sin(ge*87)+.007*Math.sin(ge*139)),Pt+=dt*(.004*Math.sin(ge*112)+.003*Math.cos(ge*73));const Dt=(ge-te)/.09;Dt>=0&&Dt<1&&(Pt+=.025*Math.cos(Dt*5.1)*(1-Dt)**2)}let Lo,rn=Vt.lerp(ct.fov,ct.maxFov,lt)+(ct.odFov-ct.maxFov)*Math.max(dt,Qt)+1.65*mt;if(ct.firstPerson){const Dt=Wt((1/a.aspect-1.05)/1.12,0,1),jo=1.315+.17*Dt-.018*lt+Pt*.36,Zn=.23+.19*Dt-.068*lt-.027*dt-.012*mt;rn+=Dt*(27-10*lt-5*dt),a.position.copy(qe).addScaledVector(Ze,jo*Math.cos(fe)).addScaledVector(tt,-jo*Math.sin(fe)).addScaledVector(Be,-Zn),no.copy(a.position).addScaledVector(Be,22).addScaledVector(Ze,-.84*(1-lt)),Lo=fe*.55}else{const{eye:Dt,focus:jo}=ct,Zn=Wt((1.15-a.aspect)/.72,0,1),Jn=G===0?1:V,Oa=Wr(B),ea=Wt(Dt[0]*Jn,-6.55-Oa,6.55-Oa),Rn=Math.sqrt(Dt[2]**2+Dt[0]**2-ea**2)+Zn*2.8+(G===0?lt*.55:0),Vn=Dt[1]-lt*ct.drop+Pt;a.position.copy(qe).addScaledVector(tt,ea).addScaledVector(Ze,Vn).addScaledVector(Be,-Rn+.09*mt),no.copy(qe).addScaledVector(tt,jo[0]*Jn).addScaledVector(Ze,jo[1]).addScaledVector(Be,-jo[2]),Lo=G===0?fe*(.14+.11*lt)+tt.y*.46*lt:fe*.06}a.up.copy(Ze),a.lookAt(no),a.position.add(M.getCameraShake()),a.rotateY(W),a.rotateX(-X),a.rotateZ(Lo),a.fov=rn,a.updateProjectionMatrix()}function Po(B){G=Wt(Math.trunc(B)||0,0,S.length-1),A.setFirstPerson(G===3),V=H<1.5?1:-1,W=X=0,Ke=!0}function nn(B=1){const fe=Wt(Math.trunc(B)||0,0,2);p.triggerLightning(fe),Ot=I,q.playThunder(fe),Ke=!0}function an(B){te=-1/0,k=!!B,Jt=0,yt=performance.now(),He(),q.setPaused(k||C),!k&&Bt.isPauseMenuOpen()&&Bt.setPauseMenuOpen(!1),Ke=!0}function mo(B){B&&(Bt.setDrawerOpen(!1),Bt.clearInputs(),_=T=!1),an(B),B&&(Co(),Bt.setPauseMenuOpen(!0))}const Bt=Fl({onUserGesture(){q.unlock(),Ke=!0},setWeather(B){oe(B)},cycleCamera(){Po((G+1)%S.length)},setCamera:Po,setMode:Ve,setPauseMenuOpen:mo,triggerLightning(){nn()},toggleMute:ao,toggleRadio:ko,toggleMode:bt,resetRun:zo,setSpeed:Pe,steer(B){zn(w+B,!1)},togglePause(){an(!k)},dragCamera(B,fe){const ge=S[G].firstPerson?.38:.62;W=Wt(W-B*.003,-1.12,1.12),X=Wt(X+fe*.003,-ge,ge),Ke=!0},onBlur(){_=T=!1},onFullscreenChange(B){sn(),Le(B?"已进入全屏":"已退出全屏",1.2)}});function Co(){q.getState(F),F.weatherKey=l.weatherKey,F.weatherDescription=l.description,F.transitioning=l.transitioning,F.transitionProgress=l.transitionProgress,F.gameMode=pe,F.crashing=le,F.crashRemaining=Math.max(0,zs-xe),F.invulnerability=ve,F.paused=k,F.speed=z,F.distanceS=E,F.sectionLabel=P[it.zone]||"观景高架",F.lane=H,F.targetLane=w,F.nearMissCount=we,F.combo=Me,F.score=Math.round(Ce),F.bestScore=je,F.overdriveStacks=Fe,F.currentMaxSpeed=Je,F.isAtCurrentCap=j(),F.eventGrade=Xt,F.eventText=It,F.eventActive=le||I<Zt,F.fps=ce,F.cameraPreset=G,F.cameraLabel=S[G].label,Bt.sync(F)}function Fo(){const B=Bt.getInputs();T=B.throttle,_=B.brake;const fe=j(),ge=z>Mn;z=Wt(z+et*(_?-42:T?28*pt:0),0,Je),(fe!==j()||ge!==z>Mn)&&(Ke=!0),E+=z*et/3.6;const qe=Math.floor(E/40)*40;z>110&&d<qe&&(te=I-(E-qe)*3.6/z);const Be=9;D+=et*(Be*Be*(w-H)-2*Be*D),H=Wt(H+et*D,0,en-1),Math.abs(H-w)+Math.abs(D)<1e-5&&(H=w,D=0);const tt=Wt(-D*.115,-fo,fo);se+=(tt-se)*.22;const Ze=Wt(-D*.055,-.22,.22);re+=(Ze-re)*.28}function ho(){const B=h.slots;let fe=null,ge=1/0,qe=0;for(let tt=0;tt<B.length;tt++){const Ze=B[tt];if(!Ze.active||Math.abs(Ze.lane-H)>=.56)continue;const ct=Ze.s-Ze.spec.length*.5-(E+1.15),lt=z/3.6-Ze.v;ct>0&&ct<ge&&lt>2.5&&(fe=Ze,ge=ct,qe=lt)}const Be=nt;Be.serial=0,!(!fe||ge/qe>1.2&&ge>34)&&(Be.serial=fe.serial,Be.gap=ge,Be.ttc=ge/qe,Be.wasAtCap=j(),Be.speedAtStart=z,Be.expiresAt=I+1.35)}function to(){const B=nt;if(!B.serial)return;if(I>B.expiresAt+1e-9){B.serial=0;return}const fe=h.slots;for(let ge=0;ge<fe.length;ge++){const qe=fe[ge];if(!qe.active||qe.serial!==B.serial)continue;if(Math.abs(H-qe.lane)<=.62||qe.s-E>4.5)return;B.serial=0;const Be=pe==="challenge",tt=B.ttc<=.38||B.gap<=9.5,Ze=B.wasAtCap&&tt,ct=B.ttc<=.68||B.gap<=18;if(!ct&&B.ttc>1.15&&B.gap>32)return;const lt=Math.max(1,B.speedAtStart/110),dt=1+Math.min(Me,12)*.15,mt=Math.round((Ze?1500:ct?560:220)*lt*dt);if(Be&&(Ce+=mt),ct&&(Me++,Ie=I+4.8,Te=Math.max(Te,Me)),Mt=Ze?"extreme":ct?"close":"safe",Ze){gt++,Fe<Tr&&(K(Fe+1),T&&!_&&(z=Math.min(Je,z+3.5))),Ue=1,q.playExtremeDodge(Fe);const Pt=Be?` (+${mt})`:"";Le(`【极限避让】过载 ×${Fe} · 上限 ${Je} KM/H${Pt}`,1.85,"extreme")}else{q.playDodge(Mt);const Pt=ct?"惊险避让":"安全避让",Lo=tt&&!B.wasAtCap?"满速可触发极限避让 ":"";Le(Be?`${Pt} · ${Lo}+${mt}`:Pt,1.45,Mt)}return}B.serial=0}function Pn(){const B=h.slots;if(ve<=0)for(let fe=0;fe<B.length;fe++){const ge=B[fe];if(ge.active&&M0(ge.prevS-d,ge.s-E,ge.prevLane-N,ge.lane-H,1.15+ge.spec.length*.5,.26+.33)){Ge=ge.serial,le=!0,xe=0,Se++,Bt.clearInputs(),_=T=!1,z=D=se=re=Qt=0,Y(),He(),M.trigger(it.pos,it.right,it.up,it.tangent),q.playExplosion(),Ke=!0;return}}to();for(let fe=0;fe<B.length;fe++){const ge=B[fe];if(!ge.active)continue;const qe=ge.prevS-d,Be=ge.s-E;if(Be>6&&(ge.passed=!1),z<=100||ge.passed||qe<0||Be>=qe||Be>=3.4)continue;const tt=Math.abs(H-ge.lane);if(tt<.6||tt>1.38)continue;ge.passed=!0,we++,Me++,Ie=Math.max(Ie,I+4.2),pe==="challenge"&&(Ce+=Math.round(220*Me*Math.max(1,z/120))),Te=Math.max(Te,Me);const Ze=Math.max(0,z-ge.v*3.6);q.playNearMiss(Ze,Me),(!Xt||I>=Zt)&&Le(`擦肩超车 ×${Me} · 差速 +${Math.round(Ze)} KM/H`,1.28),Ke=!0}pe==="challenge"&&(Ce+=et*z*(1+Fe*.14)*.45,je=Math.max(je,Math.round(Ce)))}function Qn(){le=!1,xe=0,ve=2.5,H=w=Math.round(H),D=se=re=0,V=H<1.5?1:-1,h.clearRecovery(E,H,Ge),He(),po(),Le("恢复驾驶 · 保护 2.5 s")}function Cn(){He(),I+=et,Ue=Math.max(0,Ue-et/.24),Qt=Math.max(0,Qt-et/.2),Me&&I+1e-9>=Ie&&(Me=0,Ke=!0),le||Fo(),po(),h.step(et,E,H,z),le?(xe+=et,M.update(et),xe+1e-9>=zs&&Qn()):(Pn(),ve>0&&(ve=ve<=et+1e-9?0:ve-et)),s.update(et),p.step(et,l);const B=r.uFlash.value;if(Ao<.12&&B>.35&&I-Ot>.55){Ot=I;const fe=r.uFlashDir.value.dot(it.right),ge=fe<-.18?0:fe>.18?2:1;q.playThunder(ge)}Ao=B,A.update(et,I,z,D,_,l,T),ue(),q.update(et,U),So=!0}function No(B){for(Jt+=B;Jt+1e-10>=et;)Cn(),Jt-=et}function vo(B=1){const fe=Vt.lerp(d,E,B),ge=Vt.lerp(N,H,B),qe=Vt.lerp(O,se,B),Be=Vt.lerp(Q,re,B),{pos:tt,tangent:Ze,right:ct,up:lt}=Kn(fe,ge,0,ft);tt.sub(jt),r.uDeckY.value=tt.y,f.update(fe),b.update(fe,tt),A.setPose(tt,Ze,ct,lt,qe,Be),Xn(ge,qe,I-(1-B)*et),h.present(B,l);const dt=!le&&(ve<=0||Math.floor((2.5-ve)*20+1e-7)%2===0);A.setVisible(dt);const mt=M.getFlashAmount();if(Xe!==mt&&(Xe=mt,Uo.style.opacity=String(mt)),Qi(r,l,I,z,Ue),So||(A.update(0,I,z,D,_,l,T),ue(),q.update(0,U)),So=!1,p.present(l),u.render(n,o,a,tt),Ts)for(let Lo=0,rn;(rn=c.getError())!==c.NO_ERROR&&Lo<16;Lo++)wr++;const Pt=performance.now();(Ke||Pt-Wo>140)&&(Co(),Wo=Pt),Ke=!1}function sn(){const B=Math.max(1,t.clientWidth),fe=Math.max(1,t.clientHeight);e.setPixelRatio(Math.min(Math.max(1,window.devicePixelRatio||1),1.5)),e.setSize(B,fe,!1),a.aspect=B/fe,u.resize(c.drawingBufferWidth,c.drawingBufferHeight),Ke=!0}function Fn(B){const fe=yt?Math.max(0,(B-yt)/1e3):0;yt=B,k||(fe>0&&(ce=ce?ce*.91+Math.min(240,1/fe)*.09:1/fe),No(Math.min(fe,.2))),(!k||Ke)&&vo(k?1:Wt(Jt/et,0,1)),eo=requestAnimationFrame(Fn)}Ia(document,"visibilitychange",()=>{C=document.hidden,q.setPaused(k||C),C&&(yt=0,Jt=0,He(),_=T=!1)}),Ia(window,"resize",sn);function Vs(){const{activeChunks:B,recenterCount:fe,seamMaxError:ge}=f.getMetrics(),{tuck:qe,sparkMode:Be,headlightMode:tt,wheelSpinRad:Ze}=A.getState(),{audioUnlocked:ct,audioMuted:lt,radioEnabled:dt,gear:mt,rpmNorm:Pt}=q.getState();return{weatherKey:l.weatherKey,weatherLabel:l.label,transitioning:l.transitioning,transitionProgress:l.transitionProgress,paused:k,pauseMenuOpen:Bt.isPauseMenuOpen(),fullscreen:Jo(),firstPerson:G===3,painterlyEnabled:L,cameraPreset:G,speedKmh:z,fps:ce,drawCalls:e.info.render.calls,distanceS:E,lane:H,targetLane:w,sectionTheme:it.zone,activeViaductChunks:B,recenterCount:fe,seamMaxError:ge,gameMode:pe,activeTraffic:h.active,trafficMax:h.max,trafficAvoidances:h.avoidances,crashing:le,crashElapsed:xe,invulnerability:ve,collisionCount:Se,nearMissCount:we,combo:Me,bestCombo:Te,score:Math.round(Ce),bestScore:je,overdriveStacks:Fe,currentMaxSpeed:Je,accelMultiplier:pt,isAtCurrentCap:j(),extremeDodgeCount:gt,lastDodgeGrade:Mt,overdrivePulse:Ue,trafficSnapshot:h.snapshot(E),activeCityChunks:b.getMetrics().activeChunks,tuck:qe,sparkMode:Be,headlightMode:tt,wheelSpinRad:Ze,audioUnlocked:ct,audioMuted:lt,radioEnabled:dt,gear:mt,rpmNorm:Pt,gpuGeometries:e.info.memory.geometries,gpuTextures:e.info.memory.textures,triangles:e.info.render.triangles,mrtActive:u.mrtActive,rt0Type:u.rt0Type,webglErrors:wr,consoleErrors:Yr,pageErrors:T0}}function so(){vo();const B=c.drawingBufferWidth,fe=c.drawingBufferHeight,ge=B*fe,qe=new Uint8Array(ge*4);c.readPixels(0,0,B,fe,c.RGBA,c.UNSIGNED_BYTE,qe);let Be=0,tt=0,Ze=0,ct=0;for(let dt=0;dt<qe.length;dt+=4){const mt=(qe[dt]*.2126+qe[dt+1]*.7152+qe[dt+2]*.0722)/255;Be+=mt,tt+=mt*mt,Ze+=+(mt<.008),ct+=+(mt>.992)}const lt=Be/ge;return{width:B,height:fe,meanLuma:lt,stdLuma:Math.sqrt(Math.max(0,tt/ge-lt*lt)),blackRatio:Ze/ge,whiteRatio:ct/ge,hasNaN:u.checkNonFinite()}}function Ln(B){le||!Number.isFinite(B)||(nt.serial=0,K(B),Pe(z))}Ts&&(window.__HIGHWAY_DEBUG__=Object.freeze({setWeather:oe,setTransitionSnapshot(B,fe,ge){s.setTransitionSnapshot(B,fe,ge),Ke=!0},setPainterly:g,setCameraPreset:Po,setOverdriveStacks:Ln,triggerLightning:nn,pause:an,teleport:kn,setLane:zn,setSimulatedSpeed(B,fe=!1){fe&&B>Je&&Number.isFinite(B)&&Ln(Math.ceil((B-Mn)/Mr)),Pe(B)},setMode:Ve,resetRun:zo,setAudioMuted:Et,setRadioEnabled:Oe,setPauseMenuOpen:mo,toggleFullscreen:Fa,spawnTrafficTest(B,fe,ge,qe=0){return Ke=!0,h.spawnTrafficTest(E,B,fe,ge,qe)},step(B,fe=1){if(!Number.isFinite(B*fe)||!Number.isFinite(B)||B<0||!Number.isSafeInteger(fe)||fe<0)throw new RangeError("Invalid step");No(B*fe),Ke=!0,vo()},getState:Vs,samplePixels:so})),po(),sn(),vo(),eo=requestAnimationFrame(Fn);function F0(){cancelAnimationFrame(eo),Kr.abort(),Bt.dispose(),q.dispose(),M.dispose(),h.dispose(),A.dispose(),b.dispose(),y.dispose(),f.dispose(),m.dispose(),p.dispose(),u.dispose(),e.dispose(),Ts&&(delete window.__HIGHWAY_DEBUG__,console.error=$r)}Ia(window,"pagehide",B=>{B.persisted||F0()})}try{Rl()}catch(t){Fs("fault").hidden=!1,Fs("fault").textContent=`无法启动观测台：${t.message}。请检查浏览器的 WebGL2 与硬件加速。`,console.error(t)}
