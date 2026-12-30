import{d as ke}from"./MinigameGameplayLab-BDIznmU6.js";import{G as O,u as xe,V as R,a as I,v as Z,M as q,w as se,k as N,l as ae,E as Lt,x as Ft,i as me,j as ve,y as qt,p as $e,n as _e,o as Ce,F as Re,z as et,P as F,q as Bt,h as te,m as mt,H as pe,J as X,K as ze,N as ft,X as He,C as tt,d as we,Y as We,c as D,Z as ce,_ as De,$ as Ze,a0 as ut,a1 as Rt,a2 as Wt,a3 as ot,W as It,A as Et,S as at,a4 as $t,e as Dt,f as Gt,U as Yt,a5 as Ut,L as st,O as Xt,r as Vt,D as kt,s as it,t as Ot}from"./three-DQSXUP_D.js";import{d as Ge,r as vt}from"./overseerExtraShots-CGYvrtqG.js";const qe=Math.PI*2,Ue="varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",Xe=t=>`varying vec3 vN,vV,vW; varying float vH; void main(){ vH=clamp(position.y/${t.toFixed(2)},0.0,1.0); vec4 wp=modelMatrix*vec4(position,1.0); vW=wp.xyz; vec4 mv=viewMatrix*wp; vV=normalize(-mv.xyz); vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*mv; }`;function nt(t,a,e,i=0){const s=new qt;return s.moveTo(-t,i),s.lineTo(t,i),s.lineTo(t,e),s.quadraticCurveTo(t,e+(a-e)*.62,0,a),s.quadraticCurveTo(-t,e+(a-e)*.62,-t,e),s.closePath()}function rt(t,a,e,i,s){const o=new Float32Array(t*3),r=new Float32Array(t),n=new me;for(let l=0;l<t;l++){const c=l*2.39996%qe,h=a+l*37%100/100*e;o[l*3]=Math.cos(c)*h,o[l*3+1]=l*53%100/100*s+i,o[l*3+2]=Math.sin(c)*h,r[l]=l*.61803%1}return n.setAttribute("position",new ve(o,3)),n.setAttribute("aSeed",new ve(r,1)),n}function Nt(){const t=[[.52,0],[.44,1],[.35,2.4],[.31,3.6],[.35,4.3],[.24,4.75],[.27,5.15],[.18,5.55],[.06,5.82],[0,5.95]].map(([i,s])=>new R(i,s)),a=new xe(t,30),e=a.attributes.position;for(let i=0;i<e.count;i++){const s=e.getX(i),o=e.getY(i),r=e.getZ(i),n=1+.055*Math.sin(Math.atan2(r,s)*10)*Math.sin(Math.min(1,o/5.95)*Math.PI);e.setXYZ(i,s*n,o,r*n)}return a.computeVertexNormals(),a}function jt(t){const a={uTime:{value:0},uWarmth:{value:.85}},e=new O,i=new O,s=[],o=[],r=[],n=new xe([[0,0],[.58,.25],[.48,5.2],[.32,7.6],[0,8.8]].map(([x,P])=>new R(x,P)),6).toNonIndexed();n.computeVertexNormals();const l=new I({transparent:!0,depthWrite:!1,side:Z,uniforms:a,vertexShader:Xe(8.8),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uTime,uWarmth; void main(){
      vec3 n=normalize(vN),v=normalize(vV); float fres=pow(1.0-abs(dot(n,v)),2.2), fac=max(0.0,dot(n,normalize(vec3(0.42,0.68,0.56))));
      float vein=exp(-abs(sin(vH*14.0+vW.x*0.45-uTime*0.35))*18.0)*0.42;
      vec3 body=mix(vec3(0.05,0.18,0.27),vec3(0.04,0.30,0.20),uWarmth), rim=mix(vec3(0.36,0.86,0.96),vec3(0.20,0.92,0.62),uWarmth), acc=mix(vec3(0.82,0.92,1.0),vec3(1.0,0.80,0.34),uWarmth);
      gl_FragColor=vec4(body+rim*(fres*0.85+fac*0.32)+acc*(vein+smoothstep(0.76,1.0,vH)*0.36),smoothstep(0.0,0.18,vH)*(0.46+fres*0.44)); }`});for(let x=0;x<12;x++){const P=x/12*qe+.14,S=10.5+x%3*.95,T=Math.cos(P)*S,C=Math.sin(P)*S,_=.92+x%4*.08,A=-4.5+x%3*.35,B=new q(n,l);B.position.set(T,A,C),B.scale.set(_,_*1.06,_),B.rotation.order="YXZ",B.rotation.set(.11+x%2*.05,Math.atan2(-T,-C),(x%2===0?1:-1)*.12),e.add(B),s.push({mesh:B,baseY:A,phase:x*.57})}const c=new se(.93,1,96),h=new I({transparent:!0,depthWrite:!1,blending:N,side:Z,uniforms:a,vertexShader:Ue,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float r=length(vP),a=atan(vP.y,vP.x),u=clamp((r-0.93)/0.07,0.0,1.0), bez=exp(-abs(u-0.08)*32.0)+exp(-abs(u-0.92)*32.0)+exp(-abs(u-0.5)*44.0)*0.45;
      float maj=pow(max(0.0,cos(a*12.0)),28.0)*smoothstep(0.12,0.25,u)*smoothstep(0.88,0.75,u), sub=pow(max(0.0,cos(a*60.0)),18.0)*smoothstep(0.45,0.58,u)*smoothstep(0.86,0.78,u)*0.55;
      vec3 col=mix(mix(vec3(0.76,0.88,0.98),vec3(1.0,0.79,0.36),uWarmth),mix(vec3(0.32,0.82,0.95),vec3(0.24,0.90,0.64),uWarmth),(1.0-u)*0.32);
      gl_FragColor=vec4(col*(0.72+0.28*sin(a*8.0+uTime*0.5)),clamp((bez*0.52+maj*0.85+sub)*0.85,0.0,0.92)); }`});for(const[x,P,S,T,C]of[[10.4,-1.75,0,0,.042],[11.6,.45,.18,-.12,-.03]]){const _=new q(c,h);_.scale.set(x,x,1),_.position.y=P,_.rotation.set(-Math.PI*.5+S,T,0),e.add(_),o.push({mesh:_,speed:C})}e.add(new ae(rt(160,7.8,4.8,-4.8,10),new I({transparent:!0,depthWrite:!1,blending:N,uniforms:a,vertexShader:`attribute float aSeed; uniform float uTime; varying float vSeed,vFade; void main(){
      vSeed=aSeed; vec3 p=position; p.y=mod(p.y+uTime*(0.9+aSeed*0.22)+4.8,10.0)-4.8;
      p.x+=sin(uTime*0.6+aSeed*18.0)*0.28; p.z+=cos(uTime*0.5+aSeed*15.0)*0.28; vFade=smoothstep(-4.8,-3.5,p.y)*smoothstep(5.2,3.8,p.y);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((24.0+30.0*aSeed)/max(1.0,-mv.z),2.0,14.0); }`,fragmentShader:`precision highp float; varying float vSeed,vFade; uniform float uWarmth; void main(){
      float d=length(gl_PointCoord-0.5), g=exp(-d*d*18.0);
      vec3 w=mix(vec3(1.0,0.82,0.36),vec3(0.48,0.96,0.72),step(0.82,vSeed)*0.65), c=mix(vec3(0.80,0.92,1.0),vec3(0.40,0.88,0.96),step(0.82,vSeed)*0.65);
      gl_FragColor=vec4(mix(c,w,uWarmth),g*vFade*0.88); }`}))),e.visible=!1,t.add(e);const d=nt(1.62,8.4,5,0),f=nt(1.24,7.92,4.92,.24);d.holes.push(f);const w=new Lt(d,{depth:.36,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14}).translate(0,0,-.18),g=new Ft(f,14),b=new I({transparent:!0,depthWrite:!0,uniforms:a,vertexShader:Xe(8.4),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uWarmth; void main(){
      vec3 n=normalize(vN),v=normalize(vV); float fres=pow(1.0-max(0.0,dot(n,v)),2.4), sp=pow(max(0.0,dot(n,normalize(vec3(0.35,0.72,0.6)))),14.0);
      vec3 obs=mix(vec3(0.02,0.03,0.055),vec3(0.032,0.024,0.038),uWarmth), gilt=mix(vec3(0.56,0.84,1.0),vec3(1.0,0.76,0.34),uWarmth);
      gl_FragColor=vec4(obs+gilt*(fres*0.78+sp*0.45),smoothstep(0.0,0.08,vH)*0.94); }`}),p=new I({transparent:!0,depthWrite:!1,side:Z,uniforms:a,vertexShader:Ue,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float nx=abs(vP.x)/1.24, ny=clamp((vP.y-0.24)/7.68,0.0,1.0), top=1.0-pow(max(0.0,(ny-0.609)/0.391),2.4), d=max(0.0,min(top-nx,ny));
      float rim=exp(-d*18.0), echo=exp(-abs(fract(d*7.5-uTime*0.07)-0.5)*26.0)*exp(-d*2.4)*smoothstep(0.02,0.09,d);
      vec3 dep=mix(vec3(0.03,0.06,0.12),vec3(0.06,0.04,0.09),uWarmth)*(0.45+0.55*(0.5+0.5*sin(ny*10.0-uTime*0.6+nx*4.0))), gilt=mix(vec3(0.46,0.86,1.0),vec3(1.0,0.76,0.36),uWarmth);
      gl_FragColor=vec4(dep+gilt*(rim*0.95+echo*0.62),clamp(0.48+rim*0.46+echo*0.36,0.0,0.92)); }`});for(let x=0;x<10;x++){const P=-Math.PI*.5+x/10*qe,S=Math.cos(P)*11,T=Math.sin(P)*11,C=new O,_=new q(g,p);C.position.set(S,-3.6,T),C.rotation.y=Math.atan2(-S,-T),_.position.z=-.06,C.add(new q(w,b),_),i.add(C)}const v=Nt(),u=new I({transparent:!0,depthWrite:!1,side:Z,uniforms:a,vertexShader:Xe(5.95),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uTime,uWarmth; void main(){
      float fres=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.5), hem=smoothstep(0.06,0.38,vH+sin(vW.x*1.4+vW.z*1.1+uTime*0.45)*0.05);
      vec3 core=mix(vec3(0.016,0.024,0.044),vec3(0.032,0.022,0.034),uWarmth), rim=mix(vec3(0.46,0.84,1.0),vec3(1.0,0.74,0.36),uWarmth);
      gl_FragColor=vec4(core+rim*fres*(0.82+smoothstep(0.58,0.96,vH)*0.48),hem*(0.78+fres*0.18)); }`});for(const[x,P]of[0,1,3,5,7,8].entries()){const S=-Math.PI*.5+(P+.5)/10*qe,T=Math.cos(S)*12.6,C=Math.sin(S)*12.6,_=new q(v,u);_.position.set(T,-3.65,C),_.scale.set(.88,1.04,.88),_.rotation.y=Math.atan2(-T,-C),i.add(_),r.push({mesh:_,baseY:-3.65,phase:x*.95})}const m=new q(new se(7.2,15,64),new I({transparent:!0,depthWrite:!1,side:Z,uniforms:a,vertexShader:Ue,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float r=length(vP), fade=smoothstep(7.2,9.8,r)*(1.0-smoothstep(12.2,15.0,r));
      gl_FragColor=vec4(mix(vec3(0.24,0.40,0.62),vec3(0.46,0.34,0.28),uWarmth),fade*(0.12+(0.5+0.5*sin(vP.x*0.65+uTime*0.22+cos(vP.y*0.55-uTime*0.18)))*0.18)); }`}));return m.rotation.x=-Math.PI*.5,m.position.y=-3.52,i.add(m),i.add(new ae(rt(120,8.4,3.8,-2.7,6.4),new I({transparent:!0,depthWrite:!1,blending:N,uniforms:a,vertexShader:`attribute float aSeed; uniform float uTime; varying float vF; void main(){
      vec3 p=position; p.y+=sin(uTime*(0.45+aSeed*0.3)+aSeed*20.0)*0.34; p.x+=cos(uTime*0.35+aSeed*15.0)*0.18; p.z+=sin(uTime*0.32+aSeed*13.0)*0.18;
      vF=0.68+0.22*sin(uTime*(3.2+aSeed*3.6)+aSeed*37.0)+0.10*sin(uTime*7.3+aSeed*19.0);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((30.0+26.0*aSeed)*(0.85+0.25*vF)/max(1.0,-mv.z),2.5,16.0); }`,fragmentShader:`precision highp float; varying float vF; uniform float uWarmth; void main(){
      float d=length(gl_PointCoord-0.5), c=exp(-d*d*42.0), h=exp(-d*d*10.0);
      vec3 w=mix(vec3(1.0,0.56,0.16),vec3(1.0,0.92,0.66),c), k=mix(vec3(0.76,0.72,0.58),vec3(0.95,0.94,0.86),c);
      gl_FragColor=vec4(mix(k,w,0.35+0.65*uWarmth),(h*0.62+c*0.55)*vF); }`}))),i.visible=!1,t.add(i),{jadeGroup:e,mirrorGroup:i,update:(x,P)=>{if(a.uTime.value=x,a.uWarmth.value=Math.max(0,Math.min(1,(P-.18)/.72)),e.visible){for(const S of s)S.mesh.position.y=S.baseY+Math.sin(x*.45+S.phase)*.16;for(const S of o)S.mesh.rotation.z=x*S.speed}if(i.visible)for(const S of r)S.mesh.position.y=S.baseY+Math.sin(x*.48+S.phase)*.08},dispose:()=>{const x=new Set,P=new Set;for(const S of[e,i])S.traverse(T=>{(T instanceof q||T instanceof $e||T instanceof ae)&&(x.add(T.geometry),(Array.isArray(T.material)?T.material:[T.material]).forEach(C=>P.add(C)))}),S.clear(),t.remove(S);x.forEach(S=>S.dispose()),P.forEach(S=>S.dispose()),s.length=o.length=r.length=0}}}const da=[{id:"space",label:"🌌 Deep Space"},{id:"dome",label:"🏛️ Zeiss Brass Dome"},{id:"dream_sea",label:"🌊 Mirror Dream Sea"},{id:"holo_grid",label:"📐 Celestial RA/Dec Grid"},{id:"spacetime_well",label:"🕸️ Curved Spacetime Web"},{id:"sakura_sanctuary",label:"🌸 Dream Sakura Mist"},{id:"dune_sand_basin",label:"🏜️ Dune Amber Basin"},{id:"dimensional_foil_grid",label:"💠 Dimensional Foil Plane"},{id:"robed_vigil_sanctum",label:"🕯️ Robed Vigil Sanctum"},{id:"arrival_mist_monoliths",label:"🪨 Arrival Alpine Monoliths"},{id:"chrono_jade_sanctum",label:"⏳ Chronos Jade Sanctum"},{id:"mirror_hall_infinity",label:"🪞 Infinite Mirror-Hall"}],ue="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";class Ht{root=new O;domeGroup=new O;seaMesh;gridGroup=new O;wellMesh;sakuraGroup=new O;duneGroup=new O;foilGroup=new O;vigilGroup=new O;monolithGroup=new O;extra;vigilRobes=[];monolithSlabs=[];inkRings=[];seaUniforms={uTime:{value:0},uWarmth:{value:.85}};domeMat;gridMat;sakuraMat;mode="space";frozenTime=0;constructor(){this.domeMat=new _e({color:14264428,transparent:!0,opacity:.24,blending:N,depthWrite:!1});const a=[],e=11.5;for(let u=0;u<12;u++){const m=u/12*Math.PI*2;for(let y=0;y<24;y++){const M=-.25+y/24*(Math.PI*.5+.25),x=-.25+(y+1)/24*(Math.PI*.5+.25);a.push(Math.cos(M)*Math.cos(m)*e,Math.sin(M)*e-1.5,Math.cos(M)*Math.sin(m)*e,Math.cos(x)*Math.cos(m)*e,Math.sin(x)*e-1.5,Math.cos(x)*Math.sin(m)*e)}}this.domeGroup.add(new Ce(new me().setAttribute("position",new Re(a,3)),this.domeMat));const i=new q(new se(e*.98,e*1,96),new et({color:16039288,transparent:!0,opacity:.22,side:Z,blending:N,depthWrite:!1}));i.rotation.x=Math.PI*.5,i.position.y=-3.4,this.domeGroup.add(i),this.domeGroup.visible=!1,this.root.add(this.domeGroup),this.seaMesh=new q(new F(34,34,1,1),new I({transparent:!0,depthWrite:!1,blending:N,uniforms:this.seaUniforms,vertexShader:ue,fragmentShader:`
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 18.0; float r = length(p);
            float w1 = sin(p.x * 1.8 + uTime * 0.7 + sin(p.y * 1.4 - uTime * 0.5));
            float w2 = cos(p.y * 2.2 - uTime * 0.6 + cos(p.x * 1.6 + uTime * 0.4));
            float caustic = pow(max(0.0, 0.5 + 0.5 * (w1 * w2)), 5.0);
            float rings = exp(-abs(fract(r * 0.35 - uTime * 0.08) - 0.5) * 26.0) * 0.35;
            float fade = (1.0 - smoothstep(2.2, 8.8, r));
            vec3 warmCol = mix(vec3(0.45, 0.24, 0.72), vec3(1.0, 0.66, 0.28), smoothstep(0.15, 0.85, caustic));
            vec3 coldCol = mix(vec3(0.14, 0.34, 0.72), vec3(0.48, 0.90, 1.0), smoothstep(0.15, 0.85, caustic));
            gl_FragColor = vec4(mix(coldCol, warmCol, uWarmth), fade * (0.08 + caustic * 0.48 + rings));
          }
        `})),this.seaMesh.rotation.x=-Math.PI*.5,this.seaMesh.position.y=-3.15,this.seaMesh.visible=!1,this.root.add(this.seaMesh),this.gridMat=new _e({color:7261183,transparent:!0,opacity:.2,blending:N,depthWrite:!1}),this.gridGroup.add(new Ce(new Bt(new te(10.2,24,14)),this.gridMat)),this.gridGroup.visible=!1,this.root.add(this.gridGroup);const s=new F(26,26,44,44),o=s.attributes.position;for(let u=0;u<o.count;u++){const m=o.getX(u),y=o.getY(u),M=Math.hypot(m,y);o.setZ(u,-4.4/(1+M*M*.14))}s.computeVertexNormals(),this.wellMesh=new q(s,new I({transparent:!0,depthWrite:!1,blending:N,side:Z,uniforms:this.seaUniforms,vertexShader:"varying vec2 vPos; varying float vDepth; void main(){ vPos = position.xy; vDepth = -position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec2 vPos; varying float vDepth; uniform float uTime; uniform float uWarmth;
        void main() {
          float r = length(vPos);
          float gx = exp(-abs(fract(vPos.x * 0.85) - 0.5) * 34.0);
          float gy = exp(-abs(fract(vPos.y * 0.85) - 0.5) * 34.0);
          float pulse = exp(-abs(fract(r * 0.24 - uTime * 0.18) - 0.5) * 26.0);
          float fade = 1.0 - smoothstep(4.5, 12.5, r);
          vec3 lineCol = mix(vec3(0.32, 0.78, 1.0), vec3(1.0, 0.72, 0.36), smoothstep(0.4, 3.4, vDepth) * uWarmth);
          gl_FragColor = vec4(lineCol, clamp(fade * ((gx + gy) * 0.28 + pulse * 0.42), 0.0, 0.85));
        }
      `})),this.wellMesh.rotation.x=-Math.PI*.5,this.wellMesh.position.y=-2.35,this.wellMesh.visible=!1,this.root.add(this.wellMesh);const r=360,n=new Float32Array(r*3),l=new Float32Array(r);for(let u=0;u<r;u++){const m=u*2.39996%(Math.PI*2),y=2.6+u*37%100/100*8.4;n[u*3]=Math.cos(m)*y,n[u*3+1]=(u*53%100/100-.5)*9,n[u*3+2]=Math.sin(m)*y-1.2,l[u]=u*.61803%1}const c=new me;c.setAttribute("position",new ve(n,3)),c.setAttribute("aSeed",new ve(l,1)),this.sakuraMat=new I({transparent:!0,depthWrite:!1,blending:N,uniforms:this.seaUniforms,vertexShader:`
        attribute float aSeed; uniform float uTime; varying float vSeed;
        void main() {
          vSeed = aSeed; vec3 p = position;
          p.y = mod(p.y - uTime * (0.28 + aSeed * 0.25) + 4.5, 9.0) - 4.5;
          p.x += sin(uTime * 0.6 + aSeed * 18.0) * 0.45; p.z += cos(uTime * 0.5 + aSeed * 14.0) * 0.35;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp((28.0 + 36.0 * aSeed) / max(1.0, -mv.z), 2.5, 18.0);
        }
      `,fragmentShader:`
        precision highp float; varying float vSeed; uniform float uWarmth;
        void main() {
          vec2 q = gl_PointCoord - 0.5; float petal = smoothstep(0.48, 0.14, length(vec2(q.x * 1.45, q.y)));
          vec3 warmCol = mix(vec3(1.0, 0.68, 0.78), vec3(1.0, 0.84, 0.52), vSeed);
          vec3 coldCol = mix(vec3(0.68, 0.88, 1.0), vec3(0.84, 0.96, 1.0), vSeed);
          gl_FragColor = vec4(mix(coldCol, warmCol, uWarmth), petal * 0.72);
        }
      `}),this.sakuraGroup.add(new ae(c,this.sakuraMat));const h=new q(new F(30,30),new I({transparent:!0,depthWrite:!1,blending:N,uniforms:this.seaUniforms,vertexShader:ue,fragmentShader:`precision highp float; varying vec2 vUv; uniform float uWarmth;
          void main(){ float r = length(vUv - 0.5); vec3 col = mix(vec3(0.14, 0.32, 0.64), vec3(0.48, 0.24, 0.56), uWarmth);
          gl_FragColor = vec4(col, (1.0 - smoothstep(0.12, 0.5, r)) * 0.22); }`}));h.position.z=-9.5,this.sakuraGroup.add(h),this.sakuraGroup.visible=!1,this.root.add(this.sakuraGroup);const d=new F(34,34,36,36),f=d.attributes.position;for(let u=0;u<f.count;u++){const m=f.getX(u),y=f.getY(u);f.setZ(u,.55*Math.sin(m*.42+y*.28)+.24*Math.cos(y*.72))}d.computeVertexNormals();const w=new q(d,new I({transparent:!0,depthWrite:!1,blending:N,uniforms:this.seaUniforms,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec2 vP; uniform float uTime; uniform float uWarmth;
        void main() {
          float r = length(vP);
          float rip = 0.5 + 0.5 * sin(vP.x * 2.8 + vP.y * 1.4 - uTime * 0.45 + sin(vP.y * 0.7) * 1.6);
          float crest = pow(rip, 4.5); float fade = 1.0 - smoothstep(3.0, 15.5, r);
          gl_FragColor = vec4(mix(vec3(0.32, 0.62, 0.96), vec3(1.0, 0.60, 0.22), uWarmth), fade * (0.06 + crest * 0.42));
        }
      `}));w.rotation.x=-Math.PI*.5,w.position.y=-3.1,this.duneGroup.add(w);const g=new me,b=new Float32Array(280*3);for(let u=0;u<280;u++){const m=u*2.39996%(Math.PI*2),y=2.5+u*41%100/100*9.5;b[u*3]=Math.cos(m)*y,b[u*3+1]=(u*29%100/100-.45)*6.5,b[u*3+2]=Math.sin(m)*y-1}g.setAttribute("position",new ve(b,3)),this.duneGroup.add(new ae(g,new mt({color:16038254,size:.14,transparent:!0,opacity:.72,blending:N,depthWrite:!1}))),this.duneGroup.visible=!1,this.root.add(this.duneGroup);const p=new q(new F(30,30),new I({transparent:!0,depthWrite:!1,blending:N,side:Z,uniforms:this.seaUniforms,vertexShader:ue,fragmentShader:`
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0; float r = length(p);
          float rings = exp(-abs(fract(r * 7.0 - uTime * 0.08) - 0.5) * 34.0);
          float diag = exp(-abs(fract((p.x + p.y) * 9.0) - 0.5) * 38.0) * 0.4;
          vec3 irid = 0.55 + 0.45 * cos(6.283 * (r * 1.4 - uTime * 0.06 + vec3(0.0, 0.33, 0.67)));
          vec3 col = mix(vec3(0.32, 0.82, 1.0), irid, 0.55 + 0.35 * uWarmth);
          float fade = (1.0 - smoothstep(0.28, 0.96, r)) * smoothstep(0.08, 0.22, r);
          gl_FragColor = vec4(col, fade * (rings * 0.46 + diag));
        }
      `}));p.position.z=-7.8,this.foilGroup.add(p);const v=new q(new se(4.6,4.66,96),new et({color:7659775,transparent:!0,opacity:.34,side:Z,blending:N,depthWrite:!1}));v.position.z=-6.5,this.foilGroup.add(v),this.foilGroup.visible=!1,this.root.add(this.foilGroup),this.buildRobedVigilSanctum(),this.buildArrivalMistMonoliths(),this.extra=jt(this.root)}buildRobedVigilSanctum(){const a=[new R(.64,0),new R(.54,.55),new R(.41,1.35),new R(.34,2.35),new R(.43,3.15),new R(.39,3.52),new R(.23,3.74),new R(.32,4.08),new R(.26,4.38),new R(.11,4.6),new R(0,4.7)],e=new xe(a,22),i=new I({transparent:!0,depthWrite:!1,side:Z,uniforms:this.seaUniforms,vertexShader:`
        varying vec3 vNorm; varying vec3 vView; varying float vH; varying vec3 vW;
        void main() {
          vH = clamp(position.y / 4.70, 0.0, 1.0);
          vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz;
          vec4 mv = viewMatrix * wp; vView = normalize(-mv.xyz);
          vNorm = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        precision highp float; varying vec3 vNorm; varying vec3 vView; varying float vH; varying vec3 vW;
        uniform float uTime; uniform float uWarmth;
        void main() {
          float ndv = abs(dot(normalize(vNorm), normalize(vView)));
          float fres = pow(1.0 - ndv, 2.55);
          float cowl = smoothstep(0.55, 0.96, vH);
          float mist = sin(vW.x * 1.9 + vW.z * 1.3 + uTime * 0.55) * 0.06;
          float hemFade = smoothstep(0.02, 0.36, vH + mist);
          float pulse = 0.86 + 0.14 * sin(uTime * 0.85 + vW.x * 0.5);
          vec3 core = mix(vec3(0.02, 0.03, 0.055), vec3(0.04, 0.025, 0.035), uWarmth);
          vec3 rim = mix(vec3(0.44, 0.84, 1.0), vec3(1.0, 0.75, 0.38), uWarmth);
          vec3 col = core + rim * (fres * (0.95 + cowl * 0.55) * pulse);
          gl_FragColor = vec4(col, hemFade * (0.86 + fres * 0.14));
        }
      `}),s=9.4;for(let n=0;n<10;n++){const l=n/9,c=-Math.PI*(.92-l*.84),h=Math.cos(c)*s,d=Math.sin(c)*s,f=.93+.15*Math.sin(l*Math.PI),w=new q(e,i),g=-3.25;w.position.set(h,g,d),w.scale.set(f*.92,f,f*.92),w.rotation.y=Math.atan2(-h,-d),this.vigilGroup.add(w),this.vigilRobes.push({mesh:w,baseY:g,phase:n*.63})}const o=new q(new pe(13.8,64),new I({transparent:!0,depthWrite:!1,uniforms:this.seaUniforms,vertexShader:ue,fragmentShader:`
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 2.0; float r = length(p);
            float ripple = exp(-abs(fract(r * 5.2 - uTime * 0.06) - 0.5) * 22.0);
            float spec = smoothstep(0.68, 0.18, abs(p.x)) * smoothstep(0.95, 0.05, r) * (0.45 + 0.55 * sin(p.y * 16.0 - uTime * 0.8));
            vec3 base = vec3(0.015, 0.02, 0.036);
            vec3 glow = mix(vec3(0.36, 0.78, 1.0), vec3(1.0, 0.72, 0.36), uWarmth);
            float edge = 1.0 - smoothstep(0.66, 0.99, r);
            gl_FragColor = vec4(base + glow * (ripple * 0.24 + max(0.0, spec) * 0.18), edge * 0.9);
          }
        `}));o.rotation.x=-Math.PI*.5,o.position.y=-3.32,this.vigilGroup.add(o);const r=new q(new F(19,19),new I({transparent:!0,depthWrite:!1,blending:N,uniforms:this.seaUniforms,vertexShader:ue,fragmentShader:`
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 2.0;
            float r1 = length(p), r2 = length(p - vec2(0.065, 0.055));
            float outerRing = exp(-abs(r1 - 0.54) * 28.0);
            float crescent = smoothstep(0.57, 0.48, r1) * smoothstep(0.45, 0.54, r2);
            float corona = exp(-abs(r1 - 0.54) * 7.5) * (0.28 + 0.08 * sin(atan(p.y, p.x) * 4.0 + uTime * 0.45));
            vec3 col = mix(vec3(0.44, 0.84, 1.0), vec3(1.0, 0.74, 0.38), uWarmth);
            gl_FragColor = vec4(col, clamp(outerRing * 0.52 + crescent * 0.72 + corona, 0.0, 0.85));
          }
        `}));r.position.set(0,.65,-10.8),this.vigilGroup.add(r),this.vigilGroup.visible=!1,this.root.add(this.vigilGroup)}buildArrivalMistMonoliths(){const a=[new R(0,0),new R(.54,.14),new R(.76,.65),new R(.84,2.2),new R(.8,4.6),new R(.7,6.4),new R(.46,7.25),new R(.18,7.55),new R(0,7.64)],e=new xe(a,20),i=new I({transparent:!0,depthWrite:!0,uniforms:this.seaUniforms,vertexShader:`
        varying vec3 vN; varying vec3 vV; varying float vH;
        void main() {
          vH = clamp(position.y / 7.64, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vV = normalize(-mv.xyz); vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        precision highp float; varying vec3 vN; varying vec3 vV; varying float vH; uniform float uWarmth;
        void main() {
          vec3 n = normalize(vN), v = normalize(vV);
          float rim = pow(1.0 - max(0.0, dot(n, v)), 3.1);
          float diff = max(0.0, dot(n, normalize(vec3(0.45, 0.72, 0.52)))) * 0.16;
          vec3 obsidian = vec3(0.035, 0.042, 0.056) + diff * vec3(0.16, 0.19, 0.24);
          vec3 mistTint = mix(vec3(0.56, 0.74, 0.90), vec3(0.84, 0.76, 0.66), uWarmth);
          float baseFog = smoothstep(0.0, 0.28, vH);
          vec3 col = mix(mistTint * 0.34, obsidian + mistTint * rim * 0.38, baseFog);
          gl_FragColor = vec4(col, 0.95);
        }
      `});[[-8.6,-2.5,-5.2,1.02,.42],[-5.8,-2.2,-8.4,1.18,.24],[-2.5,-1.9,-10.2,1.28,.08],[.3,-2.1,-11,1.34,-.04],[3.4,-1.8,-9.8,1.2,-.18],[6.4,-2.3,-7.8,1.1,-.32],[8.9,-2.6,-4.8,.96,-.46]].forEach(([l,c,h,d,f],w)=>{const g=new q(e,i);g.position.set(l,c,h),g.scale.set(1.38*d,d,.36*d),g.rotation.y=f,this.monolithGroup.add(g),this.monolithSlabs.push({mesh:g,baseY:c,phase:w*.92})});const o=new I({transparent:!0,depthWrite:!1,side:Z,uniforms:this.seaUniforms,vertexShader:ue,fragmentShader:`
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 6.0; float r = length(vUv - 0.5);
          float c1 = 0.5 + 0.5 * sin(p.x * 1.4 + uTime * 0.16 + sin(p.y * 1.1 - uTime * 0.11));
          float c2 = 0.5 + 0.5 * cos(p.y * 1.8 - uTime * 0.13 + cos(p.x * 1.2 + uTime * 0.09));
          float wisp = smoothstep(0.24, 0.84, c1 * c2);
          float edge = 1.0 - smoothstep(0.16, 0.5, r);
          vec3 col = mix(vec3(0.46, 0.62, 0.80), vec3(0.76, 0.72, 0.66), uWarmth);
          gl_FragColor = vec4(col, wisp * edge * 0.32);
        }
      `});[-3.35,-2.55,-1.75].forEach((l,c)=>{const h=new q(new F(36,36),o);h.rotation.x=-Math.PI*.5,h.position.set((c-1)*1.2,l,-3.5-c*1.4),this.monolithGroup.add(h)});const r=new I({transparent:!0,depthWrite:!1,blending:N,side:Z,uniforms:this.seaUniforms,vertexShader:ue,fragmentShader:`
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0; float r = length(p), a = atan(p.y, p.x);
          float stroke = 0.032 + 0.024 * sin(a * 3.0 + 0.5) + 0.015 * cos(a * 7.0 - 1.1) + 0.01 * sin(a * 11.0 + uTime * 0.2);
          float wisp = 0.026 * sin(a * 5.0 - uTime * 0.14) * cos(a * 9.0 + 0.7);
          float d = abs(r - (0.64 + wisp));
          float ink = exp(-d / max(0.012, stroke)) * smoothstep(0.95, 0.72, r);
          float tendril = exp(-abs(r - (0.71 + 0.04 * sin(a * 6.0))) * 26.0) * (0.45 + 0.55 * sin(a * 4.0));
          vec3 col = mix(vec3(0.58, 0.76, 0.92), vec3(0.88, 0.80, 0.68), uWarmth);
          gl_FragColor = vec4(col, clamp(ink * 0.44 + max(0.0, tendril) * 0.22, 0.0, 0.65));
        }
      `});[[11.4,-5.6,.055,.14,-.1],[13.4,-6.9,-.042,-.11,.16],[15.4,-8.2,.032,.08,.12]].forEach(([l,c,h,d,f])=>{const w=new q(new F(l,l),r);w.position.set(0,.35,c),w.rotation.set(d,f,0),this.monolithGroup.add(w),this.inkRings.push({mesh:w,speed:h,baseTiltX:d,baseTiltY:f})}),this.monolithGroup.visible=!1,this.root.add(this.monolithGroup)}setMode(a){this.mode=a,this.domeGroup.visible=a==="dome",this.seaMesh.visible=a==="dream_sea",this.gridGroup.visible=a==="holo_grid",this.wellMesh.visible=a==="spacetime_well",this.sakuraGroup.visible=a==="sakura_sanctuary",this.duneGroup.visible=a==="dune_sand_basin",this.foilGroup.visible=a==="dimensional_foil_grid",this.vigilGroup.visible=a==="robed_vigil_sanctum",this.monolithGroup.visible=a==="arrival_mist_monoliths",this.extra.jadeGroup.visible=a==="chrono_jade_sanctum",this.extra.mirrorGroup.visible=a==="mirror_hall_infinity"}getMode(){return this.mode}update(a,e,i=!1){const s=i?this.frozenTime:this.frozenTime=a,o=Math.max(0,Math.min(1,(e-.18)/.72));if(this.seaUniforms.uTime.value=s,this.seaUniforms.uWarmth.value=o,this.domeMat.color.setHex(o>.38?14264428:7522549),this.gridMat.color.setHex(o>.38?7261183:9758975),this.domeGroup.visible&&(this.domeGroup.rotation.y=s*.025),this.wellMesh.visible&&(this.wellMesh.rotation.z=s*.04),this.sakuraGroup.visible&&(this.sakuraGroup.rotation.y=s*.03),this.duneGroup.visible&&(this.duneGroup.rotation.y=s*.018),this.foilGroup.visible&&(this.foilGroup.rotation.z=s*.032),this.gridGroup.visible&&(this.gridGroup.rotation.y=s*.03,this.gridGroup.rotation.x=Math.sin(s*.1)*.08),this.vigilGroup.visible)for(const r of this.vigilRobes)r.mesh.position.y=r.baseY+Math.sin(s*.55+r.phase)*.08,r.mesh.rotation.z=Math.sin(s*.35+r.phase)*.014;if(this.monolithGroup.visible){for(const r of this.monolithSlabs)r.mesh.position.y=r.baseY+Math.sin(s*.42+r.phase)*.24;for(const r of this.inkRings)r.mesh.rotation.z=s*r.speed,r.mesh.rotation.x=r.baseTiltX+Math.sin(s*.22+r.speed*10)*.04,r.mesh.rotation.y=r.baseTiltY+Math.cos(s*.18+r.speed*10)*.04}this.extra.update(s,e)}dispose(){this.extra.dispose(),this.root.traverse(a=>{(a instanceof q||a instanceof $e||a instanceof ae)&&(a.geometry.dispose(),Array.isArray(a.material)?a.material.forEach(e=>e.dispose()):a.material.dispose())}),this.vigilRobes.length=0,this.monolithSlabs.length=0,this.inkRings.length=0,this.root.clear()}}const W=Math.PI*2;function Zt(t,a){const{c:e,cx:i,cy:s,R:o,t:r,u:n,v:l,lock:c,warm:h,accent:d,accentSoft:f,second:w,pointerX:g,pointerY:b}=a;switch(t){case"constellation_recall":{const p=(n-.5)*Math.PI*1.1,v=(l-.5)*o*.34;e.strokeStyle=f;for(let m=1;m<=4;m++)e.beginPath(),e.arc(i,s,m/4*o*1.06,0,W),e.stroke();e.save(),e.translate(i,s),e.rotate(p),e.strokeStyle=d,e.lineWidth=1.6,e.beginPath(),e.arc(0,-o*.18+v*.35,o*.72,0,W),e.stroke();for(let m=0;m<48;m++){const y=m/48*W,M=m%4===0?o*.96:o*1.01;e.strokeStyle=m%4===0?d:f,e.lineWidth=m%4===0?1.3:.7,e.beginPath(),e.moveTo(Math.cos(y)*M,Math.sin(y)*M),e.lineTo(Math.cos(y)*o*1.06,Math.sin(y)*o*1.06),e.stroke()}const u=[[-.58,-.34,"α"],[-.18,-.46,"β"],[.22,-.22,"γ"],[.54,-.4,"δ"],[.42,.24,"ε"],[-.08,.38,"ζ"],[-.48,.16,"η"]];return e.strokeStyle=c>.7?"#8be9c0":w,e.lineWidth=1.3+c*1.2,e.beginPath(),u.forEach(([m,y],M)=>{const x=m*o,P=y*o+v*.25;M===0?e.moveTo(x,P):e.lineTo(x,P)}),e.closePath(),e.stroke(),e.setLineDash([4,4]),e.strokeStyle=f,e.beginPath(),e.moveTo(u[0][0]*o,u[0][1]*o+v*.25),e.lineTo(u[4][0]*o,u[4][1]*o+v*.25),e.moveTo(u[1][0]*o,u[1][1]*o+v*.25),e.lineTo(u[5][0]*o,u[5][1]*o+v*.25),e.stroke(),e.setLineDash([]),u.forEach(([m,y,M],x)=>{const P=m*o,S=y*o+v*.25;e.fillStyle=x%2===0?"#fff6e0":d,e.beginPath(),e.arc(P,S,3.6+c*1.8,0,W),e.fill(),e.font="500 10px ui-monospace, monospace",e.fillStyle=w,e.fillText(M,P+8,S-6)}),e.restore(),!0}case"blink_spotter":{const p=o*2.5,v=o*1.48;e.strokeStyle=f,e.strokeRect(i-p*.5,s-v*.5,p,v);const u=(l-.5)*.95,m=.72+n*.55,y=x=>[i-o*.95+x*o*1.9,s+o*.36-x*o*.48-Math.pow(x-.42,2)*o*(.55+u*.55)];e.setLineDash([5,4]),e.strokeStyle=w,e.lineWidth=1.4,e.beginPath();for(let x=0;x<=60;x++){const[P,S]=y(x/60);x===0?e.moveTo(P,S):e.lineTo(P,S)}return e.stroke(),e.setLineDash([]),["t−3","t−2","t−1","t0","t+1"].forEach((x,P)=>{const S=.1+P*.2*m,[T,C]=y(Math.min(1,S)),_=P===4,A=_?.55+.45*Math.sin(r*4.5):.35+P*.18;e.strokeStyle=_?"#8be9c0":d,e.lineWidth=_?2.2:1.3,e.globalAlpha=A,e.beginPath(),e.arc(T,C,_?15:8+P*1.2,0,W),e.stroke(),_||(e.fillStyle="#fff5e0",e.beginPath(),e.arc(T,C,3.2,0,W),e.fill()),e.globalAlpha=.9,e.font="500 10px ui-monospace, monospace",e.fillStyle=_?"#8be9c0":d,e.fillText(x,T-9,C-16)}),e.globalAlpha=1,!0}case"radio_triangulation":{e.strokeStyle=f;for(let m=1;m<=4;m++)e.beginPath(),e.arc(i,s,m/4*o*1.05,0,W),e.stroke();for(let m=0;m<72;m++){const y=m/72*W,M=m%6===0?11:4.5;e.strokeStyle=m%6===0?d:f,e.beginPath(),e.moveTo(i+Math.cos(y)*o*1.05,s+Math.sin(y)*o*1.05),e.lineTo(i+Math.cos(y)*(o*1.05+M),s+Math.sin(y)*(o*1.05+M)),e.stroke()}const p=i+Math.cos(.7)*o*.28,v=s+Math.sin(.7)*o*.24;return[.2,1.8,3.5,5].forEach((m,y)=>{const M=i+Math.cos(m)*o*1.05,x=s+Math.sin(m)*o*1.05,P=(1-c)*.42*(y%2===0?1:-1)+(n-.66)*.5,S=Math.atan2(v-x,p-M)+P;e.strokeStyle=c>.72?"#8be9c0":d,e.lineWidth=1.9,e.beginPath(),e.moveTo(M,x),e.lineTo(M+Math.cos(S)*o*1.7,x+Math.sin(S)*o*1.7),e.stroke(),e.setLineDash([5,5]),e.strokeStyle=`rgba(255, 118, 128, ${(.12+(1-l)*.48).toFixed(2)})`,e.lineWidth=1.1,e.beginPath(),e.moveTo(M,x),e.lineTo(M+Math.cos(S+.34)*o*1.5,x+Math.sin(S+.34)*o*1.5),e.stroke(),e.setLineDash([]),e.fillStyle="#fff5e0",e.beginPath(),e.arc(M,x,4.5,0,W),e.fill()}),e.strokeStyle="#8be9c0",e.lineWidth=2,e.beginPath(),e.arc(p,v,8+Math.sin(r*4)*2.5,0,W),e.stroke(),!0}case"coronagraph_mask":{const p=Math.max(.28,1.05-c*.62),v=e.createRadialGradient(i,s,o*.14,i,s,o*1.15);v.addColorStop(0,h>.38?`rgba(255, 224, 156, ${(p*.68).toFixed(3)})`:`rgba(154, 228, 255, ${(p*.68).toFixed(3)})`),v.addColorStop(.42,h>.38?`rgba(230, 138, 62, ${(p*.28).toFixed(3)})`:`rgba(68, 148, 226, ${(p*.28).toFixed(3)})`),v.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=v,e.beginPath(),e.arc(i,s,o*1.15,0,W),e.fill();for(let M=1;M<=7;M++)e.strokeStyle=h>.38?`rgba(255, 212, 146, ${(p*(.62-M*.06)).toFixed(3)})`:`rgba(156, 224, 255, ${(p*(.62-M*.06)).toFixed(3)})`,e.lineWidth=M===1?3:1.3,e.beginPath(),e.arc(i,s,M*o*.16,0,W),e.stroke();e.strokeStyle=`rgba(255, 240, 210, ${(p*.55).toFixed(3)})`,e.lineWidth=1.2;for(let M=0;M<4;M++){const x=M*(Math.PI/2)+Math.PI/4;e.beginPath(),e.moveTo(i-Math.cos(x)*o*1.15,s-Math.sin(x)*o*1.15),e.lineTo(i+Math.cos(x)*o*1.15,s+Math.sin(x)*o*1.15),e.stroke()}const u=i+(n-.66)*o*.75+g*18,m=s+(l-.52)*o*.55+b*14;return e.fillStyle="#03050a",e.strokeStyle=d,e.lineWidth=2,e.beginPath(),e.arc(u,m,o*.24,0,W),e.fill(),e.stroke(),[{a:r*.25+.6,d:o*.54,name:"FOM-b"},{a:r*.16+2.8,d:o*.76,name:"FOM-c"},{a:r*.11+4.7,d:o*.94,name:"BELT-1"}].forEach(M=>{const x=i+Math.cos(M.a)*M.d,P=s+Math.sin(M.a)*M.d;e.globalAlpha=.1+c*.9,e.fillStyle="#8be9c0",e.beginPath(),e.arc(x,P,3.6+c*1.5,0,W),e.fill(),e.strokeStyle="#8be9c0",e.lineWidth=1,e.beginPath(),e.arc(x,P,10,0,W),e.stroke(),e.font="500 9.5px ui-monospace, monospace",e.fillText(M.name,x+13,P+3)}),e.globalAlpha=1,!0}case"exposure_stacker":{const p=o*1.68,v=o*1.28,u=i+o*.26-p*.5,m=s-v*.5,y=e.createRadialGradient(u+p*.5,m+v*.5,16,u+p*.5,m+v*.5,p*.65);y.addColorStop(0,h>.38?"rgba(180, 96, 36, 0.26)":"rgba(64, 148, 212, 0.22)"),y.addColorStop(1,"rgba(10, 6, 4, 0.85)"),e.fillStyle=y,e.strokeStyle=d,e.lineWidth=1.6,e.fillRect(u,m,p,v),e.strokeRect(u,m,p,v);const M=u+p*.5,x=m+v*.5;for(let S=0;S<2;S++){e.strokeStyle=S===0?d:w,e.globalAlpha=.2+n*.72,e.lineWidth=2.2,e.beginPath();for(let T=0;T<=50;T++){const C=T/50,_=S*Math.PI+C*3.8+r*.08,A=C*o*.48,B=M+Math.cos(_)*A,E=x+Math.sin(_)*A*.68;T===0?e.moveTo(B,E):e.lineTo(B,E)}e.stroke()}e.globalAlpha=.26,e.strokeStyle="#ffd29a",e.lineWidth=1;for(let S=0;S<4;S++){const T=m+24+S*(v/4)+Math.sin(r*1.4+S)*5;e.beginPath(),e.moveTo(u+8,T),e.quadraticCurveTo(M,T+Math.cos(r+S)*8,u+p-8,T),e.stroke()}e.globalAlpha=1;const P=u-o*.72;for(let S=0;S<4;S++){const T=m+S*(v*.255),C=v*.21,_=S===2,A=_&&l>.46;e.strokeStyle=A?"#ff707c":_?"#ffae64":f,e.lineWidth=A?1.8:1,e.strokeRect(P,T,o*.56,C),_&&(e.strokeStyle=A?"rgba(255, 96, 108, 0.35)":"#ff606c",e.lineWidth=2,e.beginPath(),e.moveTo(P+8,T+C-5),e.lineTo(P+o*.56-8,T+5),e.stroke()),e.font="500 9.5px ui-monospace, monospace",e.fillStyle=A?"#ff8b94":d,e.fillText(A?`SUB-0${S+1} REJECT`:`SUB-0${S+1} STACK`,P+6,T+14)}return!0}case"cepheid_ladder":{const p=.2+n*.36,v=(1-l)*.35,u=r*.06%p/p,m=u<.22?u/.22:Math.exp(-(u-.22)*3.2),y=i-o*1.02,M=o*(.24+m*.14),x=e.createRadialGradient(y,s,4,y,s,M*1.9);x.addColorStop(0,"#fff9e6"),x.addColorStop(.45,d),x.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=x,e.beginPath(),e.arc(y,s,M*1.9,0,W),e.fill(),e.strokeStyle=f,e.beginPath(),e.arc(y,s,o*.44,0,W),e.stroke();const P=o*1.78,S=o*1.18,T=i-o*.38,C=s-S*.5;e.strokeStyle=f,e.strokeRect(T,C,P,S),e.strokeStyle=d,e.lineWidth=2.2,e.beginPath();for(let _=0;_<=150;_++){const A=_/150,B=(A+r*.06)%p/p,E=B<.22?B/.22:Math.exp(-(B-.22)*3.2),U=T+A*P,H=C+S*.68-E*S*.44;_===0?e.moveTo(U,H):e.lineTo(U,H)}e.stroke(),e.setLineDash([4,4]),e.strokeStyle=w,e.lineWidth=1.4,e.beginPath();for(let _=0;_<=150;_++){const A=_/150,B=(A+r*.06)%p/p,E=B<.22?B/.22:Math.exp(-(B-.22)*3.2),U=T+A*P,H=C+S*(.76+v*.14)-E*S*(.36-v*.15);_===0?e.moveTo(U,H):e.lineTo(U,H)}return e.stroke(),e.setLineDash([]),e.font="500 10px ui-monospace, monospace",e.fillStyle=d,e.fillText(`LEAVITT LAW · P = ${(3.4+n*28).toFixed(1)}d · D = ${(7.2+c*.4).toFixed(2)} Mpc`,T+12,C+18),!0}case"supernova_echoes":{const p=Math.max(.06,1.05-n*.96),v=(l-.5)*o*.45;for(let y=0;y<3;y++){const M=o*(.28+y*.26)*p,x=i+(y-1)*v*.35,P=s+(y-1)*14;e.strokeStyle=y===1?d:w,e.lineWidth=y===1?2.4:1.4,e.globalAlpha=.45+c*.5,e.beginPath(),e.ellipse(x,P,M,M*.86,.2*y,0,W),e.stroke(),e.setLineDash([3,5]),e.beginPath(),e.moveTo(i-o*1.1,P+M*.6),e.quadraticCurveTo(x,P-M*1.1,i+o*1.1,P+M*.6),e.stroke(),e.setLineDash([])}const u=Math.max(0,1-p);e.globalAlpha=1;const m=e.createRadialGradient(i,s,2,i,s,24+u*58);return m.addColorStop(0,"#ffffff"),m.addColorStop(.35,d),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.beginPath(),e.arc(i,s,24+u*58,0,W),e.fill(),!0}case"horizon_seam_stitcher":{const p=(n-.66)*o*.9,v=(l-.52)*o*.52,u=(l-.52)*.35,m=[[-.55,-.32,9],[-.14,.22,13],[.28,-.26,11],[.58,.28,8],[.05,-.04,15]];e.setLineDash([6,4]),e.strokeStyle=c>.78?"#ffffff":f,e.lineWidth=c>.78?2:1.1,e.beginPath(),e.moveTo(i,s-o*.95),e.lineTo(i,s+o*.95),e.stroke(),e.setLineDash([]);const y=(M,x,P,S)=>{e.save(),e.translate(i+M,s+x),e.rotate(P),e.strokeStyle=S,e.lineWidth=1.4,e.strokeRect(-o*.92,-o*.62,o*1.84,o*1.24),m.forEach(([T,C,_])=>{e.beginPath(),e.ellipse(T*o,C*o,_*1.35,_*.72,.4,0,W),e.stroke(),e.fillStyle=S,e.beginPath(),e.arc(T*o,C*o,2.5,0,W),e.fill()}),e.restore()};return e.globalCompositeOperation="lighter",y(-p*.5,-v*.5,-u*.5,"#5ad6ff"),y(p*.5,v*.5,u*.5,"#ffb45a"),e.globalCompositeOperation="source-over",!0}case"parallax_depth":{const p=n*W+r*.7,v=l;e.strokeStyle=f,e.beginPath(),e.moveTo(i-o*1.15,s),e.lineTo(i+o*1.15,s),e.moveTo(i,s-o*.85),e.lineTo(i,s+o*.85),e.stroke(),[{x:-.62,y:-.34,amp:.24,label:"12 pc"},{x:.48,y:-.28,amp:.16,label:"28 pc"},{x:-.36,y:.36,amp:.1,label:"64 pc"},{x:.54,y:.34,amp:.05,label:"180 pc"}].forEach((x,P)=>{const S=i+x.x*o,T=s+x.y*o,C=x.amp*o*(.7+v*.6),_=C*.46;e.strokeStyle=P===0?d:w,e.lineWidth=P===0?1.8:1.1,e.beginPath();for(let E=0;E<=48;E++){const U=E/48*W,H=S+Math.cos(U)*C,Ae=T+Math.sin(U*2)*_*.65;E===0?e.moveTo(H,Ae):e.lineTo(H,Ae)}e.stroke();const A=S+Math.cos(p)*C,B=T+Math.sin(p*2)*_*.65;e.fillStyle="#fff5e0",e.beginPath(),e.arc(A,B,3.8,0,W),e.fill(),e.font="500 9.5px ui-monospace, monospace",e.fillStyle=d,e.fillText(x.label,S+C+6,T+3)}),e.setLineDash([5,4]),e.strokeStyle="#ff7280",e.lineWidth=1.6,e.beginPath(),e.moveTo(i-o*.85,s+o*.58),e.lineTo(i+o*.88,s-o*.46),e.stroke(),e.setLineDash([]);const m=(n+r*.08)%1,y=i-o*.85+m*o*1.73,M=s+o*.58-m*o*1.04;return e.fillStyle="#ff7280",e.beginPath(),e.arc(y,M,4.5,0,W),e.fill(),!0}default:return!1}}const z=Math.PI*2;function Kt(t,a){const{c:e,cx:i,cy:s,R:o,t:r,u:n,v:l,lock:c,warm:h,accent:d,accentSoft:f,second:w}=a;switch(t){case"wave_shaper":{const g=2+n*5,b=1+l*5;e.strokeStyle=d,e.lineWidth=1.6,e.beginPath(),e.arc(i,s,o,0,z),e.stroke(),e.strokeStyle=f,e.lineWidth=1,e.beginPath(),e.arc(i,s,o*1.09,0,z),e.stroke();for(let p=0;p<72;p++){const v=p/72*z,u=p%6===0?9:4;e.strokeStyle=p%6===0?d:f,e.beginPath(),e.moveTo(i+Math.cos(v)*o*1.02,s+Math.sin(v)*o*1.02),e.lineTo(i+Math.cos(v)*(o*1.02+u),s+Math.sin(v)*(o*1.02+u)),e.stroke()}for(let p=0;p<2800;p++){const v=p*2.39996%z,u=Math.sqrt(p/2800)*o*.96,m=Math.cos(v)*u/o,y=Math.sin(v)*u/o,M=Math.cos(g*Math.PI*m)*Math.cos(b*Math.PI*y)-Math.cos(b*Math.PI*m)*Math.cos(g*Math.PI*y),x=Math.exp(-Math.abs(M)*(4.2+c*9.5));x<.22||(e.fillStyle=x>.65?"#fff3d6":x>.44?d:w,e.globalAlpha=Math.min(1,x*1.15),e.fillRect(i+m*o-1.4,s+y*o-1.4,2.9,2.9))}return e.globalAlpha=1,!0}case"light_dispersion":{const g=i-o*1.25;e.strokeStyle=d,e.lineWidth=3,e.beginPath(),e.moveTo(g,s-o*.55),e.lineTo(g,s-10),e.stroke(),e.beginPath(),e.moveTo(g,s+10),e.lineTo(g,s+o*.55),e.stroke();const b=e.createLinearGradient(g-40,s,i-o*.14,s);b.addColorStop(0,"rgba(255,244,218,0.15)"),b.addColorStop(1,"rgba(255,248,230,0.95)"),e.strokeStyle=b,e.lineWidth=5,e.beginPath(),e.moveTo(g-30,s),e.lineTo(i-o*.12,s),e.stroke();const p=(n-.5)*.68;e.save(),e.translate(i-o*.08,s),e.rotate(p),e.fillStyle="rgba(130, 198, 255, 0.16)",e.strokeStyle="#e8f5ff",e.lineWidth=1.8,e.beginPath(),e.moveTo(0,-o*.38),e.lineTo(o*.36,o*.28),e.lineTo(-o*.36,o*.28),e.closePath(),e.fill(),e.stroke(),e.restore();const v=[{col:"#8d5cff",nm:"380nm"},{col:"#3b8aff",nm:"450nm"},{col:"#34e0d8",nm:"500nm"},{col:"#6ce87a",nm:"540nm"},{col:"#ffd25a",nm:"590nm"},{col:"#ff7e3a",nm:"640nm"},{col:"#ff4252",nm:"710nm"}],u=o*1.32;return e.strokeStyle=f,e.lineWidth=1.2,e.beginPath(),e.arc(i,s,u,-.75,.75),e.stroke(),v.forEach((m,y)=>{const M=(y-3)*(.065+l*.085)+p*.85,x=i+Math.cos(M)*u,P=s+Math.sin(M)*u,S=e.createLinearGradient(i+o*.08,s,x,P);S.addColorStop(0,m.col),S.addColorStop(1,"rgba(0,0,0,0.08)"),e.strokeStyle=S,e.lineWidth=11,e.globalAlpha=.68,e.beginPath(),e.moveTo(i+o*.08,s),e.lineTo(x,P),e.stroke(),e.globalAlpha=.92,e.fillStyle=m.col,e.beginPath(),e.arc(x,P,3.2,0,z),e.fill(),e.font="500 9px ui-monospace, monospace",e.fillText(m.nm,x+8,P+3)}),e.globalAlpha=1,!0}case"spectral_prism":{const g=[{r:o*.36,col:"#78b8ff",label:"He-II 468.6nm"},{r:o*.58,col:"#52e8b4",label:"O-III 500.7nm"},{r:o*.8,col:"#ff6472",label:"H-α 656.3nm"},{r:o*1.02,col:"#ffc966",label:"S-II 671.6nm"}];e.strokeStyle=f;for(let p=0;p<24;p++){const v=p/24*z;e.beginPath(),e.moveTo(i+Math.cos(v)*o*.24,s+Math.sin(v)*o*.24),e.lineTo(i+Math.cos(v)*o*1.12,s+Math.sin(v)*o*1.12),e.stroke()}g.forEach((p,v)=>{const u=Math.abs(n-(v+.5)/4)<.38?.95:.36;e.strokeStyle=p.col,e.globalAlpha=u,e.lineWidth=4+c*3.5;const m=l*z+v*.35;e.beginPath(),e.arc(i,s,p.r,m,m+z*(.64+.3*c)),e.stroke(),e.globalAlpha=.9,e.font="500 10px ui-monospace, monospace",e.fillStyle=p.col,e.fillText(p.label,i+p.r+10,s+(v-1.5)*16)});const b=e.createRadialGradient(i,s,2,i,s,o*.26);return b.addColorStop(0,"#ffffff"),b.addColorStop(.45,w),b.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=1,e.fillStyle=b,e.beginPath(),e.arc(i,s,o*.26,0,z),e.fill(),!0}case"michelson_fringe":{const g=(n-.66)*o*.55,b=(l-.52)*o*.45;for(let p=1;p<=28;p++){const v=p/28*o*1.12;e.strokeStyle=d,e.globalAlpha=.32+.48*c,e.lineWidth=1.25,e.beginPath(),e.arc(i-g,s-b,v,0,z),e.stroke(),e.strokeStyle=w,e.beginPath(),e.arc(i+g,s+b,v,0,z),e.stroke()}if(e.globalAlpha=1,c>.45){const p=e.createRadialGradient(i,s,2,i,s,o*.32*c);p.addColorStop(0,"rgba(255,252,238,0.82)"),p.addColorStop(.45,"rgba(244,189,120,0.34)"),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(i,s,o*.32*c,0,z),e.fill()}return!0}case"polarization_filter":{const g=Math.pow(Math.cos((n-.66)*Math.PI),2);e.strokeStyle=f,e.lineWidth=1.4,e.beginPath(),e.arc(i,s,o*1.08,0,z),e.stroke();const b=n*Math.PI;e.strokeStyle=d,e.setLineDash([6,4]),e.beginPath(),e.moveTo(i-Math.cos(b)*o*1.12,s-Math.sin(b)*o*1.12),e.lineTo(i+Math.cos(b)*o*1.12,s+Math.sin(b)*o*1.12),e.stroke(),e.setLineDash([]);for(let p=0;p<20;p++){const v=o*(.14+p*.048),u=Math.max(.18,(1-g)*.65);e.strokeStyle=`hsla(${(p*26+l*220+r*20)%360}, 86%, 66%, ${u.toFixed(3)})`,e.lineWidth=5.5,e.beginPath(),e.ellipse(i,s,v,v*(.62+.28*Math.sin(p*.5+r)),b,0,z),e.stroke()}for(let p=0;p<7;p++){const v=p*.92+.35,u=i+Math.cos(v)*o*(.28+p%3*.24),m=s+Math.sin(v)*o*(.32+(p+1)%2*.26),y=e.createRadialGradient(u,m,1,u,m,16);y.addColorStop(0,`rgba(255,248,225,${(.15+g*.85).toFixed(2)})`),y.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=y,e.beginPath(),e.arc(u,m,16,0,z),e.fill()}return!0}case"lens_focus":{const g=e.createRadialGradient(i,s,o*.15,i,s,o*.95);g.addColorStop(0,h>.38?"rgba(244,189,120,0.22)":"rgba(116,216,255,0.22)"),g.addColorStop(.55,"rgba(139,233,192,0.08)"),g.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=g,e.beginPath(),e.arc(i,s,o*.95,0,z),e.fill();for(let b=1;b<=8;b++){const p=b/8*o*1.12;e.strokeStyle=b===4?"#fff3d6":b%2===0?d:w,e.globalAlpha=.28+c*.62,e.lineWidth=b===4?2.6:1.1,e.beginPath();for(let v=0;v<=z+.05;v+=.07){const u=(1-c)*32*Math.cos(2*v+n*z),m=p+u,y=i+Math.cos(v)*m,M=s+Math.sin(v)*m;v===0?e.moveTo(y,M):e.lineTo(y,M)}e.stroke()}e.globalAlpha=.78,e.strokeStyle=d,e.lineWidth=1.2;for(let b=0;b<28;b++){const p=b/28*z,v=o*.78,u=i+Math.cos(p)*v,m=s+Math.sin(p)*v,y=p+Math.PI*.5+(1-c)*.55*Math.sin(p*2+n*z);e.beginPath(),e.moveTo(u-Math.cos(y)*10,m-Math.sin(y)*10),e.lineTo(u+Math.cos(y)*10,m+Math.sin(y)*10),e.stroke()}return e.globalAlpha=1,!0}case"gravity_slingshot":{const g=e.createRadialGradient(i,s,8,i,s,o*1.05);g.addColorStop(0,h>.38?"rgba(244,175,92,0.34)":"rgba(116,216,255,0.32)"),g.addColorStop(.5,"rgba(72,118,196,0.10)"),g.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=g,e.beginPath(),e.arc(i,s,o*1.05,0,z),e.fill(),e.strokeStyle=f;for(let m=1;m<=5;m++)e.beginPath(),e.arc(i,s,m/5*o,0,z),e.stroke();e.fillStyle="#fff3d6",e.beginPath(),e.arc(i,s,13,0,z),e.fill();const b=m=>[i-o*1.25+m*o*2.5,s+(n-.5)*o*.85-Math.exp(-Math.pow((m-.5)*3.1,2))*(o*(.88-l*.62))];e.strokeStyle=c>.7?"#8be9c0":d,e.lineWidth=2.4,e.beginPath();for(let m=0;m<=84;m++){const[y,M]=b(m/84);m===0?e.moveTo(y,M):e.lineTo(y,M)}e.stroke();const p=r*.24%1,[v,u]=b(p);return e.fillStyle="#ffffff",e.beginPath(),e.arc(v,u,5,0,z),e.fill(),e.strokeStyle="#8be9c0",e.lineWidth=2.6,e.beginPath(),e.arc(i+o*1.08,s-o*.14,18,0,z),e.stroke(),!0}case"exoplanet_transit":{const g=s-o*.66,b=o*.34,p=e.createRadialGradient(i-8,g-8,4,i,g,b);p.addColorStop(0,"#fff7de"),p.addColorStop(.65,h>.38?"#f2a44c":"#7ec8ff"),p.addColorStop(1,h>.38?"#8c3416":"#1b4a78"),e.fillStyle=p,e.beginPath(),e.arc(i,g,b,0,z),e.fill();const v=.22+n*.34,u=.18+l*.52,m=r*.22%1,y=i+(m-.5)*o*2.1,M=6+l*12;e.fillStyle="#04060d",e.strokeStyle=w,e.lineWidth=1.4,e.beginPath(),e.arc(y,g+4,M,0,z),e.fill(),e.stroke();const x=o*2.6,P=o*.88,S=i-x*.5,T=s+o*.02;e.strokeStyle=f,e.strokeRect(S,T,x,P),e.strokeStyle=d,e.lineWidth=2.2,e.beginPath();for(let C=0;C<=180;C++){const _=C/180,A=(_+r*.04)%v/v,B=Math.abs(A-.5)<.12?u*Math.cos((A-.5)/.12*Math.PI*.5):0,E=S+_*x,U=T+P*.22+B*P*.62;C===0?e.moveTo(E,U):e.lineTo(E,U)}return e.stroke(),!0}case"binary_mass_scale":{const g=.35+l*.55,b=i-o*.44*(1-g*.45),p=i+o*.44*(.55+g*.45);for(let m=0;m<5;m++){e.strokeStyle=m===2?w:f,e.lineWidth=m===2?1.5:.9;const y=o*(.28+m*.12),M=o*(.22+m*.11);e.beginPath(),e.ellipse(b,s,y,y*.78,0,0,z),e.stroke(),e.beginPath(),e.ellipse(p,s,M,M*.78,0,0,z),e.stroke()}const v=[[(b+p)*.5,s,"L1"],[i,s-o*.72,"L4"],[i,s+o*.72,"L5"]];e.font="500 9.5px ui-monospace, monospace",v.forEach(([m,y,M])=>{e.strokeStyle="#8be9c0",e.beginPath(),e.arc(m,y,4.5,0,z),e.stroke(),e.fillStyle="#8be9c0",e.fillText(M,m+8,y+3)});const u=(n-l)*.42;return e.save(),e.translate(i,s),e.rotate(u),e.strokeStyle=d,e.lineWidth=3,e.beginPath(),e.moveTo(-o*.95,0),e.lineTo(o*.95,0),e.stroke(),e.fillStyle=d,e.beginPath(),e.arc(-o*(.35+n*.45),0,14+l*10,0,z),e.fill(),e.fillStyle=w,e.beginPath(),e.arc(o*(.35+(1-n)*.45),0,20-l*9,0,z),e.fill(),e.restore(),e.strokeStyle="#fff3d6",e.lineWidth=1.6,e.beginPath(),e.moveTo(i,s+8),e.lineTo(i-16,s+42),e.lineTo(i+16,s+42),e.closePath(),e.stroke(),!0}case"einstein_cross":{const g=i-o*.98;e.strokeStyle=f,e.beginPath(),e.arc(g,s,o*.48,0,z),e.stroke(),e.fillStyle="rgba(244,189,120,0.22)",e.beginPath(),e.arc(g,s,o*.14,0,z),e.fill();const b=[0,.18,.34,.54],p=[0,Math.PI*.5,Math.PI,Math.PI*1.5];return["IMG A · 0.0d","IMG B · +11.4d","IMG C · +18.7d","IMG D · +31.2d"].forEach((u,m)=>{const y=m===0?0:(n-.66)*.4+b[m]*(1-c),M=Math.exp(-Math.pow(((-y-r*.08)*3%1+1)%1-.5,2)*38),x=g+Math.cos(p[m])*o*.38,P=s+Math.sin(p[m])*o*.38;e.fillStyle=m===0?d:w,e.beginPath(),e.arc(x,P,4.5+M*7.5,0,z),e.fill();const S=s-o*.78+m*(o*.52),T=i-o*.28,C=o*1.65;e.strokeStyle=f,e.strokeRect(T,S-20,C,40),e.fillStyle=d,e.font="500 9.5px ui-monospace, monospace",e.fillText(u,T+8,S-6),e.strokeStyle=m===0?d:w,e.lineWidth=1.8,e.beginPath();for(let _=0;_<=90;_++){const A=_/90,B=A-y-r*.05,E=Math.exp(-Math.pow((B*3%1+1)%1-.5,2)*48),U=T+A*C,H=S+11-E*22;_===0?e.moveTo(U,H):e.lineTo(U,H)}e.stroke()}),!0}case"pulsar_echo":{e.strokeStyle=f;for(let b=1;b<=4;b++)e.beginPath(),e.arc(i,s,b/4*o,0,z),e.stroke();const g=(r*(1.2+l*1.6)+n*z)%z;for(let b=0;b<28;b++){const p=g-b*.045;e.strokeStyle=h>.38?`rgba(244,189,120,${(1-b/28)*.52})`:`rgba(116,238,210,${(1-b/28)*.56})`,e.lineWidth=2.2,e.beginPath(),e.moveTo(i,s),e.lineTo(i+Math.cos(p)*o,s+Math.sin(p)*o),e.stroke()}return e.fillStyle="#8be9c0",e.beginPath(),e.arc(i+Math.cos(1.1)*o*.78,s+Math.sin(1.1)*o*.78,8.5,0,z),e.fill(),!0}case"multiband_loupe":{const g=o*(.84+l*.24),b=n*z;return[{bg:"rgba(84, 126, 212, 0.26)",title:"OPTICAL 550nm · DUST"},{bg:"rgba(235, 134, 62, 0.26)",title:"NEAR-IR 2.1µm · PROTOSTARS"},{bg:"rgba(82, 224, 198, 0.24)",title:"X-RAY 4 keV · JET CORE"}].forEach((v,u)=>{const m=b+u*z/3,y=m+z/3;if(e.save(),e.beginPath(),e.moveTo(i,s),e.arc(i,s,g,m,y),e.closePath(),e.fillStyle=v.bg,e.fill(),e.clip(),u===0)for(let x=0;x<6;x++)e.fillStyle="rgba(145, 186, 255, 0.24)",e.beginPath(),e.arc(i+Math.cos(x*1.1)*g*.45,s+Math.sin(x*1.1)*g*.45,g*.28,0,z),e.fill();else if(u===1)for(let x=0;x<14;x++){const P=i+Math.cos(x*2.1)*g*(.2+x%4*.17),S=s+Math.sin(x*2.1)*g*(.2+x%3*.2);e.fillStyle="#ffd27a",e.beginPath(),e.arc(P,S,3.5+x%3,0,z),e.fill()}else e.strokeStyle="#98ffe6",e.lineWidth=5,e.beginPath(),e.moveTo(i-g*.7,s-g*.45),e.lineTo(i+g*.7,s+g*.45),e.stroke(),e.fillStyle="#ffffff",e.beginPath(),e.arc(i,s,12,0,z),e.fill();e.restore(),e.strokeStyle=d,e.lineWidth=1.6,e.beginPath(),e.moveTo(i,s),e.arc(i,s,g,m,y),e.closePath(),e.stroke();const M=(m+y)*.5;e.fillStyle="#fff6e4",e.font="600 9.5px ui-monospace, monospace",e.textAlign="center",e.fillText(v.title,i+Math.cos(M)*g*.62,s+Math.sin(M)*g*.62)}),e.textAlign="left",!0}default:return!1}}const Pe=Math.PI*2,gt={wave_shaper:"CHLADNI NODAL LAW · cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0",light_dispersion:"CAUCHY DISPERSION · n(λ) = A + B / λ²",spectral_prism:"DOPPLER REDSHIFT · 1 + z = λ_obs / λ_emit",michelson_fringe:"INTERFEROMETRIC PATH · ΔL = m · λ / 2",polarization_filter:"MALUS EXTINCTION · I(θ) = I₀ · cos²(θ)",lens_focus:"EINSTEIN RADIUS · θ_E = √(4GM / c² · D_LS / (D_L D_S))",gravity_slingshot:"VIS-VIVA EQUATION · v² = μ (2/r − 1/a)",exoplanet_transit:"TRANSIT DEPTH · ΔF / F ≈ (R_p / R_★)²",binary_mass_scale:"BARYCENTER BALANCE · M₁ r₁ = M₂ r₂",einstein_cross:"REFSDAL TIME DELAY · Δt = (1 + z_L) / c · D_Δt · Δφ",pulsar_echo:"DIPOLE SPIN-DOWN · P · Ṗ = 8π² B² R⁶ / (3 I c³)",constellation_recall:"CELESTIAL ASTROMETRY · cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos Δα",blink_spotter:"PROPER MOTION · μ² = (μα cos δ)² + μδ²",radio_triangulation:"VLBI FRINGE PHASE · Φ = (2π / λ) · B⃗ · ŝ",coronagraph_mask:"LYOT AIRY NULL · I(θ) = I₀ [2 J₁(x) / x]²",exposure_stacker:"PHOTON STACK SNR · SNR_N = √N · SNR₁ (σ-clipped)",cepheid_ladder:"LEAVITT PERIOD-LUMINOSITY · M_V = −2.81 log₁₀(P) − 1.43",supernova_echoes:"PARABOLIC LIGHT ECHO · ρ² = 2 c t · z + (c t)²",horizon_seam_stitcher:"93-BLY ENCLOSURE PARITY · Ψ(r⃗, t) ≡ Ψ(−r⃗, t + Δτ)",multiband_loupe:"WIEN THERMAL BANDS · λ_max · T = 2.898 × 10⁻³ m·K",parallax_depth:"TRIGONOMETRIC PARALLAX · d (pc) = 1 / p (arcsec)"};function Qt(t,a,e,i,s){t.save();for(let o=0;o<64;o++){const r=(o*197.3+41)%1e3/1e3*a,n=(o*353.7+89)%1e3/1e3*e,l=.25+.55*(.5+.5*Math.sin(i*(.9+o%5*.35)+o*2.1));t.fillStyle=o%3===0?s>.38?`rgba(255, 224, 178, ${l.toFixed(2)})`:`rgba(182, 232, 255, ${l.toFixed(2)})`:`rgba(210, 228, 255, ${(l*.72).toFixed(2)})`;const c=o%7===0?1.7:1.05;t.beginPath(),t.arc(r,n,c,0,Pe),t.fill()}t.restore()}function Jt(t,a,e,i,s,o,r,n,l,c,h,d,f){const w=gt[o]??"ZEISS OPTICAL PLATE";if(t.save(),t.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(186, 214, 240, 0.72)",t.fillText(w,24,s-84),t.fillStyle=f>.78?"#8be9c0":h,t.fillText(`CALIBRATION LOCK ${Math.round(f*100)}%`,24,s-68),t.restore(),!l||i<640)return;const g=(r*.5+.5)*i,b=(n*.5+.5)*s,p=74,v=2.05;t.save(),t.beginPath(),t.arc(g,b,p,0,Pe),t.clip();const u=p*2/v*e,m=p*2/v*e,y=Math.max(0,Math.min(a.width-u,g*e-u*.5)),M=Math.max(0,Math.min(a.height-m,b*e-m*.5));t.drawImage(a,y,M,u,m,g-p,b-p,p*2,p*2);const x=t.createRadialGradient(g-p*.28,b-p*.28,6,g,b,p);x.addColorStop(0,"rgba(255, 255, 255, 0.08)"),x.addColorStop(.78,"rgba(130, 210, 255, 0.04)"),x.addColorStop(1,"rgba(142, 226, 255, 0.24)"),t.fillStyle=x,t.fillRect(g-p,b-p,p*2,p*2),t.strokeStyle="rgba(244, 189, 120, 0.45)",t.lineWidth=.85,t.beginPath(),t.moveTo(g-14,b),t.lineTo(g-4,b),t.moveTo(g+4,b),t.lineTo(g+14,b),t.moveTo(g,b-14),t.lineTo(g,b-4),t.moveTo(g,b+4),t.lineTo(g,b+14),t.stroke(),t.restore(),t.save(),t.strokeStyle=h,t.lineWidth=1.8,t.beginPath(),t.arc(g,b,p,0,Pe),t.stroke(),t.strokeStyle=d,t.lineWidth=.8,t.beginPath(),t.arc(g,b,p+6,0,Pe),t.stroke();for(let P=0;P<36;P++){const S=P/36*Pe+c*.14,T=P%9===0?7:3.5;t.strokeStyle=P%9===0?h:"rgba(154, 218, 250, 0.55)",t.beginPath(),t.moveTo(g+Math.cos(S)*(p+1),b+Math.sin(S)*(p+1)),t.lineTo(g+Math.cos(S)*(p+1+T),b+Math.sin(S)*(p+1+T)),t.stroke()}t.restore()}const Le=[{id:"obsidian",label:"Obsidian Darkroom",bg0:"#101522",bg1:"#03050a",grid:"rgba(160, 200, 235, 0.08)",accent:"#f4bd78",second:"#78e6c8"},{id:"palomar",label:"Palomar Prussian",bg0:"#0a2042",bg1:"#030a18",grid:"rgba(130, 212, 255, 0.12)",accent:"#9ae2ff",second:"#e8f6ff"},{id:"parchment",label:"Bronze Folio",bg0:"#1d140c",bg1:"#090604",grid:"rgba(244, 189, 120, 0.11)",accent:"#ffcb80",second:"#e08e52"},{id:"solaris",label:"Solaris Opal",bg0:"#0b1c24",bg1:"#04090f",grid:"rgba(114, 238, 212, 0.11)",accent:"#62f0d4",second:"#e298ff"},{id:"chiaroscuro",label:"Candle Chiaroscuro",bg0:"#1b1116",bg1:"#050307",grid:"rgba(242, 178, 108, 0.09)",accent:"#f6b96d",second:"#d7849c"},{id:"sophon_cyan",label:"Unfolded Circuit",bg0:"#06182c",bg1:"#020710",grid:"rgba(72, 224, 255, 0.14)",accent:"#4ce8ff",second:"#f4c474"}],eo={wave_shaper:{tuneLabel:"Mode Frequency",tuneBLabel:"Phase Symmetry"},light_dispersion:{tuneLabel:"Slit Angle",tuneBLabel:"Dispersion Spread"},spectral_prism:{tuneLabel:"Element Mix",tuneBLabel:"Redshift z"},michelson_fringe:{tuneLabel:"Mirror Arm A",tuneBLabel:"Mirror Arm B"},polarization_filter:{tuneLabel:"Analyzer Angle",tuneBLabel:"Retardation"},lens_focus:{tuneLabel:"Caustic Rotation",tuneBLabel:"Focal Depth"},gravity_slingshot:{tuneLabel:"Launch Azimuth",tuneBLabel:"Periapsis Thrust"},exoplanet_transit:{tuneLabel:"Orbital Period",tuneBLabel:"Planet Radius"},binary_mass_scale:{tuneLabel:"Fulcrum Radius",tuneBLabel:"Companion Mass"},einstein_cross:{tuneLabel:"Delay Offset",tuneBLabel:"Cadence Lock"},pulsar_echo:{tuneLabel:"Sweep Phase",tuneBLabel:"Glitch Rate"},constellation_recall:{tuneLabel:"Rete Rotation",tuneBLabel:"Declination"},blink_spotter:{tuneLabel:"Epoch Cadence",tuneBLabel:"Curvature Fit"},radio_triangulation:{tuneLabel:"Array Bearing",tuneBLabel:"Baseline Null"},coronagraph_mask:{tuneLabel:"Occulter Mask",tuneBLabel:"Apodizer Contrast"},exposure_stacker:{tuneLabel:"Integration",tuneBLabel:"Sigma Clip"},cepheid_ladder:{tuneLabel:"Pulse Period",tuneBLabel:"Dust Extinction"},supernova_echoes:{tuneLabel:"Blast Rewind",tuneBLabel:"Dust Depth"},horizon_seam_stitcher:{tuneLabel:"Tile Shift",tuneBLabel:"Parity Rotation"},multiband_loupe:{tuneLabel:"Sector Angle",tuneBLabel:"Loupe Zoom"},parallax_depth:{tuneLabel:"Orbital Baseline",tuneBLabel:"Depth Stratum"}};function pa(t){return eo[t]??{tuneLabel:"Primary Tune",tuneBLabel:"Secondary Tune"}}class ma{constructor(a,e,i){this.host=a,this.onLockChange=e,this.onDialDrag=i,this.canvas=document.createElement("canvas"),this.canvas.style.cursor="crosshair",this.ctx=this.canvas.getContext("2d"),this.host.appendChild(this.canvas),this.themeBtn=document.createElement("button"),this.themeBtn.type="button",this.themeBtn.className="mgs-choice-btn",this.themeBtn.style.cssText="position:absolute;right:22px;top:94px;z-index:5;font-size:10px;padding:4px 8px",this.themeBtn.textContent=`🎨 Plate: ${Le[0].label}`,this.themeBtn.title="Cycle 6 archival 2D illustration paper/ink themes",this.themeBtn.onclick=()=>{this.themeIdx=(this.themeIdx+1)%Le.length,this.themeBtn.textContent=`🎨 Plate: ${Le[this.themeIdx].label}`},this.host.appendChild(this.themeBtn),this.onResizeBound=()=>this.resize(),this.onDownBound=s=>{const o=this.canvas.getBoundingClientRect();o.width<=0||o.height<=0||(this.dragging=!0,this.lastDragX=s.clientX,this.lastDragY=s.clientY,this.rippleX=(s.clientX-o.left)/o.width,this.rippleY=(s.clientY-o.top)/o.height,this.rippleAge=0,this.canvas.setPointerCapture?.(s.pointerId))},this.onPointerBound=s=>{const o=this.canvas.getBoundingClientRect();if(!(o.width<=0||o.height<=0)&&(this.pointerInside=!0,this.pointerX=(s.clientX-o.left)/o.width*2-1,this.pointerY=(s.clientY-o.top)/o.height*2-1,this.dragging&&this.onDialDrag)){const r=s.clientX-this.lastDragX,n=s.clientY-this.lastDragY;this.lastDragX=s.clientX,this.lastDragY=s.clientY,this.onDialDrag(r*.0026,-n*.0026)}},this.onUpBound=()=>{this.dragging=!1},this.onLeaveBound=()=>{this.pointerInside=!1,this.dragging=!1},this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointermove",this.onPointerBound),window.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointerleave",this.onLeaveBound),window.addEventListener("resize",this.onResizeBound),this.resize()}canvas;ctx;minigameId="wave_shaper";tune01=.35;tuneB01=.55;warmth01=.85;gameplaySnap=null;pointerX=0;pointerY=0;pointerInside=!1;dragging=!1;lastDragX=0;lastDragY=0;rippleX=.5;rippleY=.5;rippleAge=1;themeIdx=0;themeBtn;elapsed=0;lastMs=0;rafId=0;active=!1;disposed=!1;onLockChange;onDialDrag;onResizeBound;onDownBound;onPointerBound;onUpBound;onLeaveBound;setInstrument(a){this.minigameId=a}setParams(a,e,i){this.tune01=a,this.tuneB01=e,this.warmth01=i}setGameplaySnapshot(a){this.gameplaySnap=a}setActive(a){this.disposed||this.active===a||(this.active=a,a?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const a=Math.max(1,this.host.clientWidth||1280),e=Math.max(1,this.host.clientHeight||720),i=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(a*i),this.canvas.height=Math.round(e*i)}loop=a=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.06,Math.max(.001,(a-this.lastMs)/1e3));this.lastMs=a,this.elapsed+=e;const i=Math.min(window.devicePixelRatio||1,2),s=this.canvas.width/i,o=this.canvas.height/i,r=this.ctx;r.setTransform(i,0,0,i,0,0);const n=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),l=Le[this.themeIdx],c=this.themeIdx===0?n>.38?"#f4bd78":"#8ee2ff":l.accent,h=n>.38?"rgba(244, 189, 120, 0.28)":"rgba(142, 226, 255, 0.28)",d=this.themeIdx===0?n>.38?"#78e6c8":"#b2a8ff":l.second,f=r.createRadialGradient(s*.5,o*.5,20,s*.5,o*.5,Math.max(s,o)*.65);f.addColorStop(0,this.themeIdx===0?n>.38?"#101522":"#091322":l.bg0),f.addColorStop(1,l.bg1),r.fillStyle=f,r.fillRect(0,0,s,o),Qt(r,s,o,this.elapsed,n),r.strokeStyle=l.grid,r.lineWidth=1;for(let u=80;u<s;u+=80)r.beginPath(),r.moveTo(u,0),r.lineTo(u,o),r.stroke();for(let u=80;u<o;u+=80)r.beginPath(),r.moveTo(0,u),r.lineTo(s,u),r.stroke();this.rippleAge<1&&(this.rippleAge=Math.min(1,this.rippleAge+e*2.4));const w=s*.5,g=o*.5,b=Math.min(s,o)*.33,p=Math.max(0,1-Math.hypot(this.tune01-.66,this.tuneB01-.52)*1.9),v={c:r,cx:w,cy:g,R:b,t:this.elapsed,u:this.tune01,v:this.tuneB01,lock:p,warm:n,accent:c,accentSoft:h,second:d,pointerX:this.pointerX,pointerY:this.pointerY};r.save(),Kt(this.minigameId,v)||Zt(this.minigameId,v),r.restore(),Jt(r,this.canvas,i,s,o,this.minigameId,this.pointerX,this.pointerY,this.pointerInside&&!this.dragging,this.elapsed,c,d,p),this.rippleAge<1&&(r.save(),r.strokeStyle=c,r.globalAlpha=(1-this.rippleAge)*.72,r.lineWidth=1.6,r.beginPath(),r.arc(this.rippleX*s,this.rippleY*o,10+this.rippleAge*44,0,Math.PI*2),r.stroke(),r.restore()),this.gameplaySnap&&ke(r,s,o,this.gameplaySnap,this.warmth01),this.onLockChange?.(p)};dispose(){this.disposed=!0,this.setActive(!1),this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointermove",this.onPointerBound),window.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointerleave",this.onLeaveBound),window.removeEventListener("resize",this.onResizeBound),this.themeBtn.remove(),this.canvas.remove()}}const{attach:ye,additive:Oe,casting:to,ring:Te,vernier:oo}=Ge,{PI:re,sin:he,cos:be,exp:xt}=Math,$=re/2,V=(t,a=0,e=0,i=0)=>ye(t,new O,a,e,i),lt=`
  uniform float A,B,T,L,C;
  varying vec2 st;
  varying vec3 P,N,V;
  const float pi=3.14159265;
  vec3 hue(){return mix(vec3(1.,.51,.135),vec3(.13,.64,1.),C);}
  vec3 spectrum(float x){return .54+.46*cos(6.283*(vec3(.0,.68,.34)+x));}
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
`;function Se(){const t=new O,a=vt(),e=[],i={A:{value:0},B:{value:0},T:{value:0},L:{value:0},C:{value:0}};function s(p,v="",u=!1){return new I({...u?{toneMapped:!1}:Oe,side:Z,forceSinglePass:!0,uniforms:i,vertexShader:`${lt} void main(){
        st=uv; P=position; N=normalMatrix*normal;
        float x=uv.x,y=uv.y,d=2.*y-1.;
        ${v}
        vec4 mv=modelViewMatrix*vec4(P,1.); V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${lt}
        float rule(float w){
          float dx=max(.0001,fwidth(w));
          return (1.-smoothstep(.07,1.,abs(fract(w+.5)-.5)/dx))*(1.-smoothstep(.38,.85,dx));
        }
        void main(){
        vec3 h=hue(),n=unit(N),v=unit(V);
        float x=st.x,y=st.y,d=2.*y-1.,rim=1.-min(1.,abs(dot(n,v)));
        ${p}
      }`})}function o(p,v,u){return ye(p,new q(v,u))}function r(p,v,u,m,y,M=!1){const x=o(p,new F(1,1,v,u),s(y,m,M));return x.frustumCulled=!1,x}function n(p){return s(`vec3 r=reflect(-v,n);
      float bands=pow(abs(dot(unit(vec3(P.xy,0.)),vec3(.85,.526,0.))),9.);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.62,.78,.97),C);
      vec3 base=${p?"vec3(.09,.13,.18)":"alloy"};
      gl_FragColor=vec4(grain*(base*(.19+.23*(1.-rim)+.89*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`,"",!0)}const l=n(!1),c=n(!0),h=s(`vec3 r=reflect(-v,n),q=refract(-v,faceforward(n,-v,n),.656);
    float shine=line(r.y+.35*r.x-.47,19.)+.64*line(r.x+.66,26.);
    float path=q.x+.3*q.y+.22*P.x+.12*P.y;
    vec3 film=mix(mix(h,vec3(.29,.64,1.),.54),spectrum(.54+path*.26),.28);
    gl_FragColor=vec4(film*(.053+.61*rim*rim+.27*line(path+.24,18.))+.57*shine,1.);`);function d(p,v,u=120){const m=V(p);to(m,c,12,v,v+.18,.105,.027,.012,0,!1),Te(m,v,.026,l),Te(m,v+.18,.018,l),e.push(oo(m,v+.155,u,.125,.071).material.color);for(const M of[-.066,.066])Te(m,v+.02,.012,l).position.z=M;const y=new te(.024,10,8);for(let M=0;M<12;M++){const x=(M+.5)*re/6;o(m,y,l).position.set((v+.095)*be(x),(v+.095)*he(x),-.06)}return m}function f(p,v,u,m,y="1.",M="h"){const x=new me().setAttribute("position",new Re(Array.from({length:v},(S,T)=>u(T)).flat(),3)),P=s(`vec2 q=gl_PointCoord-.5; float r=length(q);
      float spike=(line(q.x,95.)+line(abs(q.y)-.577*abs(q.x),110.))*exp(-r*9.);
      gl_FragColor=vec4(${M},(${y})*(1.-smoothstep(.38,.5,r))*(exp(-r*r*760.)+spike+.27*exp(-r*10.)));`,`gl_PointSize=max(1.,${m.toFixed(2)}/max(.01,-(modelViewMatrix*vec4(P,1.)).z));`);return ye(p,new ae(x,P))}const w=(p,v,u="1.")=>f(p,1,()=>[0,0,0],v,u,"mix(h,vec3(1.),.32)");function g(p,v,u,m){const y=[];for(let x=0;x<=u;x++){const P=v*(x/u-.5);y.push(P,0,0,P,m*(x%10===0?1:x%5===0?.62:.32),0)}const M=new _e({...Oe,opacity:.8});return e.push(M.color),ye(p,new Ce(new me().setAttribute("position",new Re(y,3)),M))}function b(p,v,u=11,m=[.68,.42],y=(M,x)=>xt(-17*(M*M+x*x))){const M=new tt(16764040),x=new tt(9168127);return{root:t,cameraPos:[0,0,u],cameraLookAt:[0,0,0],fov:34,tuneLabel:p[0],tuneBLabel:p[1],update({tune01:P,tuneB01:S,warmth01:T,t:C,reducedMotion:_,pointerX:A,pointerY:B}){const E=i.A.value=P-m[0],U=i.B.value=S-m[1],H=i.L.value=y(E,U);return i.C.value=we.smoothstep(.9-T,0,.68),e.forEach(Ae=>Ae.lerpColors(M,x,i.C.value)),t.rotation.set(B*.07,A*.1,0),v(E,U,i.T.value=_?0:C,H),H},dispose(){const P=new Set([l,c,h]);t.traverse(S=>{(S instanceof q||S instanceof $e||S instanceof ae)&&(P.add(S.geometry),P.add(S.material))}),P.forEach(S=>S.dispose()),e.length=0,t.clear()}}}return f(t,1600,()=>[a()*24-12,a()*16-8,-4-a()*6],72,".52"),{root:t,rand:a,shader:s,mesh:o,sheet:r,brass:l,black:c,glass:h,dial:d,dust:f,star:w,ruled:g,finish:b}}const Ie=`float f=1.7*line(d,39.)+.42*line(d,3.)+.31*line(abs(d)-.73,87.);
  gl_FragColor=vec4(h+.38*L,f*(1.+.38*sq(cos(16.*x-2.*T))));`;function ao({root:t,rand:a,sheet:e,dial:i,mesh:s,glass:o,dust:r,star:n,finish:l}){const c=V(t);c.rotation.set(.16,-.24,-.075);for(const h of[-1,1]){const d=i(c,1.49);d.position.x=h*4.12,d.rotation.y=-$,s(d,new pe(1.48,96),o),n(d,1250),r(c,3600,()=>{const f=a()*10-5,w=a();return[f,h*(1.97+.24*he(3*f+h)+.21*be(5*f)+w*w*1.6),a()*1.6-1.8]},148,".31","mix(h,vec3(.39,.55,1.),smoothstep(2.,3.,abs(P.y)))"),e(c,140,16,`float q=10.*x-5.;
      P=vec3(q,${h}.0*(1.85+1.6*y+.25*sin(q*3.+y)+.15*sin(8.*q+3.*y)),y-1.6);`,"gl_FragColor=vec4(h,(.23+.07*sin(P.x*42.+y*4.))*exp(-4.*y));")}for(const h of[-1,0,1]){const d=h===-1;e(c,320,32,`
    vec2 err=${d?"vec2(0.)":"vec2(A,B)"};
    float a=(x-.5)*(20.+14.*err.x)+4.*err.y, bend=.24*sin(2.*a+err.y*5.+T*.83);
    float env=sin(pi*x), twist=.84*cos(a)+.21*T;
    float w=.12+.48*env, f=pi*d;
    vec2 section=${h===1?"vec2(.73*cos(f),.46*sin(f))":"vec2(d,0.)"};
    P=vec3(8.24*(x-.5),env*(sin(a)+bend),.6*env*cos(a));
    P.yz+=w*mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*section;`,d?"gl_FragColor=vec4(vec3(.64,.87,1.),(1.-L)*(.08+.94*step(.4,fract(x*54.))*line(d,17.)));":h===0?Ie:`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
     float thread=rule(16.*y+1.4*sin(17.*x+T));
     vec3 silk=mix(h,spectrum(.6+.32*edge+.09*sin(11.*x-T)),.29+.17*edge);
     gl_FragColor=vec4(silk,.055+.35*sq(edge)+(.11+.23*edge)*thread+.045*sq(sin(29.*x-T)));`)}return l(["Frequency","Phase"],()=>{})}function so({root:t,sheet:a,dial:e,finish:i}){const s=V(t,0,-.62);s.rotation.x=.44,e(s,3.78,300).rotation.x=-$,a(s,320,1,`float q=2.*pi*x;
    float gain=exp(-(3.4+B*7.)*sq(sin((12.+6.*A)*sin(q))));
    P=vec3(3.65*sin(q),y*(.17+.59*gain),3.65*cos(q));`,`float rule=line(fract(x*160.)-.5,8.);
    gl_FragColor=vec4(h,(.11+.45*rule)*(1.-y)+.26*line(y-1.,24.));`);for(const o of[!1,!0])a(s,240,90,`vec2 err=${o?"vec2(0.)":"vec2(A,B)"};
      float q=(x-.5)*6.8,z=d*2.42*sqrt(max(.08,1.-.082*q*q)),phase=q*(5.+err.x*3.)+.66*sin(z*2.+T*.38);
      float comb=exp(-(3.4+err.y*7.)*sq(sin(phase*.5)));
      float amp=exp(-.23*q*q-.23*z*z);
      P=vec3(q,.08+amp*(.31+2.18*comb)+.035*sin(16.*q+4.*z),z+.057*q*q-.25);`,`float ridge=rule(y*30.), wire=rule(x*96.);
      float fade=smoothstep(0.,.09,min(x,1.-x));
      ${o?"gl_FragColor=vec4(vec3(.61,.85,1.),fade*(1.-L)*step(.3,fract(48.*x))*ridge*.65);":`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
       vec3 tone=mix(h,vec3(.87,.98,1.),smoothstep(.6,2.6,P.y)*(.6+.26*L));
       gl_FragColor=vec4(tone*fade*(.052+.21*sq(edge)+(.97+.41*L)*ridge+.12*wire+.36*line(fract(y*30.+.5)-.5,9.)),1.);`}`,!o);return i(["Peak spacing","Sharpness"],(o,r,n)=>{s.rotation.y=-.25+.09*he(n*.23)})}function bt(t,a,e,i=0){for(const s of[-e,-e+.28]){const o=t.dial(a,.34,60);o.position.x=s,o.rotation.y=$}t.sheet(a,1,1,`P=vec3(mix(-${e.toFixed(2)},${i.toFixed(3)},x),.35*d,0.);`,Ie),t.star(a,1560).position.x=i,t.star(a,840).position.x=-e}function io(t){const{root:a,mesh:e,glass:i,dial:s,sheet:o,star:r,dust:n,rand:l,finish:c}=t,h=V(a,-1.32);h.rotation.set(.21,-.18,.04),bt(t,h,3.08,-.733);const d=V(h),f=new X(1.27,1.27,1.63,3).rotateX(-$);e(d,f,i);for(const g of[-.79,.79]){const b=e(d,new se(1.19,1.26,3,1,$),t.brass);b.position.z=g}ye(d,new Ce(new ft(f),new _e({...Oe,color:12577279})));const w=[-1,1].map(g=>{const b=s(h,.49,80);b.position.set(4.87,g*1.41,-.32),b.rotation.y=-1.11,e(b,new pe(.49,60),i),r(b,1820,".18+L");const p=n(h,1550,v=>{const u=l()**2,m=u*6+v%3*2.094+l()*.74;return[u*be(m),u*he(m),l()*.64]},169,".23");return p.position.set(2.78,g*1.85,-.48),p});for(const g of[!0,!1])for(const b of[-1,0,1])o(h,1,144,`
    float slope=.15*d+.27*A, exitX=(1.27-.733*slope)/(1.73205+slope);
    vec3 hit=vec3(exitX,1.27-1.73205*exitX,.23*${b}.0+.13*d);
    vec3 target=vec3(4.87,1.84*A+d*(1.41+B*1.72),-.32*d*d+.29*${b}.0);
    P=${g?"mix(vec3(-.733,0.,0.),hit,x)":"mix(hit,target,x)"};`,`vec3 band=spectrum(.764*y-.026);
    float ray=rule(y*29.)+.53*rule(y*87.);
    float hot=line(abs(d)-.985,58.)+line(d,52.);
    float flux=${g?".24+.81*line(1.-x,16.)":".094+.23*line(x,7.)+.22*line(1.-x,22.)"};
    gl_FragColor=vec4(mix(band*band,h,.085),(${b?".43":"1."}*flux+.21*ray+.49*hot)*(1.+.41*L));`);return c(["Prism aim","Spread"],(g,b,p)=>{h.rotation.y=-.18+.085*he(.63*p)+.3*g,w.forEach((v,u)=>{v.rotation.z=p*(u?.21:-.25)})})}function no(t){const{root:a,sheet:e,dial:i,mesh:s,glass:o,brass:r,ruled:n,finish:l}=t,c=V(a,-1.75);c.rotation.set(-.17,.24,.04),bt(t,c,2.73);const h=i(c,1.46,180);s(h,new X(1.43,1.43,.14,96).rotateX($),o),e(h,1,1,"P=vec3(2.8*x-1.4,d*1.4,.08);",`float r=length(P.xy), grooves=rule(96.*y)+.35*rule(48.*y);
     vec3 opal=mix(h,spectrum(.8*y+.21*A+rim),.6);
     gl_FragColor=vec4(opal,step(r,1.4)*(.47*grooves+.16*rule(9.*r)+.32*line(r-1.32,38.)));`);const d=V(c);for(const f of[4.93,5.12])s(d,new He(f,.024,8,144,1.37),r).rotation.z=-.685;for(let f=-8;f<=8;f++){const w=V(d);w.rotation.z=f*.078;const g=n(w,.3,10,.14);g.rotation.z=-$,g.position.x=5;const b=s(w,new X(.038,.017,.38,8),r);b.rotation.z=$,b.position.x=5.13,e(c,48,1,`float order=${f}.0, angle=.27*A+order*(.078+.028*B)+d*.035;
      float r=x*5.;
      P=vec3(r*cos(angle),r*sin(angle),.47*sin(x*pi+order*.24)*sin(pi*x));`,`vec3 band=spectrum(.36+${f}.0*.045+.021*d);
      float comb=.28*rule(4.*d)+.23*rule(x*29.-T*.34)*sq(d);
      gl_FragColor=vec4(mix(band*band,h,.24),(.36+.64*x)*(.16+comb+1.37*line(d,13.)+(.67+L)*line(1.-x,36.)));`)}return l(["Incidence","Groove pitch"],(f,w)=>{h.rotation.set(.18*w,-.97+f*.55,0)},13.5)}function ro({root:t,mesh:a,shader:e,dial:i,dust:s,rand:o,star:r,finish:n}){const l=V(t),c=i(t,3.03,360);c.rotation.set(1.13,.13,-.3),r(l,2170);for(const[h,d]of[.414,-.016,.105].entries()){const f=1.03+h*.51;a(l,new He(f,.46,56,240),e(`
      float q=x*2.*pi,f=y*2.*pi;
      float w=sin(21.*q+sin(7.*f+q*11.))+.55*cos(43.*q-7.*f);
      float gas=.5+.5*sin(9.*f+4.*w+sin(39.*q+3.*w));
      float veins=.5+.5*cos(q*187.+w*8.+sin(13.*f));
      float gain=1.+A*${h-1}.0;
      vec3 ion=spectrum(${d}-B*.146);
      gl_FragColor=vec4(mix(ion,h,.43),gain*(.028+.22*rim*rim+.16*sq(gas))*(.36+.54*veins+.23*L));`,`float q=2.*pi*x,f=2.*pi*y;
      P+=normal*(.083*sin(q*13.+f*4.)+.042*sin(q*38.-f*7.)+.023*cos(q*103.+f*3.));
      P.z+=.23*sin(5.*q)+.14*cos(3.*q+f); P.xy*=1.+.12*A*${h-1}.0;`)),s(l,2800,w=>{const g=Math.floor(w/26)*2.4+o()*.028,b=f+.22+o()**3*.61;return[be(g)*b,he(g)*b,o()*.64-.32]},99,".26+.14*L",`spectrum(${d}-B*.146)`)}return n(["Element mix","Redshift z"],(h,d,f)=>{l.rotation.set(.52+.24*h,.31+.27*d,f*.052),c.rotation.z=.19*f+2*d},10)}function lo({root:t,sheet:a,ruled:e,dial:i,finish:s}){const o=V(t);o.rotation.set(-.21,-.19,.09);for(const r of[-1,1]){const n=i(o,1.22);n.rotation.y=-$,n.position.x=r*4.12,a(o,300,6,`float f=15.*x+T*.38+pi*B,r=${r}.0*(1.+d*.21+.21*A);
      P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,`float bars=step(.16,fract(83.*x))*step(.15,fract(31.*x));
      gl_FragColor=vec4(mix(spectrum(.74-.74*x+.1*B),h,.34),.41*bars+.9*line(abs(d)-.91,28.)+.21+.31*rule(6.*d));`)}a(o,280,18,`float f=15.*x+T*.38+pi*B,r=d*(1.+.21*A);
    P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,"gl_FragColor=vec4(mix(h,spectrum(.74-.74*x+.1*B),.41),.046+.24*rule(94.*x)+.18*rule(11.*y)+.42*line(d,18.));"),e(o,8.24,200,.23).position.y=-1.78;for(const r of[!1,!0])for(const n of[.096,.148,.233,.249,.393,.485,.502,.654,.715,.84,.858,.912])a(o,1,1,`float u=${n}${r?"":"+.119*B+.072*A*sin(23.*"+n+")"};
        float f=u*15.+T*.38${r?"":"+pi*B"},r=(2.*x-1.)*${r?"1.":"(1.+.21*A)"};
        P=vec3(8.24*u-4.12+.071*d,r*cos(f),r*sin(f));`,r?"gl_FragColor=vec4(h,(1.-L)*step(.45,fract(x*17.))*line(d,4.));":`gl_FragColor=vec4(mix(spectrum(.74-.74*${n}),vec3(1.),.24+.54*L),(1.6+A*cos(23.*${n}))*line(d,5.));`);return s(["Line strength","Doppler shift"],()=>{})}function co({root:t,mesh:a,glass:e,brass:i,black:s,shader:o,dial:r,ruled:n,sheet:l,star:c,finish:h}){const d=V(t,0,.13);d.rotation.set(-.81,.02,-.68),a(d,new X(3.92,3.84,.22,128).rotateX($),o(`
    vec2 grid=fract(P.xy*3.6+.5)-.5;
    float r=length(grid);
    gl_FragColor=vec4(vec3(.05,.074,.098)*smoothstep(.056,.114,r)+h*(.06*line(r-.11,42.)+.095*line(length(P.xy)-3.79,18.)),1.);`,"",!0)).position.z=-.63,r(d,3.9,300).position.z=-.55;const f=[0,$].map(p=>{const v=V(d);v.rotation.z=p;for(const M of[-1,1]){const x=a(v,new X(.053,.053,3.46,20),i);x.rotation.z=$,x.position.set(1.86,M*.26,-.4)}n(v,3,80,.16).position.set(1.91,.39,-.48);const u=V(v),m=r(u,.42,60);m.rotation.y=-$,a(m,new X(.416,.416,.19,64).rotateX($),i).position.z=-.1,a(u,new X(.51,.51,.19,36).rotateX($),s).position.z=-.365,c(u,820).position.x=-.06;const y=V(v);return a(y,new X(.018,.018,1,12).rotateZ($).translate(.5,0,0),o("gl_FragColor=vec4(h+vec3(.4),1.);")),l(y,1,1,"P=vec3(x,d*.18,0.);",Ie),{cart:u,laser:y}}),w=new ze(.83,.83,.83);a(d,w,e),a(d,new F(1.16,.83).rotateX($).rotateZ(re/4),o(`
    gl_FragColor=vec4(mix(h,spectrum(.41+.23*x),.63),.19+.41*rule(x*21.)+.51*line(d,6.));`)),c(d,1470),ye(d,new Ce(new ft(w),new _e({color:12839935})));const g=r(d,.19,40);g.position.x=-2.31,g.rotation.y=$;const b=r(d,.94);b.position.y=-2.31,b.rotation.x=.55,a(b,new pe(.94,90),o(`
    float r=length(P.xy), phase=r*r*69.+(A-B)*31.;
    float airy=1./(1.+(9.+23.*L)*sq(sin(.5*phase)));
    gl_FragColor=vec4(vec3(.016,.03,.051)+h*(.09+.31*sq(cos(.5*phase))+airy*(.84+.81*L))+.31*airy,1.);`,"",!0));for(const p of[re,-$]){const v=V(d);v.rotation.z=p,l(v,1,1,"P=vec3(2.31*x,d*.13,0.);",Ie),c(v,990).position.x=2.31}return h(["Mirror X","Mirror Y"],(p,v)=>{f.forEach(({cart:u,laser:m},y)=>{u.position.x=m.scale.x=2.38+1.65*(y?v:p)})},12,[.5,.5],(p,v)=>xt(-27*(p-v)**2))}function ho({root:t,sheet:a,dial:e,mesh:i,brass:s,star:o,finish:r}){const n=V(t,0,.28);n.rotation.x=-.99,e(n,3.78,360),Te(n,3.68,.067,s);const l=[-1,1].map(c=>{const h=V(n,2.98*c);return i(h,new X(.13,.045,.55,24).rotateX($),s).position.z=.29,Te(h,.245,.031,s),o(h,1290),h});return a(n,256,150,`
    vec2 p=3.78*y*vec2(cos(2.*pi*x),sin(2.*pi*x));
    float l=length(p+vec2(2.98,0.)),r=length(p-vec2(2.98,0.));
    float z=sin(l*(14.+A*6.)-T*3.+A*5.)+sin(r*(14.+B*6.)-T*3.+B*5.);
    P=vec3(p,mix(.07*z,.11*cos(y*57.),L));`,`vec3 slope=unit(cross(dFdx(V),dFdy(V))), ray=reflect(-v,slope);
    float caustic=line(ray.x+.31*ray.y,8.)+.7*line(ray.y-.27,14.);
    float ridge=line(P.z-.108,110.)+.32*line(P.z+.109,106.);
    float fringe=rule(9.*y+.37*(A-B)+.46*P.z);
    vec3 sky=mix(vec3(.026,.046,.071),vec3(.18,.28,.37),sq(ray.z));
    gl_FragColor=vec4(sky+h*(caustic*.46+.23*fringe+ridge*(.2+.67*L))+.31*sq(caustic),1.);`,!0),r(["Left drive","Right drive"],(c,h,d,f)=>{l.forEach((w,g)=>{w.position.z=.07+.066*(1-f)*he(d*3-(g?h:c)*5)})},11,[.5,.5])}function yt({dust:t,rand:a},e){for(const[i,s]of[[1080,98],[69,320],[12,1510]])t(e,i,()=>{const o=a()**.67,r=a()*2*re;return[o*3.8*be(r),o*2.15*he(r),a()-.5]},s,".015+1.55*L*L","mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))")}function po(t){const{root:a,sheet:e,mesh:i,glass:s,dial:o,brass:r,finish:n}=t,l=V(a);l.rotation.set(.16,-.43,-.13),yt(t,V(a,0,0,-1.88));const c=[-1,1].map(h=>{const d=o(l,1.77,180);return d.position.x=h*3.04,i(d,new X(1.74,1.74,.41,12).rotateX($),s),i(d,new X(.028,.028,3.54,12),r).position.z=.21,e(d,1,1,"P=vec3(3.5*x-1.75,1.75*d,.23);",`float r=length(P.xy);
       float split=rule(x*26.)+.6*rule(26.*x+.48+.83*y);
       gl_FragColor=vec4(mix(h,spectrum(.4*x+.37),.39),step(r,1.69)*(.31*split+.42*line(r-1.57,41.)));`),d});for(const h of[0,1,2])e(l,280,12,`
    float inputAngle=pi*(A+.25), outputAngle=pi*(B+.75), turn=outputAngle-inputAngle;
    float theta=${h===2?"outputAngle":"inputAngle"}+${h===1?"pi*.5":"0."};
    float u=${h===2?"1.+x*.25":"x"}, gain=${h===2?"cos(turn)":h?".49":"1."};
    float w=1.24*gain*sin(23.*u-2.*T+${h===1?"1.46":"0."})+.36*d;
    P=vec3(u*6.08-3.04,w*cos(theta),-w*sin(theta));
    P.y+=${h===1?".42":"-.11"}*sin(pi*x);`,`float flux=${h===2?"sq(cos(pi*(A-B-.5)))":"1."};
   gl_FragColor=vec4(${h===1?"vec3(.38,.63,1.)":"h+.14"},flux*(1.6*line(d,18.)+.31*line(d,2.)+.24*rule(y*6.)));`);return n(["Polarizer","Analyzer"],(h,d)=>{c.forEach((f,w)=>f.rotation.set(0,-$,re*(w?d+.75:h+.25),"YXZ"))},11,[.25,.75],(h,d)=>be(re*(h-d))**2)}function mo(t){const{root:a,rand:e,sheet:i,dial:s,dust:o,finish:r}=t,n=V(a);n.rotation.z=.24,yt(t,V(a,0,0,-1.1));const l=s(a,3.46,240);l.rotation.x=-.83,i(l,1,1,"P=vec3(6.88*x-3.44,3.44*d,0.);",`float r=length(P.xy);
     gl_FragColor=vec4(h,step(r,3.42)*(.1*rule(56.*x)+.54*line(r-3.31,55.)+.26*line(P.x,58.)));`);for(const c of[-1,1])t.star(l,1250).position.x=c*3.4;i(n,1,1,"P=vec3(10.*x-5.,3.2*d,-1.7);",`vec2 p=P.xy;
      float plume=exp(-sq(p.x+.6-.32*sin(3.*p.y))*2.)*(1.-smoothstep(.2,1.3,p.y));
      float halo=exp(-.27*sq(p.x)-.62*sq(p.y-.52));
      vec3 sky=mix(vec3(.99,.31,.095),vec3(.11,.46,.91),C);
      gl_FragColor=vec4(sky,(1.-L)*halo*(.86-.75*plume));`);for(let c=0;c<26;c++){const h=(c-12.5)*.153,d=e().toFixed(3);i(n,152,8,`float f=${d},q=9.*x-4.5;
      float curl=sin(1.45*q+f+.23*T)+.31*sin(3.6*q+3.*f+.37*T);
      float bend=exp(-sq(q+.75))*1.17-.61*exp(-sq(q-.47)*3.);
      P=vec3(q+.27*curl,${h.toFixed(3)}+.32*curl+.74*bend+.29*d,(f-.5)*1.4+.37*cos(q+f+d));`,`float hair=sq(sin(37.*y+3.*sin(18.*x)+.5*sin(79.*x)));
      float alpha=sq(cos(pi*(A-B+.5)));
      vec3 tint=mix(h,vec3(.33,.51,.89),${d});
      gl_FragColor=vec4(tint,alpha*sin(pi*x)*(.16*hair+.96*line(d,42.)+.19*line(d,3.))); `)}return o(n,3800,()=>{const c=e()*9-4.5;return[c,.48*he(c*1.4)+(e()-.5)*3.87,e()]},93,".81*(1.-L)"),r(["Filter angle","Field axis"],(c,h)=>{n.rotation.z=.24+re*h,l.rotation.z=re*c},11,[.5,.5],(c,h)=>be(re*(c-h))**2)}function fo(t,a){const e=a==="b";switch(t){case"wave_shaper":return(e?ao:so)(Se());case"light_dispersion":return(e?io:no)(Se());case"spectral_prism":return(e?ro:lo)(Se());case"michelson_fringe":return(e?co:ho)(Se());case"polarization_filter":return(e?po:mo)(Se());default:return null}}const{additive:ct,attach:Ne,casting:wt,ring:le}=Ge,{PI:K,sin:ie,cos:Ke,exp:uo}=Math,Ye=K*2,G=(t,a=0,e=0,i=0)=>Ne(t,new O,a,e,i),Fe=`
  uniform float time,cold,a,b,lock;
  varying vec2 st;
  varying vec3 local,N,V;
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  vec3 accent(){return mix(vec3(1.,.53,.17),vec3(.18,.75,1.),cold);}
  vec3 mint(){return mix(vec3(.27,1.,.69),vec3(.49,1.,.93),cold);}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
  float hash3(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float noise3(vec3 p){
    vec3 i=floor(p),f=fract(p),e=vec3(1,0,0); f=f*f*(3.-2.*f);
    return mix(mix(mix(hash3(i),hash3(i+e),f.x),mix(hash3(i+e.yxz),hash3(i+e+e.yxz),f.x),f.y),
      mix(mix(hash3(i+e.zyx),hash3(i+e+e.zyx),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+1.),f.x),f.y),f.z);
  }
  float cloud(vec3 p){
    float w=noise3(p);
    return .48*w+.28*noise3(p*2.7+w)+.16*noise3(p*7.9+2.*w)+.08*noise3(p*22.);
  }`,vo=`
  float ruling(float x){
    float w=max(.0001,fwidth(x));
    return (1.-smoothstep(.15,.94,abs(fract(x+.5)-.5)/w))*(1.-smoothstep(.32,.84,w));
  }
  float spiral(vec2 q){
    float r=length(q),u=atan(q.y,q.x+.00001)+3.6*log(.19+r);
    float dust=cloud(vec3(q*9.,2.));
    float lanes=exp(-sq(3.2*sin(u+.74*dust)))*smoothstep(.24,.74,dust);
    return (1.-smoothstep(.55,1.,r))*(1.9*exp(-r*11.)+.16*dust+lanes+.9*exp(-sq(r*29.)));
  }`;function go(){const t=new O,a=vt(),e={time:{value:0},cold:{value:0},a:{value:0},b:{value:0},lock:{value:0}};function i(b,p=!1,v="",u=!1){return new I({...p?{}:ct,side:Z,forceSinglePass:!0,uniforms:e,vertexShader:`${Fe} void main(){
        st=uv; vec3 p=position; ${v}
        local=p; N=normalMatrix*normal;
        vec4 mv=${u?"modelViewMatrix[3]+vec4(p.xy*length(modelViewMatrix[0].xyz),0.,0.)":"modelViewMatrix*vec4(p,1.)"};
        V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${Fe} ${vo} void main(){
        vec3 n=unit(N),v=unit(V),h=accent(),m=mint();
        float face=clamp(abs(dot(n,v)),0.,1.),rim=1.-face;
        ${b}
      }`})}function s(b){return i(`vec3 r=reflect(-v,n);
      float strip=line(r.y+.4*r.x-.46,9.)+.8*line(r.x+.68,18.);
      float lobe=pow(abs(dot(unit(vec3(local.xy,0.)),vec3(.84,.54,0.))),9.);
      float brush=.93+.07*sin(length(local.xy)*730.+95.*local.z);
      vec3 alloy=${b?"vec3(.069,.096,.137)":"mix(h,vec3(1.),.21)"};
      gl_FragColor=vec4(alloy*brush*(.22+.27*face+.83*lobe+strip)+.43*strip*strip+.17*h*rim*rim,1.);`,!0)}const o=s(!1),r=s(!0),n=i(`vec3 r=reflect(-v,n),q=refract(-v,n,.662);
    float glare=line(r.y+.32*r.x-.62,17.)+.52*line(r.x+.61,28.);
    float caustic=line(q.x-.24*q.y+.25,17.);
    gl_FragColor=vec4(mix(h,vec3(.39,.75,1.),.65),.027+.48*pow(rim,3.)+.32*glare+.065*caustic);`);function l(b,p,v){return Ne(b,new q(p,v))}function c(b,p,v=0,u=180){const m=G(b,0,0,v),y=Math.min(.18,p*.19);return wt(m,r,12,p-y,p,.074,.022,.009,0,!1),le(m,p+.005,.021,o),le(m,p-y,.015,o),l(m,new se(p-y,p,192),i(`
      float x=(atan(local.y,local.x)/6.2831853+.5)*${u.toFixed(1)};
      float y=(${p.toFixed(5)}-length(local.xy))/${y.toFixed(5)};
      float scale=ruling(x)*step(y,.4)+ruling(x/5.)*step(y,.71)+ruling(x/10.)*step(y,.91);
      gl_FragColor=vec4(mix(h,vec3(1.),.35),.86*scale+.32*line(y-.88,24.));`)).position.z=.05,m}const h=new F;function d(b,p,v="h",u="1."){const m=l(b,h,i(`vec2 q=st-.5; float d=length(q);
      float spike=(line(q.y,290.)+.64*line(q.x,280.)+.44*line(abs(q.x)-abs(q.y),260.)*exp(-d*6.))*exp(-d*6.);
      vec3 glow=mix(${v},vec3(1.),.86*exp(-d*21.));
      gl_FragColor=vec4(glow*(${u}),(1.-smoothstep(.32,.5,d))*(2.5*exp(-sq(49.*d))+.63*exp(-14.*d)+spike));`,!1,"",!0));return m.scale.setScalar(p),m}function f(b,p,v,u,m="mix(accent(),vec3(.65,.83,1.),f)",y=""){const M=new me().setAttribute("position",new Re(Array.from({length:p},(P,S)=>u(S)).flat(),3)),x=Ne(b,new ae(M,new I({...ct,uniforms:e,vertexShader:`${Fe} varying float f; void main(){
        f=hash3(position*1.7+.3); vec3 p=position; ${y} local=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,${v.toFixed(1)}*(.25+.75*f*f)/max(.25,gl_Position.w)); }`,fragmentShader:`${Fe} varying float f; void main(){
        vec2 q=gl_PointCoord-.5; float d=length(q);
        gl_FragColor=vec4(${m},.85*exp(-64.*d*d)+.14*exp(-16.*d*d)); }`})));return y&&(x.frustumCulled=!1),x}function w(b,p,v,u,m=""){const y=G(b,0,0,u);l(y,new F(p,v),i(`
      vec2 q=2.*st-1.,e=1.-abs(q);
      float edge=min(e.x,e.y), grid=ruling(st.x*10.)+ruling(st.y*8.);
      float ticks=ruling(st.x*100.)*step(e.y,.046)+ruling(st.y*80.)*step(e.x,.036);
      vec3 col=mix(vec3(.33,.68,1.),h,.31)*(.034+.09*rim+.046*grid+.72*ticks+
        .76*line(edge,165.)+.24*line(edge-.027,185.)+.06*line(q.x+.34*q.y-.67,6.));
      ${m}
      gl_FragColor=vec4(col,1.);`));const M=new ze(p*.084,.065,.093);for(const x of[-1,1])for(const P of[-1,1])l(y,M,o).position.set(x*p*.46,P*v*.5,0);return y}f(t,2200,55,()=>[(a()-.5)*24,(a()-.5)*15,-4-a()*7]);function g(b,p,v,u,m){e.time.value=b,e.a.value=p,e.b.value=v,e.lock.value=u,e.cold.value=m}return{root:t,rand:a,brass:o,obsidian:r,glass:n,shader:i,mesh:l,dial:c,halo:d,dust:f,plate:w,frame:g}}function Mt(t,a){const e=G(t.root),i=G(e),{rand:s}=t;if(a){t.mesh(e,new te(1.94,80,56),t.glass);for(let l=0;l<6;l++)le(e,1.94,.006,t.brass).rotation.y=l*K/6;t.dial(e,2.77,0,240).rotation.y=.32,t.dial(e,2.22).rotation.set(1.24,.45,-.22)}else{e.scale.setScalar(.9);const l=1.83,c=new ze(2*l,2*l,2*l);t.mesh(e,c,t.shader(`vec2 q=min(st,1.-st);
      float e=min(q.x,q.y),frost=hash3(floor(local*186.));
      gl_FragColor=vec4(mix(h,vec3(.39,.8,1.),.67),(.02+.19*rim*rim+.39*line(e,55.))*(.55+.58*frost)
        +.73*line(e,440.)+.37*line(e-.024,320.)+.58*step(e,.018)*(ruling(st.x*80.)+ruling(st.y*80.)));`));const h=new ze(.49,.105,.11),d=new ut(.143,1);for(const f of[-1,1])for(const w of[-1,1])for(const g of[-1,1]){const b=G(e,f*l,w*l,g*l);t.mesh(b,d,t.brass),t.mesh(b,h,t.brass).position.x=-.24*f;const p=t.mesh(b,h,t.brass);p.rotation.z=K/2,p.position.y=-.24*w;const v=t.mesh(b,h,t.brass);v.rotation.y=K/2,v.position.z=-.24*g}}const o=a?t.dial(e,2.49,0,220):null;t.mesh(i,new F(4.5,4.5),t.shader(`
    vec2 q=st*2.-1.; float w=cloud(vec3(q*4.,1.+.04*time));
    float neb=exp(-sq((q.y-.53*q.x+w-.48)*3.))*(1.-smoothstep(.42,.98,length(q)));
    gl_FragColor=vec4(mix(vec3(.23,.39,1.),h,w*w),neb*(.22+.65*smoothstep(.35,.8,w)));`)).position.z=-.44,t.dust(i,620,69,()=>{const l=s()*2-1;return[1.52*l,.7*l+(s()-.5)*1.6,s()*1.64-.82]});const r=[[-1.42,.51,-.26],[-.87,1.15,.42],[-.17,.43,-.68],[.96,.89,.53],[1.35,-.18,-.34],[.24,-.82,.68],[-.66,-.41,.2]].map(l=>new D(...l)),n=t.shader("gl_FragColor=vec4(mix(h,m,lock),.43+.32*lock);");return r.forEach((l,c)=>{t.halo(i,c%3?1.28:2.15,"mix(h,m,lock)","1.65").position.copy(l),t.mesh(i,new ce(new Ze(l,r[(c+1)%r.length]),1,.011,6),n)}),(l,c,h)=>{e.rotation.set((a?-.16:.29)+h*1.14,(a?.21:-.48)+c*1.63+.057*ie(l*.4),-.09),o&&o.rotation.set(.33+h,1.16+.22*ie(l*.24)+c,l*.12)}}const xo=t=>Mt(t,!1),bo=t=>Mt(t,!0),yo=`float d=st.y-.5;
  gl_FragColor=vec4(mix(h,m,lock)+.26,(.36*line(d,6.)+1.6*line(d,37.))*(1.+.62*line(st.x-fract(time*.21),21.)));`;function wo(t){const a=G(t.root);a.scale.setScalar(.9);for(let i=0;i<4;i++){const s=i/3,o=t.plate(a,3.92,3.1,s*5.4-2.7,`
      col+=.56*vec3(.5,.71,1.)*spiral((q+vec2(.45,-.49))*vec2(2.7,3.8))
          +.49*h*spiral((q-vec2(.48,-.44))*vec2(3.2,5.));`);t.dust(o,220,49,()=>[(t.rand()-.5)*3.8,(t.rand()-.5)*3,0]);const r=G(o,s*2.35-1.17,-.74+1.28*s+.71*ie(K*s));t.halo(r,1.42,"mix(h,m,lock)","1.6"),i===3&&t.dial(r,.38,0,50)}const e=t.mesh(a,new F(1,1,128,1),t.shader(yo,!1,`
    float s=st.x; p=vec3(s*(2.35+1.6*b)-1.17,-.74+1.28*s+(.71+1.7*a)*sin(3.141593*s)+p.y*.32,s*5.4-2.7);`));return e.frustumCulled=!1,i=>{a.rotation.set(.31,.88+.043*ie(i*.35),-.13)}}function Mo(t){const a=G(t.root);t.dial(a,2.74,-.86,220).rotation.y=-.75;const e=t.shader(`float pulse=line(fract(st.x*2.7-time*.23)-.5,12.);
    gl_FragColor=vec4(mix(vec3(.21,.56,1.),h,st.x),(.12+.61*rim*rim+.55*pulse)*sin(3.14159*st.x));`);for(let l=-5;l<=5;l++){if(!l)continue;const c=new We(Array.from({length:18},(h,d)=>{const f=d/17;return new D(f*9-4.5,l*.42+.61*ie(5*f+l*.37)+.19*Ke(11*f+l),-.6+.75*ie(4*f+l))}));t.mesh(a,new ce(c,100,.033+.04*t.rand(),10),e)}const i=new We([[-4,-1,-.1],[-1.7,.36,.19],[.62,.94,.33],[3.3,.16,.55]].map(l=>new D(...l)));t.mesh(a,new ce(i,96,.023,8),t.shader("gl_FragColor=vec4(h+.4,.93);"));const s=t.halo(a,2.6,"h","1.7"),o=G(a),r=t.mesh(o,new De(.92,2.4,64,1,!0),t.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.046+.53*rim*rim+.24*line(fract(st.y*7.+time*.42)-.5,13.));`));r.position.x=-1.2,r.rotation.z=-K/2;const n=t.dial(o,.98,0,100);return n.position.x=-2.4,n.rotation.y=K/2,t.halo(o,1.8,"m"),(l,c,h)=>{i.getPoint(l*.16%1,s.position),o.position.set(3.3+c*2,.16+h*2,.55),o.rotation.set(0,-.16,-.37)}}function So(t){const a=G(t.root,0,-.11);a.rotation.x=.55,a.scale.setScalar(.94),t.dial(a,2.98,0,240);const e=new xe(Array.from({length:17},(c,h)=>new R(h/29,(h/29)**2*.81)),64),i=new De(.48,1,56,1,!0).translate(0,.5,0),s=t.shader(`float wave=line(fract(st.y*5.-time*.84)-.5,9.);
    gl_FragColor=vec4(mix(h,m,lock*.58),.054+.2*rim*rim+.24*wave+.34*pow(st.y,7.));`),o=Array.from({length:6},(c,h)=>{const d=h*K/3,f=G(a,2.67*Ke(d),2.67*ie(d));t.mesh(f,e,t.brass);const w=le(f,.55,.027,t.obsidian);w.rotation.x=K/2,w.position.y=.247;for(let g=0;g<3;g++){const b=G(f);b.rotation.y=g*Ye/3;const p=new Ze(new D(.5,.21,0),new D(0,.64,0));t.mesh(b,new ce(p,1,.016,7),t.brass)}return t.mesh(f,new X(.061,.08,.17,16),t.obsidian).position.y=.63,t.halo(f,.7,"h").position.y=.72,{mount:f,beam:t.mesh(f,i,s)}}),r=t.halo(a,3,"mix(h,m,lock)","1.65"),n=new D(0,1,0),l=n.clone();return(c,h,d)=>{a.rotation.z=c*.068,r.position.set(h*2.2,d*2,1.53),o.forEach(({mount:f,beam:w})=>{l.subVectors(r.position,f.position),w.scale.y=l.length(),f.quaternion.setFromUnitVectors(n,l.normalize())})}}function Po(t){const a=G(t.root);return a.position.y=-.61,t.dial(a,3.16,0,240).rotation.x=-K/2,t.mesh(a,new te(2.95,96,56,0,Ye,0,K/2),t.shader(`
    vec3 dir=unit(local),target=unit(vec3(.26,.65,.56)),q=dir-target;
    float x=17.*q.x+a*19.,y=17.*dot(q,vec3(-.5,0,.866))+b*19.;
    float wave=(cos(x)+cos(y)+cos(x+y))/3.,gain=sq(.5+.5*wave);
    float spot=exp(-24.*dot(q,q)),grid=ruling(st.x*36.)+ruling(st.y*12.);
    float fringe=line(wave-.46,18.)*(.6+.4*sin(time*2.+q.y*24.));
    vec3 col=mix(vec3(.17,.48,1.),h,gain);
    gl_FragColor=vec4(col*(.045+.39*gain*gain+.27*fringe+.19*grid+.4*rim*rim)+m*spot*(.4+gain),1.);`)),t.halo(a,2.4,"m").position.set(.26,.65,.56).setLength(2.97),e=>{a.rotation.set(.39,.12*ie(e*.28),0)}}function To(t){const a=G(t.root);t.dial(a,2.92,-.2,240),t.mesh(a,new pe(3.21,128),t.shader(`
    float r=length(local.xy),d=max(0.,r-.79);
    vec2 dir=local.xy/max(.001,r);
    vec3 stream=vec3(dir*9.,r*.47-time*.064);
    float wind=cloud(stream),wisps=noise3(vec3(dir*134.,wind*4.+r));
    float rays=pow(wind+.27*wisps,4.)*6.+.34*wisps;
    float veil=(.32+rays)*exp(-1.68*d)+1.55*exp(-9.*d)+1.42*line(r-.82,64.);
    vec3 light=mix(h,vec3(1.,.96,.89),exp(-5.*d));
    gl_FragColor=vec4(light*veil*(1.-smoothstep(2.4,3.2,r))*(1.4-.54*lock),1.);`));const e=G(a,0,0,.26);t.mesh(e,new X(.81,.85,.11,128),t.obsidian).rotation.x=K/2,le(e,.813,.016,t.brass).position.z=.056,le(e,.746,.008,t.obsidian).position.z=.06,t.halo(e,3.5,"mix(h,vec3(1.),.43)","1.9-.83*lock").position.set(.626,.53,.092);for(let s=0;s<3;s++){const o=G(e);o.rotation.z=s*Ye/3-.17,t.mesh(o,new ze(2.14,.033,.036),t.obsidian).position.x=1.84}const i=[1.32,1.96,2.52].map((s,o)=>{const r=G(a,0,0,.06);return le(r,s,.007,t.shader("gl_FragColor=vec4(m,.23*lock);")),t.halo(r,1.27,"m","1.75*lock*lock").position.x=s,{orbit:r,i:o}});return(s,o,r)=>{e.position.set(o*2.35,r*2.35,.26),i.forEach(({orbit:n,i:l})=>{n.rotation.z=.4+l*2.24+s*(.24-.061*l)})}}function _o(t){const a=G(t.root),{rand:e}=t;a.scale.setScalar(.91),t.dial(a,3.72,0,300),t.halo(a,6.3,"mix(h,vec3(1.,.81,.49),.31)","2.1-.65*lock").position.x=-.35,t.dust(a,16800,57,s=>{const o=e()*Ye,r=s%7,n=e()+e()-1,l=r<4?2.66+n*.32:r<6?3.17+n*.14:1.79+n*.45;return[l*Ke(o),l*ie(o)*.94,(e()-.5)*.24]},"mix(accent(),vec3(.62,.85,1.),f*f)*.68"),t.mesh(a,new se(1,3.54,160),t.shader(`
    float r=length(local.xy*vec2(1.,1.064)),w=cloud(local*3.);
    float belts=.47*line(r-2.66,4.)+.24*line(r-3.17,11.)+.13*line(r-1.79,4.);
    gl_FragColor=vec4(h,belts*(.58+w)*(.78+.22*sin(r*82.+w*6.)));`));const i=G(a);return t.halo(i,1.85,"m","1.+lock").position.set(2.2,0,.16),le(i,.14,.012,t.brass).position.set(2.2,0,.16),(s,o,r)=>{a.rotation.set(.95+r*.83,.21,-.33+o*1.52,"ZXY"),i.rotation.z=.34+s*.21}}function Co(t){const a=G(t.root);a.rotation.set(.19,-.24,.15),t.dial(a,2.79,.08,240),wt(a,t.brass,12,2.34,2.59,.094,.035,.017,0,!1),le(a,2.3,.047,t.obsidian),t.mesh(a,new pe(2.4,128),t.shader(`
    vec2 q=local.xy*vec2(.52,.63); float r=length(q);
    gl_FragColor=vec4(mix(h+.24,vec3(.34,.58,1.),smoothstep(.06,.68,r))*spiral(q)*1.8,1.);`)).position.z=-.29,t.halo(a,2.55,"h","1.5").position.z=-.21;const e=new F(1,1,16,40),i=t.shader(`float bevel=min(st.x,1.-st.x),edge=min(bevel,st.y);
    float grain=.93+.07*sin(845.*length(local.xy)+17.*st.x);
    float polish=line(st.x-.72+.38*st.y,6.)+.4*line(st.y-.1,7.);
    vec3 slate=vec3(.063,.093,.14)*(.53+st.x+polish);
    vec3 trim=mix(h,vec3(1.),.23)*(.46+.49*polish)*smoothstep(.84,.99,st.x);
    gl_FragColor=vec4(grain*(slate+trim)+h*(.56*line(st.y,82.)+.31*line(edge,76.)),1.);`,!0,`
      float aperture=clamp(1.38+1.53*a+.29*lock,.26,2.03);
      float ang=st.x*.52359878+.8*st.y-.19*st.y*st.y-.42*a;
      float r=mix(aperture,2.36,st.y);
      p=vec3(r*cos(ang),r*sin(ang),.015+.043*st.x);`),s=new X(.046,.046,.09,18);for(let o=0;o<12;o++){const r=G(a);r.rotation.z=(o+.5)*K/6,t.mesh(r,e,i).frustumCulled=!1;const n=t.mesh(r,s,t.obsidian);n.rotation.x=K/2,n.position.x=2.46}return t.dust(a,590,86,()=>[(t.rand()-.5)*4.4,t.rand()*5,t.rand()*1.34+.1],"mix(accent(),mint(),f)*smoothstep(0.,.6,2.45-length(local.xy))","p.y=mod(p.y-time*(.57+f)+b,5.)-2.5;"),(o,r)=>{a.rotation.z=.15+r*.42+.024*ie(o*.4)}}function zo(t){const a=G(t.root);a.scale.setScalar(.81),a.position.y=-.29;const e=Array.from({length:5},(i,s)=>{const o=t.plate(a,3.65,3.16,0,`
      col+=mix(h,vec3(.45,.7,1.),length(q)*.72)*spiral(q*vec2(1.,1.19))*1.28;
      ${s===2?`float ray=q.y-.6*q.x+.17;
        col+=vec3(1.,.067,.14)*(.096+1.9*line(ray,124.)+.5*line(ray,15.)+.67*line(edge,52.));`:""}`);return t.halo(o,1.42,s===2?"vec3(1.,.12,.21)":"h"),t.dust(o,180,51,()=>[(t.rand()-.5)*3.58,(t.rand()-.5)*3.1,0]),o});return(i,s,o,r)=>{a.rotation.set(.34,.81+.04*ie(i*.32),-.09),e.forEach((n,l)=>{const c=l===2?Math.max(0,.64-o)+.34*r:0;n.position.set((l-2)*s*.79,c*1.91,(l-2)*(1.12-.43*r)),n.rotation.z=c*.38})}}const Ao=new Map([["constellation_recall",[["Viewing Azimuth","Depth Focus",.58,.46,xo],["Meridian Yaw","Ecliptic Tilt",.44,.64,bo]]],["blink_spotter",[["Curvature Fit","Target Aim",.64,.5,wo],["Intercept X","Intercept Y",.42,.58,Mo]]],["radio_triangulation",[["Array Azimuth","Beam Elevation",.62,.48,So],["Phase Delay A","Phase Delay B",.52,.6,Po]]],["coronagraph_mask",[["Occulter X","Occulter Y",.5,.5,To],["Null Phase","Disk Tilt",.6,.44,_o]]],["exposure_stacker",[["Shutter Aperture","Sigma Clip",.66,.52,Co],["Stack Align","Eject Bad Frame",.54,.22,zo]]]]);function Lo(t,a){return Qe(Ao.get(t)?.[a==="b"?0:1],.35)}function Qe(t,a){if(!t)return null;const[e,i,s,o,r]=t,n=go(),l=r(n);return{root:n.root,cameraPos:[0,a,8.8],cameraLookAt:[0,0,0],fov:40,tuneLabel:e,tuneBLabel:i,update(c){const h=c.tune01-s,d=c.tuneB01-o,f=c.reducedMotion?0:c.t,w=uo(-14*(h*h+d*d));return n.frame(f,h,d,w,1-we.smoothstep(c.warmth01,.22,.9)),n.root.rotation.set(-c.pointerY*.05,c.pointerX*.08,0),l(f,h,d,w),w},dispose(){const c=new Set([n.brass,n.obsidian,n.glass]);n.root.traverse(h=>{(h instanceof q||h instanceof ae||h instanceof $e)&&(c.add(h.geometry),Array.isArray(h.material)?h.material.forEach(d=>c.add(d)):c.add(h.material))}),c.forEach(h=>h.dispose()),n.root.clear()}}}const{attach:St,casting:Ee,ring:J}=Ge,{PI:j,sin:k,cos:ee}=Math,fe=j*2,de=(t,a)=>Array.from({length:t},(e,i)=>a(i)),L=(t,a=0,e=0,i=0)=>St(t,new O,a,e,i);function Fo(t){const{mesh:a,shader:e,halo:i}=t;let s;function o(l,c,h){const d=a(l,s??=new te(1,64,40),h);return d.scale.setScalar(c),d}function r(l,c,h=!1){const d=L(l),f=h?"vec3(.39,.73,1.)":"h";return o(d,c,e(`vec3 q=local*5.+time*.13; float s=noise3(q+noise3(q*1.7));
      float cell=cloud(6.*q+2.*s), heat=.61*s+.83*cell+.21*noise3(q*22.);
      vec3 fire=mix(${f}*vec3(.54,.24,.14),${f},smoothstep(.41,.89,heat));
      fire+=vec3(1.,.94,.83)*smoothstep(.82,1.17,heat);
      gl_FragColor=vec4(fire*(.42+.73*sqrt(face))+.52*pow(rim,3.)*${f},1.);`,!0)),a(d,new F(2,2),e(`vec2 q=local.xy;
      float d=length(q),u=atan(q.y,q.x+.00001),e=abs(d-.4);
      float plume=cloud(vec3(q/max(.01,d)*9.,d*5.-time*.31));
      float rays=sq(sin(53.*u+plume*5.))+.5*sq(sin(127.*u));
      gl_FragColor=vec4(${f},(.29+sq(plume)*rays*1.93)*line(e,14.)+.68*line(e,76.));`,!1,"",!0)).scale.setScalar(c*2.5),i(d,1.15+c*7.6,f,"1.46"),d}function n(l,c,h=160){const d=a(l,new F(1,1,h,1),e(`float d=abs(st.y-.5);
      float wake=line(st.x-fract(.23*time),27.);
      gl_FragColor=vec4(h+.32,(.46*exp(-6.*d)+1.7*exp(-28.*d))*(.81+.42*lock+.54*wake));`));d.frustumCulled=!1;const f=d.geometry.attributes.position;return w=>{for(let g=0;g<=h;g++){const{x:b,y:p,z:v}=w(g/h);f.setXYZ(g,b,p+c,v),f.setXYZ(g+h+1,b,p-c,v)}f.needsUpdate=!0}}return{...t,ball:o,star:r,ribbon:n}}function Pt(t,a){const e=L(t.root,0,a?.53:.42);e.rotation.set(-.98,0,a?.14:0,"ZXY");const i=(r,n)=>a?-1.02/Math.hypot(r+.89,n,.43)-.81/Math.hypot(r-1.17,n,.38):-1.32/Math.hypot(r,n,.48),s=new F(1,1,192,112),o=s.attributes.position;for(let r=0;r<o.count;r++){const n=o.getX(r),l=o.getY(r),c=.1+4.1*(l+.5),h=a?n*9:c*ee(n*fe),d=a?l*6.7:c*k(n*fe);o.setXYZ(r,h,d,i(h,d))}return s.computeVertexNormals(),t.mesh(e,s,t.shader(`vec2 q=st*vec2(${a?"42.,32.":"72.,24."});
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`)),{bed:e,potential:i}}function qo(t){const{bed:a}=Pt(t,!1);t.dial(a,4.12,-.35,320),t.mesh(a,new te(1,96,48),t.glass).scale.set(1.73,1.73,.42),t.star(a,.31).position.z=-2.35,t.dust(a,2700,76,()=>{const i=t.rand()**2,s=t.rand()*fe;return[i*ee(s),i*k(s),-2.35+t.rand()*i]});const e=de(3,()=>t.mesh(a,new F(1,1,256,1),t.shader(`
      float d=abs(st.y-.5), caustic=.5+.5*sin(st.x*25.13274+time*.31);
      float focus=exp(-abs(b)*10.), ray=ruling(st.x*140.);
      float l=exp(-d*(7.+focus*58.))*(.48+focus*1.6)+.26*exp(-d*6.);
      gl_FragColor=vec4(h+.31,(l+.17*ray)*mix(.21+.79*smoothstep(.22,.6,caustic),1.,lock));`,!1,`float t=st.x*6.2831853,r=1.38+p.y*.46+a*.39*cos(3.*t)+b*.47*sin(t*2.);
      p=vec3(r*cos(t),r*sin(t),b*.6*cos(t*3.));`)));return(i,s,o,r)=>e.forEach((n,l)=>{n.rotation.z=i*.053+(l-1)*s*4,n.scale.setScalar(1.36+(l-1)*(.57*(1-r)+.32*o)),n.position.z=(l-1)*(.47*(1-r)+o)})}function Bo(t){const a=L(t.root);a.rotation.set(.24,.99,-.17,"ZXY"),t.star(a,.13).position.z=-3.1;const e=de(3,s=>{const o=1.16+s*.29,r=L(a);Ee(r,t.obsidian,16,o,o+.22,.32,.014,.022,0,!1),Ee(r,t.brass,8,o+.02,o+.15,.36,.088,.013,0,!1);for(const l of[-.21,.21])J(r,o,.034,t.brass).position.z=l;t.dial(r,o+.21,.21),t.star(r,.046).position.set(0,o+.2,.22);const n=de(50,l=>{const c=Math.min(l,49-l)/24,h=s===1?c*c:1-c*c;return new R(c*o,(l<25?1:-1)*(.034+.29*h))});if(t.mesh(r,new xe(n,96).rotateX(j/2),t.glass),s===2){const l=n.map(({x:c,y:h},d)=>new R(c,d<25?.45-.07*(c/o)**2:-h+.012));t.mesh(r,new xe(l,96).rotateX(j/2),t.glass),J(r,o,.024,t.brass).position.z=.38}return r}),i=t.dial(a,.84,3.25,100);return t.mesh(i,new pe(.77,90),t.shader(`
    float r=length(local.xy),d=r-abs(b*1.8);
    gl_FragColor=vec4(h+.19,.13*ruling(8.*r)+line(d,54.)+.43*line(d,9.));`)),t.halo(i,2.71,"h",".1+1.6*lock"),t.mesh(a,new F(1,1,96,4),t.shader(`
    float ray=ruling(st.x*18.), shoulder=line(fract(st.x*18.+.5)-.5,13.);
    gl_FragColor=vec4(h+.21,.035+.086*ruling(st.x*72.)+.93*ray+.39*shoulder);`,!1,`float i=st.y*4., phi=st.x*6.2831853+st.y*a*3., rack=1.84+b*1.25;
    float r=i<.5?0.:i<1.5?.86:i<2.5?1.17:i<3.5?.73:b*1.8;
    p=vec3(r*cos(phi),r*sin(phi),i<.5?-3.1:i>3.5?3.25:(i-2.)*rack);`)),(s,o,r)=>{const n=1.84+r*1.25;e.forEach((l,c)=>{l.position.z=(c-1)*n,l.rotation.z=o*(c-1)*5+s*.05})}}function Tt(t,a,e){t.dust(a,16500,63,i=>{const s=t.rand(),o=e*s,r=t.rand()+t.rand()-1,n=j*(i%2)+6.7*Math.log(1+s*2.4)+r*(i%5?.68:4);return[o*ee(n),o*k(n),(t.rand()-.5)*(.09+.24*(1-s)**4)]}),t.mesh(a,new F(2,2),t.shader(`float r=length(local.xy);
    vec2 q=local.xy/max(.0001,r); float angle=6.7*log(1.+r*2.4);
    float lane=dot(q,vec2(-sin(angle),cos(angle)));
    float gas=noise3(vec3(local.xy*15.,time*.04));
    gl_FragColor=vec4(mix(h,vec3(.44,.55,1.),r),
      (1.-smoothstep(.72,1.,r))*(.36*exp(-19.*lane*lane)*gas+.27*exp(-5.*r)));`)).scale.setScalar(e),t.star(a,e*.087)}function ht(t,a){const{bed:e,potential:i}=a?{bed:L(t.root),potential:()=>0}:Pt(t,!0);if(a){e.rotation.set(-1.06,0,.19,"ZXY"),Tt(t,e,4.05);for(const h of[-2.32,1.94]){const d=L(e,h,-.46,.22);t.dust(d,880,97,()=>de(3,()=>.48*(t.rand()+t.rand()-1))),t.ball(d,.51,t.glass)}}else t.star(e,.32).position.set(-.89,0,-2.42),t.star(e,.23,!0).position.set(1.17,0,-2.3);const s=t.star(e,.091),o=t.ribbon(e,.25),r=L(e),n=L(e),l=new D(1,0,0);t.dust(n,485,92,()=>[t.rand(),t.rand()-.5,t.rand()-.5],"mix(accent(),vec3(1.),.53)*(1.-abs(local.x))",`
      float age=fract(position.x+time*1.51);
      p=vec3(-age,position.y*age*.54,position.z*age*.54);`),t.mesh(s,new De(.134,.44,8).rotateZ(-j/2),t.brass),t.halo(s,2.87,"h","1.8"),r.rotation.set(.36,-.72,0),t.dial(r,.5,0,50),J(r,.31,.024,t.shader("gl_FragColor=vec4(mix(h,m,lock),1.);")),t.mesh(r,new pe(.39,64),t.glass);const c=new D;return(h,d,f,w)=>{const g=u=>{const m=7.6*(u-.5),y=-1.54+2.95*u+3.5*d*u+(a?0:1.34*k(fe*u));return c.set(m,y,i(m,y)+.16+(a?1.97:.17)*k(j*u)+f*u*2.48)},b=(.42+h*(.16+.14*f))%1,p=b-.043*k(fe*b);o(g),s.position.copy(g(p)),n.position.copy(s.position);const v=g(p+.001).sub(s.position).normalize();n.quaternion.setFromUnitVectors(l,v),s.quaternion.copy(n.quaternion),n.scale.setScalar(.32+1.37*Math.exp(-64*(p-.5)**2)),r.position.set(3.8,1.41,i(3.8,1.41)+.16),r.rotation.z=h*.54,r.scale.setScalar(1+w*.14)}}function dt(t,a){const e=L(t.root,0,a?0:.46),i=t.star(e,a?.79:1.77),s=de(2,n=>{const l=2.43+.82*n,c=L(e),h=L(c);if(t.ball(h,1,t.shader(`float band=noise3(local*vec3(4.,4.,19.)+time*.09);
      gl_FragColor=vec4(vec3(.008,.015,.035)+h*(.057*band+.63*pow(rim,4.)),1.);`,!0)),n||(t.mesh(h,new se(1.21,2.13,144),t.shader(`
      float r=length(local.xy);
      float dust=.41+.28*sin(r*43.)+.14*sin(r*91.);
      if (abs(r-1.74)<.047) discard;
      gl_FragColor=vec4(mix(h,vec3(1.),.29)*dust,1.);`)).rotation.x=.55),a){J(c,l,.033,t.brass),J(c,l-.11,.069,t.glass),t.dial(c,l+.14);for(const d of[-1,1])t.star(c,.051).position.x=d*l}else J(c,l,.009,t.glass);return{radius:l,world:h,track:c,tilt:.17-.32*n,size:n?.68:1,offset:(n?-1:1)*(a?Math.asin(.54/l):.32),period:(l/2.43)**1.5}});if(a){e.scale.setScalar(.85);const n=L(e);n.rotation.set(-.83,.31,-.52),Ee(n,t.brass,12,3.55,3.64,.082,.049,.016,0,!1),t.dial(n,3.52);for(const l of[-.54,.54])t.star(e,.043,!0).position.set(l,0,.85)}if(!a){const n=t.plate(t.root,7.76,1.37,.21,`
      col+=h*(.3*line(q.x,95.)+.24*line(q.y-.51,42.));`);n.position.y=-2.18}const o=a?null:t.ribbon(t.root,.124,384),r=new D;return(n,l,c)=>{i.rotation.y=n*.084;const h=.45/(1+.85*l),d=n*h+l*3.5,f=.225+c*.235;s.forEach(({radius:w,world:g,track:b,tilt:p,period:v,offset:u,size:m},y)=>{b.rotation.set(j/2+(a?1.93*c:p),0,y?-.16:.08,"ZXY");const M=d/v+u;g.position.set(w*k(M),w*ee(M),0),g.scale.setScalar(f*m)}),o?.(w=>{let g=0;for(const{radius:b,tilt:p,period:v,offset:u,size:m}of s){const y=(d+(w-.5)*40*h)/v+u;if(ee(y)<=0)continue;const M=b*Math.hypot(k(y),ee(y)*k(p)),x=f*m,P=1-we.smoothstep(M,1.77-x,1.77+x),S=m===1?.35*(1-we.smoothstep(M,1.77-2*x,1.77+2*x)):0;g+=(P+S)*x*x*(.48+.52*Math.sqrt(Math.max(0,1-(M/1.77)**2)))}return r.set(7.5*(w-.5),-1.83-.89*(1-Math.exp(-8*g)),.25)})}}function Ro(t){const a=L(t.root,0,.32);a.rotation.x=-.72,t.dial(a,3.29);const e=L(a),i=t.star(e,.78),s=t.star(e,.36,!0),o=L(t.root,0,.32,.45);J(e,.11,.018,t.brass),J(o,.18,.023,t.brass);for(const c of[0,j/2])t.mesh(o,new X(.013,.013,.68),t.brass).rotation.z=c;const r=t.mesh(e,new F(1,1,160,80),t.shader(`
    vec3 normalView=unit(cross(dFdx(V),dFdy(V)));
    float edge=1.-min(1.,abs(dot(normalView,unit(V))));
    float filament=pow(.5+.5*cos(st.y*94.24778+st.x*16.-time*2.),6.);
    gl_FragColor=vec4(mix(h,vec3(.32,.68,1.),st.x),.048+.74*edge*edge+.23*filament);`,!1,`float x=p.x*2.,r=sqrt(max(0.,1.-x*x))*(.12+1.62*abs(x))*(1.-x*.32);
    p=vec3(x*2.,r*cos(st.y*6.2831853),r*sin(st.y*6.2831853));`)),n=t.mesh(e,new F(1,1,144,40),t.shader(`
    float x=st.x,u=st.y*6.2831853, wind=5.*u-29.*x+time*4.;
    float knot=pow(.5+.5*cos(wind+sin(11.*x-time)),6.);
    float core=line(x-.51,5.);
    gl_FragColor=vec4(mix(h,vec3(.34,.67,1.),smoothstep(.34,.91,x))+.21,.13+.47*knot+.19*core);`,!1,`float x=st.x,u=st.y*6.2831853, r=.069+.13*sq(2.*x-1.);
    p=vec3(x,r*cos(u)+.25*sin(6.2831853*x)*x,r*sin(u)+.09);`));t.dust(n,1300,53,()=>[t.rand(),t.rand()-.5,t.rand()-.5],"mix(accent(),vec3(.46,.79,1.),local.x)",`
    float x=fract(position.x+time*.38), angle=x*17.+time;
    p=vec3(x,.26*sin(6.2831853*x)*x+.12*cos(angle),.12*sin(angle)+.09);
    p.yz+=.18*position.yz;`);const l=L(e);return l.rotation.x=.27,t.dust(l,2600,57,()=>{const c=t.rand()*fe,h=.41+t.rand()*.39;return[h*ee(c),h*k(c),t.rand()*.08]}),(c,h,d)=>{const f=2.77+h*1.36,w=.61+d*.81,g=-f*w/(1+w),b=f+g;e.position.set(h*.84,d*1.13,0),e.rotation.z=c*.38+.24,n.position.x=g,n.scale.x=f,i.position.x=g,s.position.x=l.position.x=b,l.rotation.z=c*1.34,s.scale.setScalar(Math.cbrt(w/.61)),r.scale.x=f/2.52,r.position.x=g+.58*f}}function Wo(t){const a=L(t.root,0,-1.41);a.rotation.x=-1.39,t.dial(a,3.13,.1,360),Ee(a,t.obsidian,12,2.81,3.23,.14,.02,.014,0,!1);for(const o of[2.78,3.23])J(a,o,.038,t.brass);const e=L(t.root,0,1.27),i=L(t.root,0,1.27,.18);t.dial(i,.54,0,60),t.ball(i,.18,t.brass),t.mesh(t.root,new X(.044,.24,2.81),t.brass).position.y=-.1;for(const o of[-.081,.081]){const r=t.mesh(e,new X(.032,.032,6.32),t.brass);r.rotation.z=j/2,r.position.y=o}const s=[-1,1].map(o=>{const r=L(e),n=L(r,0,-1.58);return t.ball(r,.127,t.brass),t.mesh(r,new X(.014,.014,1.58),t.brass).position.y=-.79,t.dial(n,.86,0,90),t.star(n,.49,o>0),J(n,.73,.028,t.brass),t.ball(n,.72,t.glass),J(n,.74,.017,t.brass).rotation.y=.97,{joint:r,pan:n,side:o}});return(o,r,n,l)=>{const h=-.16*((2.22-1.17*r)*(1+.53*n)-(2.22+1.17*r)*(1-.53*n))+.036*(1-l)*k(o*2);e.rotation.z=h;for(const{joint:d,pan:f,side:w}of s)d.position.x=w*2.22-1.17*r,d.rotation.z=-h,f.scale.setScalar(Math.cbrt(1+.53*w*n)),f.rotation.y=.37*k(o*.41)}}function _t(t,a,e,i){t.mesh(a,new F(2,2),t.shader(`
    float r=length(local.xy),beat=fract(${i}),d=fract(3.*r-beat+.5)-.5;
    float fade=1.-smoothstep(.21,1.,r);
    gl_FragColor=vec4(mix(h,vec3(.45,.72,1.),${e%2}.0),fade*(.91*line(d,14.)+.17*line(d,3.)));`))}function Io(t){const a=L(t.root);a.rotation.set(-1.04,-.11,-.36,"ZXY"),Tt(t,a,1.74);const e=new D(-3.41,-.36,-3.2);t.star(t.root,.16,!0).position.copy(e);const i=de(4,s=>{const o=s*j/2+.46,r=ee(o),n=k(o),l=new D(1.33+1.84*r,1.8*n,2.04),c=new Wt(e,new D(-2,n*(2+s*.46),-2),new D(r*2.68,n*2.84,.71),l),h=c.getLength()/10,d=h*k(2*s),f=t.star(t.root,.103);f.position.copy(l),t.dial(f,.24,0,30);const w=`.38*time+.53+${(s*.54).toFixed(3)}*a+(${d.toFixed(5)})*b`;return _t(t,L(t.root,l.x,l.y,l.z),s,w),t.mesh(t.root,new ce(c,128,.074,12),t.shader(`
      float d=abs(st.x-fract(${w}));
      gl_FragColor=vec4(h+.19,.072+.52*pow(face,12.)+.83*exp(-31.*d));`)),t.mesh(t.root,new ce(c,128,.014,6),t.shader("gl_FragColor=vec4(h+.25,.82);")),{arc:c,image:f,bead:t.star(t.root,.057),skew:d}});return(s,o,r,n)=>{a.rotation.z=-.36+.051*s,i.forEach(({arc:l,bead:c,image:h,skew:d},f)=>{const w=(.38*s+.53+o*f*.54+r*d+2)%1;l.getPointAt(w,c.position),h.scale.setScalar(.81+(.64+n)*w**10)})}}function Eo(t){const a=L(t.root);a.rotation.x=-.44,t.ball(a,.73,t.obsidian);const e=t.mesh(a,new F(1,1,320,64),t.shader(`
    float fold=pow(.5+.5*cos(st.y*119.38+time),8.);
    float edge=exp(-abs(st.y-.5)*67.);
    gl_FragColor=vec4(mix(h,vec3(.38,.57,1.),st.y),.046+.19*fold+edge+.19*pow(abs(cos(st.x*12.566)),28.));`,!1,`float t=st.x*6.2831853,d=p.y*3.141593,r=2.69*cos(d);
    vec2 q=vec2(cos(t),sin(t)); p=vec3(q*q*q*r,sin(d)*1.44);`)),i=de(4,s=>{const o=L(a);return _t(t,o,s,`(time*3.1+${s}.0*b*3.6)/6.2831853`),{image:o,light:t.star(o,.133)}});return t.dial(a,3.04,0,300),t.mesh(a,new te(.92,80,48),t.glass),t.halo(a,4.51,"h",".86+lock"),(s,o,r)=>{e.rotation.z=s*.16+.34,i.forEach(({image:n,light:l},c)=>{const h=e.rotation.z+c*j/2+o*1.58,d=s*3.1+c*r*3.6;n.position.set(2.69*ee(h),2.69*k(h),.49*k(r*4+c*j)),l.scale.setScalar(.69+1.16*(.5+.5*ee(d))**4)})}}function $o(t){const a=L(t.root),e=L(a),i=L(t.root);a.rotation.z=-.38,e.rotation.z=.47,i.rotation.set(-1.15,0,.34,"ZXY"),t.star(a,.48,!0),t.dial(i,2.96,0,240),J(i,2.69,.031,t.brass);for(const n of[-1,1]){const l=L(e,0,n*.47);t.halo(l,2.13,"mix(h,vec3(1.),.61)","1.29"),J(l,.147,.018,t.glass).rotation.x=j/2}const s=t.star(i,.096),o=t.star(i,.052,!0);t.mesh(i,new se(.62,2.67,144),t.shader(`
    float r=length(local.xy),q=atan(local.y,local.x);
    float wave=fract(r*2.-time*(.8+.51*b)-a-.74*b);
    gl_FragColor=vec4(h,(.23+.46*sq(cos(q-time*2.12)))*line(wave-.5,14.)+.09*ruling(q*18.));`));const r=t.shader("gl_FragColor=vec4(mix(h,vec3(.24,.56,1.),.42),.11+.42*face*face);");for(const n of[1.32,2.11]){const l=new We(de(65,h=>{const d=.32+(j-.64)*h/64;return new D(n*k(d)**3,n*k(d)**2*ee(d),0)})),c=new ce(l,80,.009,5);de(12,h=>t.mesh(e,c,r).rotation.y=fe*h/12)}for(const n of[-1,1]){const l=L(e);l.rotation.z=n>0?0:j;for(const c of[.085,.34,.82]){const h=t.mesh(l,new X(c,.042,3.12,72,1,!0),t.shader(`
        float wave=.5+.5*sin(st.y*49.-time*(7.+b*6.));
        float strands=ruling(43.*st.x+st.y*1.6-time*.29);
        float shock=pow(wave,9.);
        gl_FragColor=vec4(mix(vec3(.23,.58,1.),h,st.y),(.14+.44*rim*rim+.28*strands+.46*shock)*(1.-st.y*st.y));`));h.position.y=1.56}}return(n,l,c,h)=>{a.rotation.y=n*2.12+.36,e.rotation.z=.47+l*.64;const d=a.rotation.y+l*fe+c*(1.35*n+1.2);s.position.set(2.72*ee(d),2.72*k(d),0),o.position.set(2.91*ee(a.rotation.y),2.91*k(a.rotation.y),0),s.scale.setScalar(1+.68*h)}}function Do(t){const a=L(t.root,0,-.36);a.scale.setScalar(.88),a.rotation.set(.47,-.16,-.045);const e=t.plate(a,7.53,5.23,0);e.rotation.x=-j/2,e.position.y=-1.31;for(const o of[-1,1]){const r=t.dial(a,.32,0,40);r.position.set(o*3.58,-.37,2.44),t.halo(r,1.42)}const i=t.shader(`float d=1.-st.y;
    vec3 glow=mix(h,vec3(.47,.74,1.),smoothstep(-2.,2.,local.z));
    float crest=exp(-d*91.)+.43*exp(-d*17.);
    float echo=line(d-.14,114.)+.51*line(d-.24,93.);
    glow*=.86+.44*sq(cos(local.z*2.-time*1.7));
    gl_FragColor=vec4(vec3(.012,.029,.048)+glow*(.018+.38*echo+crest*(.83+.41*lock))+.19*crest,1.);`,!0,`float j=float(gl_InstanceID), z=j/47.-.5, x=p.x*7.1;
    float dx=x-3.5*a-6.*b*z-.36*(1.-lock)*sin(time*2.+j*.87);
    float pulse=exp(-sq(dx*2.7))+.37*exp(-sq((dx+.43)*2.1));
    float ripple=noise3(vec3(x*9.,j,time*.74))-.5;
    float height=pulse*(1.39+.34*cos(j*.46-time*2.)+.56*ripple)+.12*ripple+.38*exp(-sq((dx-1.14-.35*b)*3.2));
    p=vec3(x,height+(st.y-1.)*1.94-z*1.29,z*4.86);`),s=St(a,new Rt(new F(1,1,320,1),i,48));return s.frustumCulled=!1,s.geometry.addEventListener("dispose",()=>s.dispose()),(o,r,n)=>{a.rotation.y=-.16+.23*n,a.rotation.z=.061*r+.031*k(o*.31)}}const Go=new Map([["lens_focus",[["Caustic angle","Focal plane",.68,.39,qo],["Ring phase","Focus distance",.37,.72,Bo]]],["gravity_slingshot",[["Launch angle","Thrust",.61,.44,t=>ht(t,!1)],["Azimuth","Speed",.42,.69,t=>ht(t,!0)]]],["exoplanet_transit",[["Period","Radius ratio",.69,.55,t=>dt(t,!1)],["Phase","Inclination",.32,.74,t=>dt(t,!0)]]],["binary_mass_scale",[["Orbit radius","Mass ratio",.56,.36,Ro],["Lever arm","Counterweight",.64,.48,Wo]]],["einstein_cross",[["Time delay","Cadence",.43,.73,Io],["Caustic phase","Flash delay",.71,.44,Eo]]],["pulsar_echo",[["Detector phase","Beat rate",.39,.62,$o],["Phase","Period",.66,.34,Do]]]]);function Yo(t,a){const e=Go.get(t)?.[a==="b"?0:1];if(!e)return null;const[i,s,o,r,n]=e,l=Qe([i,s,o,r,c=>n(Fo(c))],0);return l&&{...l,cameraPos:[0,0,10],fov:37}}const{attach:Uo,ring:Ct}=Ge,{PI:ne,sin:Q,cos:ge}=Math,Me=ne*2,Y=(t,a=0,e=0,i=0)=>Uo(t,new O,a,e,i),oe="vec3(.21,.72,1.)",je="vec3(1.,.073,.17)";function zt(t,a,e){const i=Y(a);return t.mesh(i,new te(e,72,48),t.shader(`
    vec3 q=unit(local)*5.7+time*.12;
    float cell=noise3(q+noise3(q*1.6)),boil=cloud(q*4.6+cell*3.);
    float flux=.56*cell+.79*boil+.2*noise3(q*18.);
    vec3 fire=mix(h*vec3(.66,.27,.15),h,smoothstep(.35,.91,flux));
    fire+=vec3(1.,.92,.8)*smoothstep(.72,1.19,flux);
    gl_FragColor=vec4(fire*(.43+.75*sqrt(face))+.47*pow(rim,2.4)*h,1.);`,!0)),t.halo(i,e*6.8,"h","1.65"),i}function Xo(t){const a=Y(t.root,0,-.17);a.rotation.set(-.12,1.14,.12,"ZXY");const e=zt(t,a,1.17);e.position.z=-3.1,t.dial(a,1.69,-3.1,130);const i=t.shader(`float d=length(local.xy)-1.;
    gl_FragColor=vec4(mix(h,m,lock*.58),.41*line(d,13.)+1.6*line(d,106.));`),s=Array.from({length:6},(o,r)=>{const n=r*1.01-2.12,l=t.dial(a,1.48+r*.082,n,120),c=t.mesh(l,new se(.65,1.31,128),i);return c.position.z=.08,c});return t.dust(a,2100,57,()=>{const o=t.rand()*6.2-3.1,r=t.rand()*Me,n=.61+t.rand()*.67;return[n*ge(r),n*Q(r),o]},"accent()*(.19+.78*sq(cos(.5*(time*(2.6+a*3.)-(local.z+3.1)*(1.26+b)))))"),(o,r,n)=>{const l=o*(2.6+r*3);e.scale.setScalar(1+.124*ge(l)),s.forEach((c,h)=>{const d=.5+.5*ge(l-(h+1)*(1.26+n));c.scale.setScalar(.68+h*.061+.51*d)})}}function Vo(t){const a=Y(t.root,0,.078),e=l=>Math.log2(1+l*.36)*3.54-2.41,i=l=>1.24*l,s=l=>.58*l,o=l=>-.49*l;for(const l of[-1,1]){const c=d=>new D(i(d),s(d)+l*.56,o(d)-.12),h=new Ze(c(e(0)),c(e(5)));t.mesh(a,new ce(h,1,.028,10),t.brass)}const r=Array.from({length:6},(l,c)=>{const h=e(c),d=1.04-c*.081,f=t.plate(a,1.68*d,1.94*d,o(h),`
      float r=length(q*vec2(.88,1.)),pulse=fract(time*.46);
      col+=h*(.68*line(r-pulse,26.)*(1.-pulse)+.16*line(r-.57,74.));`);f.position.set(i(h),s(h),o(h)),f.rotation.y=-.37;const w=zt(t,f,d*.19);return t.halo(f,d*2.7,"h","1.2"),t.dial(f,d*.57,0,70),w}),n=t.dial(a,.89,.1,100);return n.rotation.y=-.37,(l,c,h)=>{const d=e(3+c*4.2);n.position.set(i(d),s(d),o(d)+.13),n.scale.setScalar(1+h*.62),r.forEach((f,w)=>f.scale.setScalar(1+.15*Q(l*2.6+w*.94)))}}function ko(t){const a=Y(t.root);a.rotation.set(.16,.91,.17,"ZXY");const e=Y(a,0,0,-1.34),i=t.halo(e,4.7,"mix(h,vec3(1.),.36)","1.91"),s="clamp(1.02+a*1.3+.38*sin(time*1.16),.15,1.9)",o=t.mesh(e,new F(1,1,152,52),t.shader(`
    gl_FragColor=vec4(h,(.042+.14*ruling(st.x*40.)+.11*ruling(st.y*14.))*(1.-st.y));`,!1,`
      float D=${s},theta=st.x*6.2831853,r=st.y*sqrt(D*D+6.6*D);
      p=vec3(r*cos(theta),r*sin(theta),(r*r-D*D)/(2.*D));`));return o.frustumCulled=!1,[-.35,.49,1.54,2.55].forEach((r,n)=>{const l=r.toFixed(2),c=t.mesh(e,new F(5.5,5.5,40,40),t.shader(`
      float D=${s},r=length(local.xy),d=length(local)-local.z-D;
      float w=cloud(local*2.6+2.3),grain=noise3(local*32.);
      float env=1.-smoothstep(2.27,2.75,r);
      vec3 tint=mix(h,${oe},smoothstep(0.,2.8,local.z)*.81);
      float echo=.68*line(d,8.)+1.64*line(d,67.);
      gl_FragColor=vec4(tint,env*(.094*w+.21*smoothstep(.42,.8,w)+echo*(.26+w*grain*2.)));`,!1,`p.z=${l}+p.y*b*${(n*.27-.38).toFixed(2)};`));c.frustumCulled=!1}),t.dial(e,2.41,-.56,200),(r,n,l,c)=>{i.scale.setScalar(3.2+c*1.5+.18*Q(r*2.32))}}function Oo(t){const a=Y(t.root);a.rotation.z=.29;const e=Y(a),i=new te(1,144,104),s=t.shader(`
    vec3 p=local*2.17;
    float w=cloud(p),f=cloud(p*2.43+w*2.4),lane=abs(w+.21*f-.594);
    float filament=exp(-lane*94.)+.31*line(lane-.044,126.);
    float knots=smoothstep(.37,.73,f),heat=.12+filament*(.49+1.39*knots);
    vec3 col=mix(vec3(1.,.18,.066),h,.37+f*.59);
    gl_FragColor=vec4(col,heat*(.19+rim*.88)*(.36+.77*knots));`,!1,`
      float warp=cloud(p*3.+1.42); p*=1.53+warp*1.1;
      p.x*=1.24; p.y*=.87;`);for(let n=0;n<3;n++){const l=t.mesh(e,i,s);l.rotation.y=n*2.13,l.scale.setScalar(1-n*.125)}t.dust(e,5500,66,()=>{const n=Me*t.rand(),l=2*t.rand()-1,c=Math.sqrt(1-l*l),h=1.48+t.rand()*.76;return[c*h*ge(n)*1.24,l*h*.87,c*h*Q(n)]},"mix(accent(),vec3(1.,.28,.19),.54)*.6"),t.mesh(a,i,t.shader(`float w=cloud(local*3.+time*.07);
    gl_FragColor=vec4(${oe},face*face*(.09+.81*w*w));`)).scale.set(2.03,1.49,1.65);const o=Y(a);o.rotation.set(.46,0,.39);for(let n=1;n<=5;n++){const l=Ct(o,.17+n*.092,.016,t.shader(`gl_FragColor=vec4(${oe},.21+.42*rim);`));l.rotation.x=ne/2}t.mesh(o,new F(.72,3.8),t.shader(`
    float w=abs(st.x-.5)/(.19+abs(st.y-.5));
    gl_FragColor=vec4(${oe},(.83*line(w,19.)+.34*line(w,5.))*sin(st.y*3.141593));`));const r=t.halo(o,2.8,oe,"2.1");return(n,l,c,h)=>{e.rotation.y=c*2.3+n*.074,e.scale.setScalar(1+l*.46),r.scale.setScalar(2.1+h+.22*Q(n*5.6))}}const At=`float field=spiral(q*vec2(1.71,2.1))+.81*spiral((q+vec2(.54,-.48))*vec2(3.2,4.1))
  +.75*spiral((q-vec2(.48,-.51))*vec2(3.,4.7))+.67*spiral((q+vec2(.56,.54))*4.)
  +.81*spiral((q-vec2(.56,.48))*4.);
  float speck=hash3(vec3(floor(q*134.),1.));
  field+=.055*cloud(vec3(q*6.,1.))+.57*smoothstep(.991,1.,speck);`;function No(t){const a=Y(t.root),e=t.dial(a,2.53,0,220);e.rotation.x=-ne/2,e.position.y=-1.32,t.mesh(a,new te(2.46,112,72),t.shader(`
    float mer=ruling(st.x*36.),par=ruling(st.y*18.);
    vec3 col=mix(vec3(.29,.64,1.),h,.32);
    gl_FragColor=vec4(col,.021+.19*(mer+par)+.47*pow(rim,2.7));`));const i=new te(2.49,48,36,ne/2-.53,1.06,ne/2-.42,.84),s=[-1,1].map(o=>{const r=t.mesh(a,i,t.shader(`
      vec2 q=2.*st-1.; ${At}
      float edge=1.-max(abs(q.x),abs(q.y));
      vec3 tint=mix(${o===1?oe:"vec3(1.,.51,.13)"},vec3(1.),lock);
      gl_FragColor=vec4(tint*(.94*field+.68*line(edge,76.)+.24*line(edge-.036,130.)+.052),1.);`));return{side:o,tile:r}});return(o,r,n)=>{a.rotation.set(.16+.058*Q(o*.4),.087*Q(o*.3),-.19),s.forEach(({tile:l,side:c})=>{l.rotation.set(c*n*.73,c*ne*r,c*n*.94,"YXZ")})}}function Je(t,a,e="mix(h,m,lock)",i=.01){const s=Y(a),o=new D(0,1,0),r=o.clone();for(const n of[!0,!1]){const l=n?i:i*6;t.mesh(s,new X(l,l,1,8,1,!0).translate(0,.5,0),t.shader(`
      float pulse=line(fract(st.y-time*.43)-.5,23.);
      gl_FragColor=vec4(${e},${n?".49+.5*pulse":"(.047+.074*pulse)*face"});`))}return(n,l)=>{r.subVectors(l,n),s.position.copy(n),s.scale.y=r.length(),s.quaternion.setFromUnitVectors(o,r.normalize())}}function jo(t){const a=Y(t.root,0,.14);a.scale.setScalar(.91);const e=[[0,0],[-.54,.48],[.48,-.51],[-.56,-.54],[.56,.48]],i=[-1,1].map(o=>{const r=o===1?oe:"vec3(1.,.54,.2)",n=t.plate(a,4.1,3.54,o*2.39,`${At} col+=${r}*field;`);return e.forEach(([l,c])=>t.halo(n,1.09,r,"1.47").position.set(l*2.05,c*1.77,0)),n}),s=e.map(([o,r])=>{const n=new D(o*2.05,r*1.77,0),l=n.clone(),c=l.clone(),h=Je(t,a);return()=>h(l.copy(n).applyMatrix4(i[0].matrix),c.copy(n).applyMatrix4(i[1].matrix))});return(o,r,n)=>{a.rotation.set(.19,.89+.07*Q(o*.34),-.16),i[1].position.x=r*1.45,i[1].rotation.z=n*1.3,i.forEach(l=>l.updateMatrix()),s.forEach(l=>l())}}function Ho(t){const a=Y(t.root,-.35,.09);a.scale.setScalar(.95);const i=[`float w=cloud(vec3(q*3.6,.24));
      float ridge=exp(-sq((q.y+.51*q.x+w-.52)*3.));
      col+=vec3(.39,.55,1.)*ridge*(.15+.94*w*w)+h*.32*line(w-.61,25.);`,`float w=cloud(vec3(q*4.2,3.5));
      col+=vec3(1.,.42,.079)*(.08+.78*w*w)*exp(-sq((q.y-.72*q.x+.8*w-.44)*3.));`,`float w=cloud(vec3(q*5.,1.));
      float jet=abs(q.x+.52*q.y+.061*sin(q.y*8.))/(.086+abs(q.y));
      col+=vec3(.06,1.,.58)*(.9*line(jet,18.)+.83*w*line(jet,2.)+.56*exp(-dot(q,q)*8.));`].map((r,n)=>{const l=t.plate(a,3.74,3.63,(n-1)*1.99,r);if(t.dust(l,350,55,()=>[(t.rand()-.5)*3.66,(t.rand()-.5)*3.58,0]),n===1)for(let c=0;c<9;c++){const h=t.rand()*2.57-1.28;t.halo(l,1+t.rand()*1.08,"vec3(1.,.47,.1)","1.8").position.set(h,h*.65+t.rand()-.5,0)}return n===2&&t.halo(l,2.75,"m","1.65"),l}),s=Y(a,0,0,3.54);t.dial(s,1.14,0,120),t.dial(s,1.06,-.22,100),t.mesh(s,new te(.97,64,32),t.glass).scale.z=.24;const o=t.mesh(s,new De(.93,1,64,1,!0).translate(0,.5,0),t.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.059+.16*rim*rim+.25*line(st.y-.96,22.)+.16*ruling(st.x*28.));`));return o.rotation.x=-ne/2,(r,n,l)=>{a.rotation.set(.19,.99+.04*Q(r*.3),-.097),s.position.x=l*2.3,o.scale.y=3.54-n*3.6,i.forEach((c,h)=>{c.position.x=(h-1)*n*.77})}}function Zo(t){const a=Y(t.root);a.rotation.set(.19,0,-.17),a.scale.setScalar(.91);const e=Y(a),i=t.shader(`
    vec3 p=local*vec3(2.6,1.3,2.6);
    float w=cloud(p*2.3+cloud(p)*2.1),f=noise3(p*15.+w*3.);
    float edge=line(w-.58,17.),hit=line(local.y-a*3.2,17.);
    vec3 tone=mix(vec3(.12,.28,.59),h,smoothstep(.26,.69,w+.16*f));
    vec3 cut=mix(h,m,smoothstep(-.44,.34,b));
    float density=(.057+.17*rim+.094*edge)*(.28+w);
    gl_FragColor=vec4(tone*density+cut*hit*(.12+w*.45),1.);`,!1,`
      float y=p.y,w=cloud(p*vec3(2.6,1.5,2.6)),f=noise3(p*8.);
      p.xz*=.38+.96*w+.26*f;
      p.x+=.22*sin(y*2.3)+.09*cos(6.*y); p.z+=.14*cos(3.*y);
      p.y+=.36*w-.18;`),s=new X(.53,1.1,4.17,128,100,!1);for(let r=0;r<3;r++){const n=t.mesh(e,s,i);n.rotation.y=r*1.93,n.scale.set(1-r*.15,1,1-r*.15)}t.dust(e,4e3,61,()=>{const r=t.rand()*4.25-2.125,n=(1-r*.23)*(.55+.55*t.rand()),l=t.rand()*Me;return[.22*Q(r*2.3)+n*ge(l),r,n*Q(l)]},"mix(accent(),mint(),f)*(.38+.6*line(local.y-a*3.2,7.))");for(const r of[-1,1]){const n=t.dial(a,1.62-r*.33,0,150);n.position.y=r*2.21,n.rotation.x=-ne/2}const o=Y(a);return o.rotation.x=-ne/2,t.dial(o,1.91,0,180),t.mesh(o,new pe(1.74,128),t.shader(`
    float r=length(local.xy); gl_FragColor=vec4(mix(h,m,lock),.07+.31*ruling(r*6.)+.73*line(r-1.67,39.));`)),t.halo(a,2.45,"m","1.13+lock").position.set(-.32,0,.72),(r,n)=>{e.rotation.y=r*.12,o.position.y=n*3.2}}function Ko(t){const a=Y(t.root);a.rotation.set(.21,-.37,.043);const e=Y(a,0,-1.23,0);e.rotation.x=-ne/2,t.dial(e,2.77,0,240),Ct(e,2.51,.017,t.shader("gl_FragColor=vec4(m,.83);"));const i=Y(a);t.halo(i,2.1,"m","1.75"),t.dial(i,.23,0,40);const o=[[-1.42,.85,1.3],[1.36,.74,.38],[-.48,.08,-.63],[1.76,-.22,-1.7],[-1.88,.27,-2.16]].map(([l,c,h],d)=>{const f=t.halo(a,1.61-d*.12,d%2?oe:"h","1.54");f.position.set(l,c,h);const w=Je(t,a,d%2?oe:"h");return()=>w(i.position,f.position)}),r=t.shader(`float r=length(local.xy);
    gl_FragColor=vec4(mix(h,${oe},.59),.74*line(r-1.,171.)+.14*line(r-1.,30.));`);[-2.16,-.63,1.3].forEach((l,c)=>{const h=Y(a,0,.24,l);t.mesh(h,new se(.9,1.1,144),r).scale.set(2.84-c*.28,1.92-c*.21,1),t.dust(h,370,54,()=>[(t.rand()-.5)*4.34,(t.rand()-.5)*2.59,0])});const n=t.halo(a,2.52,je,"1.7");return(l,c,h)=>{const d=c*Me+l*.58,f=we.euclideanModulo(l*.12+h+.38,1);i.position.set(2.51*ge(d),-1.23,2.51*Q(d)),o.forEach(w=>w()),n.position.set(-2.31+f*4.62,-.54+f*1.83,.48),a.rotation.y=-.37+.22*Q(d)}}function Qo(t){const a=Y(t.root);for(let n=0;n<6;n++)t.dial(a,1.43+n*.139,-3.18+n*1.02,120+n*20);const i=[[-.88,.64,1.14,.63],[.89,.52,.32,.49],[-.74,-.62,-.79,.38],[.73,-.69,-1.78,.31]].map(([n,l,c,h],d)=>{const f=Y(a,n,l,c),w=d%2?oe:"h",g=(v,u)=>u.set(ge(v)*h,Q(v*2)*h*.59,0),b=new We(Array.from({length:96},(v,u)=>g(u*Me/96,new D)),!0);for(const v of[!0,!1])t.mesh(f,new ce(b,128,v?.012:.049,6,!0),t.shader(`
        gl_FragColor=vec4(${w},${v?".65":".09*face"});`));const p=t.halo(f,1.85-d*.18,w,"1.86");return v=>g(v,p.position)}),s=new D(-1.59,-1.13,.91),o=new D(1.69,1.21,-1.43);Je(t,a,je,.014)(s,o);const r=t.halo(a,1.95,je,"1.8");return(n,l,c)=>{a.rotation.set(.081,.24+c*.64,.052),i.forEach(h=>h(n*1.16+l*Me)),r.position.lerpVectors(s,o,we.euclideanModulo(n*.16+c+.17,1))}}const Jo=new Map([["cepheid_ladder",[["Pulse Period","Dust Extinction",.56,.48,Xo],["Distance Rung","Leavitt Scale",.62,.44,Vo]]],["supernova_echoes",[["Time Rewind","Dust Tilt",.72,.5,ko],["Collapse Time","Filament Yaw",.68,.46,Oo]]],["horizon_seam_stitcher",[["Seam Shift","Parity Angle",.5,.5,No],["Tile Align","Parity Rotation",.58,.44,jo]]],["multiband_loupe",[["Focal Depth","Lateral Scan",.52,.5,Ho],["Tomogram Height","Spectral Band",.54,.62,Zo]]],["parallax_depth",[["Orbital Phase","Rogue Track",.6,.48,Ko],["Baseline Sweep","Depth Lock",.46,.56,Qo]]]]);function ea(t,a){return Qe(Jo.get(t)?.[a==="b"?0:1],.3)}const ta=[fo,Yo,Lo,ea];function oa(t,a){for(const e of ta){const i=e(t,a);if(i)return i}return aa(t,a)}function aa(t,a){const e=new O,i=t.split("").reduce((d,f)=>d+f.charCodeAt(0),0),s=a==="b"?3:5,o=[],r=[],n=[],l=new ut(.62,a==="b"?2:0),c=new ot({color:a==="b"?16039288:8838399,emissive:a==="b"?7028498:1461368,emissiveIntensity:.75,metalness:.72,roughness:.22,wireframe:a==="c"});o.push(l),r.push(c);const h=new q(l,c);e.add(h);for(let d=0;d<s;d++){const f=new He(1.15+d*.36,.025,14,96),w=new ot({color:d%2===0?15318652:9033471,emissive:d%2===0?3876107:1061455,emissiveIntensity:.45,metalness:.85,roughness:.2});o.push(f),r.push(w);const g=new q(f,w);g.rotation.set((i+d*29)%100*.03,d*.6,0),e.add(g),n.push(g)}return{root:e,cameraPos:[0,1.8,5.4],cameraLookAt:[0,0,0],fov:46,tuneLabel:"Primary Axis",tuneBLabel:"Phase Coupling",update(d){const f=Math.max(0,1-Math.hypot(d.tune01-.65,d.tuneB01-.5)*1.85),w=d.reducedMotion?0:d.t;return h.rotation.y=w*.55+d.tune01*Math.PI*2,h.rotation.x=d.tuneB01*Math.PI,c.emissiveIntensity=.5+f*1.2,n.forEach((g,b)=>{const p=b%2===0?1:-1;g.rotation.y=w*.22*p+d.tune01*Math.PI*(b+1)*.35,g.rotation.x=(1-f)*(.4+b*.25)+d.tuneB01*.5}),f},dispose(){o.forEach(d=>d.dispose()),r.forEach(d=>d.dispose())}}}const sa=`
vec2 lensSobel(vec2 uv, vec2 px) {
  float tl = luma(tap(uv + px * vec2(-1, 1))), tr = luma(tap(uv + px));
  float bl = luma(tap(uv - px)), br = luma(tap(uv + px * vec2(1, -1)));
  float dx = luma(tap(uv + vec2(px.x, 0))) - luma(tap(uv - vec2(px.x, 0)));
  float dy = luma(tap(uv + vec2(0, px.y))) - luma(tap(uv - vec2(0, px.y)));
  return vec2(tr + br - tl - bl, tl + tr - bl - br) + 2.0 * vec2(dx, dy);
}

// Defocused discs and bright pinpoints share a drift, but flicker independently.
// The widest halo dies away inside its cell even at maximum lateral sway.
float lensMotes(vec2 p, float speed) {
  p.y -= speed * uTime;
  vec2 id = floor(p);
  float seed = hash21(id + 1.71);
  float phase = 37.0 * seed + uTime * (0.54 + 0.53 * seed);
  vec2 offset = (vec2(hash21(id), hash21(id + 8.6)) - 0.5) * 0.48;
  offset.x += 0.065 * sin(phase);
  float d = length(fract(p) - 0.5 - offset);
  float focus = seed * seed;
  float r = mix(0.095, 0.014, focus);
  float disc = 1.0 - smoothstep(r * 0.48, r * 1.45, d);
  float halo = 1.0 - smoothstep(0.0, 0.19, d);
  float light = 0.5 + 0.5 * sin(2.2 * phase + id.x);
  return (disc * (0.10 + 0.83 * focus) + halo * halo * 0.22) * (0.15 + light * light);
}

mat2 lensTurn(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

// Poincaré {6,4} tiling. Fold to a 30-degree wedge, then invert in a
// unit-radius circle orthogonal to the disk. Each mirror fixes its own boundary.
vec2 diskTile(vec2 p) {
  const vec2 normal = vec2(-0.5, 0.8660254);
  const vec2 pole = vec2(1.41421356, 0.0);
  for (int i = 0; i < 6; i++) {
    p = abs(p);
    p = abs(p - 2.0 * max(0.0, dot(p, normal)) * normal);
    vec2 d = p - pole;
    p = pole + d / min(1.0, max(0.16, dot(d, d)));
  }
  return p;
}

vec3 evalExtraLens(int mode, vec2 uv, vec2 px, float aspect, vec2 centered, float rad, vec3 src, vec3 bloom) {
  float heat = smoothstep(0.24, 0.88, uWarmth);
  float y = luma(src), glow = luma(bloom);
  float scale = uResolution.y;

  if (mode == 20) {
    // Candlelight Chiaroscuro Veil. A flickering key grazes the upper left rim.
    vec3 wick = mix(vec3(0.68, 0.86, 1.0), vec3(1.0, 0.56, 0.16), heat);
    float flicker = 0.94 + 0.04 * sin(3.1 * uTime) + 0.02 * sin(7.7 * uTime);
    vec2 grad = lensSobel(uv, px);
    float facing = smoothstep(-0.4, 1.5, dot(grad, vec2(0.82, -0.57)));
    float rim = smoothstep(0.12, 1.85, length(grad)) * (0.21 + 0.79 * facing);
    float shade = smoothstep(0.18, 0.84, length(centered + vec2(0.08, -0.06)));
    vec3 velvet = vec3(0.019, 0.015, 0.045) * (1.0 - 0.65 * shade);
    vec3 pigment = mix(src, y * wick * 1.32, 0.54);
    vec3 key = pigment * (0.46 + 0.78 * smoothstep(0.02, 0.58, y));
    key += wick * (0.55 * rim + 0.21 * glow) * flicker;
    float embers = lensMotes(centered * 7.5, 0.16) + 0.58 * lensMotes(centered * 17.0 + 1.4, 0.57);
    return shoulder(velvet + key * (1.0 - 0.86 * shade) + wick * embers * smoothstep(0.27, 0.6, rad));
  }

  if (mode == 21) {
    // Hyperbolic Escher Mirror. Compact the entire viewport into the open disk.
    vec2 p = lensTurn(uTime * 0.034) * centered * inversesqrt(0.19 + rad * rad);
    vec2 tile = diskTile(p);
    float side = min(tile.y, dot(tile, vec2(0.5, -0.8660254)));
    float arc = length(tile - vec2(1.41421356, 0.0)) - 1.0;
    float seam = min(side, arc);
    // Disk inversions preserve ds/(1-r²). Use the local area scale so that
    // derivatives across a mirror never cancel and break the engraved line.
    float crease = seam * scale * sqrt(0.19) / max(0.001, 1.0 - dot(tile, tile));

    // Recenter each reflection on the sculpture. Bound the sample disk even
    // for narrow views, with room for dispersion on both sides of the ray.
    vec2 local = lensTurn(-0.48 + 0.14 * sin(uTime * 0.29)) * (tile - vec2(0.26, 0.09));
    vec2 ray = local * (0.46 * min(1.0, aspect) * inversesqrt(0.065 + dot(local, local)));
    ray /= vec2(max(0.001, aspect), 1.0);
    vec3 echo = vec3(tap(0.5 + ray * 1.012).r, tap(0.5 + ray).g, tap(0.5 + ray * 0.988).b);
    vec3 prism = 0.59 + 0.41 * cos(13.0 * tile.x + rad * 6.0 - 0.45 * uTime + vec3(0.0, 2.09, 4.19));
    vec3 foil = mix(vec3(0.34, 0.74, 1.0), vec3(1.0, 0.68, 0.31), heat);
    vec3 sheen = mix(prism, foil, 0.46);
    vec3 glass = echo * (0.44 + 0.52 * sheen) + src * 0.18;
    glass += sheen * (0.32 * hairline(crease) + 0.12 * exp(-abs(crease) * 0.23) + luma(echo) * 0.36);
    glass = mix(glass, src, 0.78 * smoothstep(0.09, 0.57, y + glow));
    vec3 clear = src - 0.016 * smoothstep(vec3(0.91), vec3(1.0), src);
    return mix(clear, shoulder(glass), smoothstep(0.30, 0.41, rad));
  }

  if (mode == 22) {
    // Bioluminescent Mycelium Bloom. Warp two families of ridges through
    // a curl field, drawing their pulses into phase as the instrument locks.
    float t = uTime * 0.28;
    vec2 p = centered * 10.5;
    vec2 curl = vec2(sin(p.y + t), cos(p.x - t));
    p += curl * 1.15 + 0.37 * sin(2.3 * p.yx + 1.5 * curl - t);
    vec2 branch = sin(p * vec2(1.7, 2.1) + 1.8 * cos(p.yx + t) + 0.4 * sin(3.6 * p.yx - t));
    float vein = min(abs(branch.x), abs(branch.y));
    vec2 dist = abs(branch) / max(vec2(0.018), fwidth(branch));
    float ridge = hairline(min(dist.x, dist.y)) + 0.32 * exp(-vein * 8.0);
    float pulse = 0.5 + 0.5 * cos(3.8 * t - rad * 12.0 + (1.0 - uLock) * dot(p, vec2(1.6, 0.85)));
    float field = smoothstep(0.19, 0.52, rad);
    float edge = smoothstep(0.14, 1.9, length(lensSobel(uv, px)));
    float light = (0.35 + 0.65 * pulse) * (0.62 + 0.58 * uLock);
    vec3 pigment = mix(vec3(0.49, 0.21, 1.0), vec3(0.09, 1.0, 0.54), heat);
    vec3 phosphor = mix(vec3(0.04, 0.85, 1.0), pigment, 0.5 + 0.5 * sin(p.x + 0.56 * p.y + t));
    vec3 sea = src * vec3(0.56, 0.77, 0.94) + vec3(0.006, 0.023, 0.055);
    sea += phosphor * (glow * 0.34 + edge * (0.21 + 0.36 * light));
    sea += phosphor * ridge * light * (0.36 * field + 0.41 * edge + 0.36 * glow);
    sea += pigment * lensMotes(centered * 8.4, 0.09) * field * 0.61;
    return shoulder(sea);
  }

  // Astral Gold Astrolabe. Counter-rotating meridians and an engraved
  // ecliptic with one-degree subdivisions and longer five- and fifteen-degree marks.
  vec3 brass = mix(vec3(0.52, 0.88, 1.0), vec3(1.0, 0.69, 0.28), heat);
  vec2 a = lensTurn(0.24 + 0.048 * uTime) * centered;
  vec2 b = lensTurn(-0.67 - 0.035 * uTime) * centered;
  vec2 axes = vec2(length(a * vec2(1.0, 1.83)), length(b * vec2(1.54, 1.0)));
  vec2 arc = (axes - vec2(0.64, 0.53)) / max(vec2(0.0001), fwidth(axes));
  float arcs = hairline(arc.x) + 0.74 * hairline(arc.y) + 0.32 * hairline(arc.x + 3.8);
  vec2 pin = (abs(a) - vec2(0.64, 0.0)) * scale;
  float pivot = hairline(length(pin) - 6.0) + exp(-0.06 * dot(pin, pin));
  float ring = (rad - 0.435) * scale;
  float dial = hairline(ring) + 0.38 * hairline(ring + 3.2) + 0.42 * hairline(ring - 21.0);
  float deg = atan(a.y, a.x + 1e-7) * 57.29578;
  float mark = floor(deg + 0.5);
  float delta = (deg - mark) * rad * scale * 0.017453293;
  float major = 1.0 - step(0.5, mod(mark, 15.0));
  float mid = 1.0 - step(0.5, mod(mark, 5.0));
  float end = 6.0 + 5.0 * mid + 7.0 * major;
  float tick = hairline(delta) * smoothstep(0.5, 1.5, ring) * (1.0 - smoothstep(end, end + 1.0, ring));
  vec2 jewel = vec2((mod(deg + 7.5, 15.0) - 7.5) * rad * scale * 0.017453293, ring + 13.0);
  float stud = hairline(length(jewel) - 2.8) + exp(-0.09 * dot(jewel, jewel));
  float crosshair = hairline(min(abs(centered.x), abs(centered.y)) * scale);
  float frame = smoothstep(0.21, 0.32, rad) * (1.0 - smoothstep(0.71, 0.94, rad));
  float glint = 0.5 + 0.5 * cos(4.0 * deg * 0.017453293 + uTime * 0.43);
  float metal = 0.48 * arcs + 0.24 * crosshair + 0.67 * dial + 0.75 * tick + 0.92 * stud + pivot;
  vec3 gilded = mix(src, brass * y * 1.27, 0.32) + brass * (0.28 * glow + 0.21 * smoothstep(0.35, 0.95, y));
  return shoulder(gilded + brass * frame * metal * (0.65 + 0.48 * glint));
}
`,ia=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,na=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uScene;
uniform vec2 uResolution;
uniform float uTime;
uniform float uWarmth;
uniform float uLock;
uniform int uMode;
uniform int uModeB;
uniform float uBlend;

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 tap(vec2 uv) {
  return texture2D(uScene, clamp(uv, 0.001, 0.999)).rgb;
}

vec3 softBloom(vec2 uv, vec2 px) {
  vec3 b = vec3(0.0);
  b += tap(uv + vec2(3.0, 0.0) * px) + tap(uv - vec2(3.0, 0.0) * px);
  b += tap(uv + vec2(0.0, 3.0) * px) + tap(uv - vec2(0.0, 3.0) * px);
  b += tap(uv + vec2(5.5, 4.0) * px) + tap(uv - vec2(5.5, 4.0) * px);
  b += tap(uv + vec2(-5.5, 4.0) * px) + tap(uv + vec2(5.5, -4.0) * px);
  return b * 0.125;
}

vec3 jwstPalette(float x) {
  vec3 c0 = vec3(0.015, 0.012, 0.045);
  vec3 c1 = vec3(0.18, 0.05, 0.42);
  vec3 c2 = vec3(0.76, 0.12, 0.42);
  vec3 c3 = vec3(1.0, 0.56, 0.14);
  vec3 c4 = vec3(1.0, 0.97, 0.86);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.24, x));
  col = mix(col, c2, smoothstep(0.20, 0.48, x));
  col = mix(col, c3, smoothstep(0.44, 0.76, x));
  return mix(col, c4, smoothstep(0.72, 1.0, x));
}

float hairline(float pixelDistance) {
  return 1.0 - smoothstep(0.0, 1.05, abs(pixelDistance));
}

// Keep midtones linear and leave headroom for the final film grain.
vec3 shoulder(vec3 color) {
  vec3 excess = max(color - 0.68, 0.0);
  return min(color, 0.68) + excess / (1.0 + excess * 3.3);
}

${sa}

vec3 evalLens(int mode, vec2 uv, vec2 px, float aspect, vec2 centered, float rad, vec3 src, vec3 bloom) {
  if (mode >= 20 && mode <= 23) return evalExtraLens(mode, uv, px, aspect, centered, rad, src, bloom);
  vec3 col = src;
  if (mode == 0) {
    vec3 anam = (tap(uv + vec2(8.0 * px.x, 0.0)) + tap(uv - vec2(8.0 * px.x, 0.0))) * 0.5;
    float hi = smoothstep(0.48, 1.1, luma(anam));
    vec3 flareTint = mix(vec3(0.55, 0.86, 1.0), vec3(1.0, 0.78, 0.48), uWarmth);
    col = src + bloom * 0.16 + flareTint * hi * (0.14 + 0.16 * uLock);
  } else if (mode == 1) {
    float tl = luma(tap(uv + vec2(-1.4, 1.4) * px));
    float tr = luma(tap(uv + vec2(1.4, 1.4) * px));
    float bl = luma(tap(uv + vec2(-1.4, -1.4) * px));
    float br = luma(tap(uv + vec2(1.4, -1.4) * px));
    float gx = (tr + br) - (tl + bl);
    float gy = (tl + tr) - (bl + br);
    float edge = clamp(length(vec2(gx, gy)) * 3.8, 0.0, 1.0);
    float y = clamp(luma(src) * 1.15, 0.0, 1.0);
    vec2 gridUv = uv * vec2(24.0 * aspect, 24.0);
    float grid = (exp(-abs(fract(gridUv.x) - 0.5) * 44.0) + exp(-abs(fract(gridUv.y) - 0.5) * 44.0)) * 0.11;
    float tooth = (hash21(floor(gl_FragCoord.xy * 0.8)) - 0.5) * 0.045;
    vec3 paper = vec3(0.025, 0.088, 0.21) + tooth;
    vec3 cyanInk = vec3(0.52, 0.86, 1.0);
    vec3 chalk = vec3(0.92, 0.98, 1.0);
    col = mix(paper, cyanInk, smoothstep(0.04, 0.65, y) * 0.78) + chalk * (edge * 0.95 + smoothstep(0.58, 1.0, y) * 0.65) + cyanInk * grid;
  } else if (mode == 2) {
    float y = clamp(luma(src) * 1.18 + luma(bloom) * 0.34, 0.0, 1.0);
    col = jwstPalette(pow(y, 0.84)) + vec3(0.18, 0.04, 0.22) * smoothstep(0.12, 0.75, luma(bloom));
  } else if (mode == 3) {
    vec2 dir = centered / max(0.001, rad);
    float spread = (0.0045 + 0.014 * smoothstep(0.08, 0.65, rad)) * (1.0 + 0.28 * uLock);
    vec2 stepUv = (dir * spread) / vec2(aspect, 1.0);
    vec3 cR = tap(uv + stepUv * 1.45) * vec3(1.18, 0.16, 0.05);
    vec3 cO = tap(uv + stepUv * 0.90) * vec3(1.05, 0.55, 0.08);
    vec3 cG = tap(uv + stepUv * 0.15) * vec3(0.16, 1.08, 0.42);
    vec3 cC = tap(uv - stepUv * 0.55) * vec3(0.08, 0.88, 1.12);
    vec3 cB = tap(uv - stepUv * 1.15) * vec3(0.22, 0.28, 1.24);
    vec3 cV = tap(uv - stepUv * 1.65) * vec3(0.76, 0.16, 1.12);
    vec3 prism = (cR + cO + cG + cC + cB + cV) * 0.44;
    col = mix(src, prism, 0.82) + bloom * 0.22;
  } else if (mode == 4) {
    float ang = atan(centered.y, centered.x);
    vec2 drift = vec2(sin(uv.y * 10.0 + uTime * 0.7), cos(uv.x * 10.0 - uTime * 0.55)) * (0.0042 * smoothstep(0.08, 0.55, rad));
    vec3 wSrc = vec3(tap(uv + drift * 1.3).r, tap(uv + drift * 0.5).g, tap(uv - drift * 1.2).b);
    vec3 wBloom = softBloom(uv + drift, px * 1.65);
    vec3 dreamTint = mix(vec3(0.68, 0.42, 1.0), vec3(1.0, 0.72, 0.42), 0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.35));
    col = mix(wSrc, wSrc * 1.1 + wBloom * dreamTint * 0.88, 0.65);
    col += dreamTint * smoothstep(0.18, 0.85, luma(wBloom)) * 0.26;
  } else if (mode == 5) {
    float sector = 6.2831853 / 6.0;
    float ang = atan(centered.y, centered.x) + uTime * 0.08;
    float folded = abs(mod(ang, sector) - sector * 0.5);
    vec2 kUv = 0.5 + vec2(cos(folded), sin(folded)) * (rad * (0.94 + 0.03 * sin(uTime * 0.6 + rad * 5.0))) / vec2(aspect, 1.0);
    vec2 chroma = vec2(-sin(folded), cos(folded)) * (0.0048 * smoothstep(0.12, 0.6, rad));
    vec3 kal = vec3(tap(kUv + chroma).r, tap(kUv).g, tap(kUv - chroma).b);
    float ringMask = smoothstep(0.16, 0.40, rad);
    vec3 goldRing = mix(vec3(0.58, 0.88, 1.0), vec3(1.0, 0.76, 0.38), uWarmth) * exp(-abs(rad - 0.38) * 42.0) * 0.28;
    col = mix(src + bloom * 0.15, max(src * 0.62, kal * 1.18), ringMask * 0.92) + goldRing;
  } else if (mode == 6) {
    vec2 rip = vec2(sin(centered.y * 22.0 + uTime * 1.4), cos(centered.x * 22.0 - uTime * 1.1)) * (0.0036 * smoothstep(0.05, 0.55, rad));
    vec3 mSrc = tap(uv + rip);
    float y = luma(mSrc);
    float chrome = 0.5 - 0.5 * cos(y * 7.8 + uTime * 0.35);
    vec3 silver = mix(vec3(0.05, 0.08, 0.14), vec3(0.86, 0.95, 1.0), smoothstep(0.08, 0.92, chrome));
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (y * 1.4 + vec3(0.0, 0.33, 0.67)));
    col = mix(silver, silver * (0.75 + 0.55 * irid), 0.38) * (0.28 + 1.35 * y) + bloom * 0.24;
  } else if (mode == 7) {
    vec2 cell = gl_FragCoord.xy / 3.4;
    float dotDist = length(fract(cell) - 0.5);
    float y = clamp(luma(src) * 1.25, 0.0, 1.0);
    float screen = smoothstep(0.54 - y * 0.48, 0.42 - y * 0.48, dotDist);
    vec3 indigo = vec3(0.04, 0.06, 0.16);
    vec3 coral = vec3(0.98, 0.38, 0.42);
    vec3 gold = vec3(0.98, 0.78, 0.36);
    vec3 cream = vec3(0.98, 0.95, 0.86);
    float warmthDiff = src.r - src.b;
    vec3 ink = mix(coral, gold, smoothstep(-0.18, 0.22, warmthDiff));
    col = mix(indigo, ink, screen * smoothstep(0.05, 0.55, y));
    col = mix(col, cream, smoothstep(0.62, 0.98, y) * (0.65 + 0.35 * screen));
  } else if (mode == 8) {
    vec2 g = centered * 9.5;
    vec2 cell = floor(g), f = fract(g);
    float d1 = 8.0, d2 = 8.0;
    vec2 bestPt = vec2(0.0), bestId = cell;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 n = vec2(float(i), float(j));
        vec2 id = cell + n;
        vec2 rnd = vec2(hash21(id + 1.3), hash21(id + 7.9));
        vec2 pt = n + 0.5 + 0.38 * sin(uTime * 0.45 + 6.2831 * rnd) - f;
        float d = length(pt);
        if (d < d1) { d2 = d1; d1 = d; bestPt = pt; bestId = id; }
        else if (d < d2) { d2 = d; }
      }
    }
    float lead = smoothstep(0.03, 0.085, d2 - d1);
    vec2 refractUv = uv + bestPt * (0.012 / vec2(aspect, 1.0));
    vec3 pane = tap(refractUv) * 1.12 + bloom * 0.38;
    float hSeed = hash21(bestId * 3.7);
    vec3 jewel = 0.55 + 0.45 * cos(6.2831 * (hSeed + vec3(0.0, 0.33, 0.67)));
    float y = luma(pane);
    vec3 stained = mix(pane, pane * (0.55 + 0.95 * jewel) + jewel * y * 0.42, 0.72);
    vec3 came = vec3(0.02, 0.025, 0.04) + vec3(0.85, 0.68, 0.36) * (1.0 - lead) * smoothstep(0.25, 0.9, y) * 0.45;
    col = mix(came, stained, lead);
  } else if (mode == 9) {
    float logR = log(max(0.04, rad));
    float ang = atan(centered.y, centered.x);
    float twist = logR * 1.55 + ang * 0.31831 - uTime * 0.24;
    float recR = exp(mod(twist, 1.0) * 1.05 - 0.52);
    float recA = ang + logR * 0.62 + uTime * 0.12;
    vec2 dUv = 0.5 + vec2(cos(recA), sin(recA)) * (recR * 0.52) / vec2(aspect, 1.0);
    vec2 disp = vec2(cos(recA), sin(recA)) * 0.004;
    vec3 droste = vec3(tap(dUv + disp).r, tap(dUv).g, tap(dUv - disp).b) * 1.15;
    float portalMask = smoothstep(0.18, 0.38, rad);
    vec3 irisRing = mix(vec3(0.45, 0.88, 1.0), vec3(1.0, 0.76, 0.38), uWarmth) * exp(-abs(rad - 0.35) * 44.0) * 0.42;
    col = mix(src + bloom * 0.16, max(src * 0.55, droste), portalMask * 0.94) + irisRing;
  } else if (mode == 10) {
    vec2 g = centered * 6.5;
    vec2 cell = floor(g), f = fract(g);
    float d1 = 8.0, d2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 n = vec2(float(i), float(j));
        vec2 id = cell + n;
        vec2 pt = n + 0.5 + 0.42 * (vec2(hash21(id + 2.1), hash21(id + 9.4)) - 0.5) - f;
        float d = length(pt);
        if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
      }
    }
    float crack = 1.0 - smoothstep(0.015, 0.068, d2 - d1);
    float shimmer = 0.75 + 0.25 * sin(uTime * 2.2 + rad * 18.0);
    vec3 glaze = mix(vec3(0.02, 0.04, 0.09), src * 1.18 + bloom * 0.22, 0.86);
    vec3 gold24k = mix(vec3(1.0, 0.72, 0.22), vec3(1.0, 0.95, 0.72), smoothstep(0.2, 0.9, luma(src + bloom))) * shimmer;
    col = mix(glaze, gold24k * (0.65 + 0.95 * luma(src + bloom) + 0.35 * uLock), crack * (0.55 + 0.45 * smoothstep(0.06, 0.48, rad)));
  } else if (mode == 11) {
    vec2 cuv = uv * 2.0 - 1.0;
    cuv *= 1.0 + 0.08 * dot(cuv, cuv);
    vec2 puv = cuv * 0.5 + 0.5;
    vec3 ps = tap(puv) + softBloom(puv, px * 1.5) * 0.72;
    float y = clamp(luma(ps) * 1.32, 0.0, 1.4);
    float scan = 0.84 + 0.16 * sin(gl_FragCoord.y * 2.6);
    vec3 phos = mix(vec3(0.06, 0.95, 0.58), vec3(1.0, 0.78, 0.36), uWarmth * 0.45);
    col = phos * pow(y, 0.86) * scan + vec3(0.75, 1.0, 0.9) * smoothstep(0.85, 1.35, y) * 0.55;
  } else if (mode == 12) {
    vec2 rip = vec2(sin(centered.y * 16.0 + uTime * 1.25), cos(centered.x * 16.0 - uTime * 0.95)) * 0.0045;
    vec3 wSrc = vec3(tap(uv + rip * 1.2).r, tap(uv + rip * 0.5).g, tap(uv - rip).b);
    vec2 q = centered * 8.0;
    float c1 = sin(q.x + uTime * 0.8 + cos(q.y * 1.3 - uTime * 0.6));
    float c2 = cos(q.y - uTime * 0.7 + sin(q.x * 1.4 + uTime * 0.5));
    float caus = pow(max(0.0, 0.5 + 0.5 * c1 * c2), 4.0);
    vec3 pearl = 0.55 + 0.45 * cos(6.2831 * (rad * 0.9 + caus * 0.5 + uTime * 0.08 + vec3(0.0, 0.33, 0.67)));
    col = wSrc * 1.08 + pearl * caus * (0.26 + 0.55 * luma(wSrc + bloom)) + bloom * 0.25;
  } else if (mode == 13) {
    float y = luma(src);
    float inv = 1.0 - exp(-y * 2.2);
    float flareAng = atan(centered.y, centered.x);
    float diamond = exp(-abs(rad - 0.34) * 38.0) * (0.35 + 0.65 * pow(max(0.0, cos(flareAng - 0.72 + uTime * 0.12)), 8.0));
    vec3 corona = mix(vec3(0.42, 0.82, 1.0), vec3(1.0, 0.68, 0.28), uWarmth);
    vec3 rimCol = mix(vec3(0.04, 0.05, 0.10), corona * 1.45, smoothstep(0.08, 0.72, inv));
    col = mix(src * 0.35, rimCol, 0.72) + vec3(1.0, 0.96, 0.88) * diamond * (0.85 + 0.65 * uLock) + bloom * corona * 0.42;
  } else if (mode == 14) {
    // 14 · Thin-Film Soap-Bubble Iridescence: optical path-difference rainbow fringes
    float tl = luma(tap(uv + vec2(-1.6, 1.6) * px));
    float br = luma(tap(uv + vec2(1.6, -1.6) * px));
    float tr = luma(tap(uv + vec2(1.6, 1.6) * px));
    float bl = luma(tap(uv + vec2(-1.6, -1.6) * px));
    float edge = clamp(length(vec2(tr - bl, tl - br)) * 4.5, 0.0, 1.0);
    float y = luma(src + bloom * 0.35);
    float opd = y * 3.4 + rad * 2.2 + sin(centered.x * 7.0 + uTime * 0.6) * 0.45 + cos(centered.y * 6.0 - uTime * 0.45) * 0.45;
    vec3 film = 0.54 + 0.46 * cos(6.283185 * (opd + vec3(0.0, 0.33, 0.67)));
    float sheen = smoothstep(0.06, 0.85, y) * 0.68 + edge * 0.72;
    vec3 raw = mix(src * 0.78, src * 0.58 + film * (0.26 + 0.78 * min(y, 1.0)) + film * edge * 0.55, clamp(sheen, 0.0, 1.0)) + bloom * film * 0.24;
    col = raw / (vec3(1.0) + raw * 0.42);
  } else if (mode == 15) {
    // 15 · Chagall Cobalt Night Gouache: impasto ultramarine brushstrokes + cadmium-gold glow
    vec2 brushUv = uv + vec2(sin(uv.y * 68.0 + uTime * 0.25), cos(uv.x * 54.0 - uTime * 0.2)) * 0.0024;
    vec3 p0 = tap(brushUv);
    vec3 p1 = tap(brushUv + vec2(3.5, 1.5) * px);
    vec3 p2 = tap(brushUv - vec2(3.5, 1.5) * px);
    vec3 dab = (p0 * 0.5 + (p1 + p2) * 0.25) + bloom * 0.34;
    float y = clamp(luma(dab) * 1.24, 0.0, 1.2);
    float weave = 0.94 + 0.06 * sin(gl_FragCoord.x * 1.7) * cos(gl_FragCoord.y * 1.7);
    vec3 cobalt = vec3(0.05, 0.11, 0.34);
    vec3 ultramarine = vec3(0.16, 0.34, 0.78);
    vec3 cadmium = mix(vec3(1.0, 0.76, 0.26), vec3(1.0, 0.46, 0.58), smoothstep(0.3, 0.9, rad));
    vec3 painted = mix(cobalt, ultramarine, smoothstep(0.04, 0.42, y));
    painted = mix(painted, cadmium * 1.18, smoothstep(0.32, 0.86, y));
    col = mix(painted, painted + vec3(1.0, 0.96, 0.84) * smoothstep(0.75, 1.15, y), 0.75) * weave;
  } else if (mode == 16) {
    // Log-polar tracks. Distances are in screen pixels, continuous across the angle seam.
    float r = max(rad, 0.1);
    float scale = r * uResolution.y;
    float angle = atan(centered.y, centered.x + 1e-7);
    float orbit = log(r / 0.36) * 6.0;
    float ring = floor(orbit + 0.5);
    float dr = (orbit - ring) * scale / 6.0;
    float sector = (angle + 0.013 * uTime) * (24.0 / 6.2831853) + ring * 0.37;
    float spacing = scale * (6.2831853 / 24.0);
    float arc = (fract(sector) - 0.5) * spacing;
    float seed = hash21(vec2(mod(floor(sector), 24.0), ring));
    float extent = spacing * (0.25 + 0.2 * seed);
    float jog = clamp(abs(arc) - extent + 7.0, 0.0, 7.0);
    float track = hairline(dr - jog) * (1.0 - smoothstep(extent, extent + 1.0, abs(arc)));
    float bus = hairline(dr + 4.0) + 0.45 * hairline(dr + 7.0);
    float ticks = abs(fract(sector * 12.0 + 0.5) - 0.5) * spacing / 12.0;
    float depth = mix(4.0, 11.0, step(0.5, cos(sector * 12.56637)));
    float vernier = hairline(ticks) * smoothstep(7.0, 8.0, -dr) * (1.0 - smoothstep(depth + 7.0, depth + 8.0, -dr));
    vec2 via = abs(vec2(abs(arc) - extent, dr - 7.0));
    float pulse = 0.5 + 0.5 * sin(uTime * 2.7 + seed * 31.0);
    float node = hairline(via.x + via.y - 3.6) + exp(-dot(via, via) * 0.36);
    float field = smoothstep(0.28, 0.47, rad);
    float light = track * 0.58 + bus * 0.27 + vernier * 0.46;
    light += step(0.35, seed) * (node * 0.72 + exp(-length(via) * 0.16) * 0.52) * (0.42 + pulse);
    vec3 cyan = vec3(0.19, 0.87, 1.0), gold = vec3(1.0, 0.67, 0.26);
    vec3 wire = mix(cyan, gold, smoothstep(0.24, 0.76, fract(seed * 3.7) + 0.34 * (uWarmth - 0.5)));

    // Sobel gradient at the instrument's bright edges.
    float tl = luma(tap(uv + px * vec2(-1, 1))), tr = luma(tap(uv + px));
    float bl = luma(tap(uv - px)), br = luma(tap(uv + px * vec2(1, -1)));
    float dx = luma(tap(uv + vec2(px.x, 0))) - luma(tap(uv - vec2(px.x, 0)));
    float dy = luma(tap(uv + vec2(0, px.y))) - luma(tap(uv - vec2(0, px.y)));
    vec2 grad = vec2(tr + br - tl - bl, tl + tr - bl - br) + 2.0 * vec2(dx, dy);
    float rim = smoothstep(0.24, 2.1, length(grad)) * smoothstep(0.05, 0.46, luma(src + bloom));
    col = shoulder(src + wire * light * field + mix(cyan, gold, uWarmth) * rim * (0.11 + 0.16 * uLock));
  } else if (mode == 17) {
    // Two rising thermal layers, with a quiet axial region.
    float heat = smoothstep(0.17, 0.82, uWarmth);
    float field = smoothstep(0.07, 0.62, rad);
    vec2 p = centered * vec2(13.0, 22.0) - vec2(0.17, 1.24) * uTime;
    float air = sin(p.y + 1.8 * sin(p.x + p.y * 0.23)) + 0.48 * sin(2.4 * p.y - p.x);
    vec2 wave = vec2(air, sin(p.y * 1.6 + cos(p.x * 2.0) + air) + 0.4 * sin(p.y * 4.0));
    vec3 ray = tap(uv + wave * (0.0038 * field) / vec2(aspect, 1.0));
    vec3 sun = mix(vec3(0.43, 0.73, 1.0), vec3(1.0, 0.54, 0.17), heat);
    float y = luma(ray);
    vec3 sand = mix(sun * 1.5, vec3(1.24, 1.17, 1.11), smoothstep(0.22, 1.0, y));
    vec3 grade = mix(ray, sand * y, 0.74) + sun * bloom * 0.28;
    float haze = exp(-abs(centered.y + 0.13 + 0.02 * air) * 4.2);
    grade += sun * (0.028 + 0.12 * haze) * field;

    // One suspended glint per cell. Keep its halo clear of the cell boundary.
    vec2 dust = centered * 14.0 - vec2(0.085, 0.15) * uTime;
    vec2 id = floor(dust);
    float seed = hash21(id);
    vec2 offset = vec2(seed, hash21(id + 7.2)) - 0.5;
    offset += 0.13 * sin(vec2(0.83, 0.51) * uTime + seed * 43.0);
    float d = length(fract(dust) - 0.5 - offset * 0.57) * uResolution.y / 14.0;
    float blink = 0.5 + 0.5 * cos(seed * 71.0 + uTime * (0.9 + seed));
    float spark = 1.0 - smoothstep(0.08, 0.85 + seed, d);
    grade += sun * (spark + 0.22 * exp(-0.65 * d)) * (0.13 + blink * blink) * (0.24 + field);
    col = shoulder(grade);
  } else if (mode == 18) {
    // A folded aperture with twelve facets, each catching a different wavelength.
    float angle = atan(centered.y, centered.x + 1e-7) + 0.032 * uTime;
    const float pitch = 6.2831853 / 12.0;
    float facet = floor(angle / pitch + 0.5);
    float dist = rad * cos(angle - facet * pitch) - 0.30;
    float crease = dist * uResolution.y;
    float plane = smoothstep(-0.012, 0.062, dist);
    float level = sqrt(luma(src)) * 6.0;
    float aa = clamp(fwidth(level) * 0.5, 0.006, 0.32);
    float stepped = (floor(level) + smoothstep(0.5 - aa, 0.5 + aa, fract(level))) / 6.0;
    float strata = fract(dist * 12.0 + 0.24 * sin(angle * 6.0));
    float rule = hairline((strata - 0.5) * uResolution.y / 12.0);
    float slope = mix(-0.56, 0.56, mod(facet, 2.0));
    float engrave = dot(gl_FragCoord.xy, vec2(1.0, slope)) * 0.205;
    float hatch = hairline((fract(engrave) - 0.5) / 0.205);
    vec3 copper = mix(vec3(0.72, 0.43, 0.35), vec3(1.0, 0.52, 0.21), uWarmth);
    vec3 ink = vec3(0.025, 0.037, 0.073);
    float band = floor(strata * 4.0) * 0.025;
    vec3 printColor = mix(ink, copper, stepped + band + 0.14 * rule);
    printColor = mix(printColor, vec3(0.99, 0.88, 0.65), smoothstep(0.59, 1.0, stepped));
    printColor += copper * hatch * (0.075 + band - 0.39 * stepped);
    float path = angle * 5.0 + 0.46 * crease - uTime * 1.6;
    vec3 prism = 0.58 + 0.42 * cos(path + vec3(0.0, 2.09, 4.19));
    float flash = 0.55 + 0.45 * cos(facet * 2.618 - uTime);
    float edge = hairline(crease) + 0.45 * hairline(crease - 4.0);
    vec3 fold = prism * (edge + (0.29 + flash * 0.46) * exp(-abs(crease) * 0.15));
    // Reserve the grain amplitude only at the very top of the aperture highlights.
    vec3 clear = src - 0.016 * smoothstep(vec3(0.91), vec3(1.0), src);
    col = mix(clear, shoulder(mix(src, printColor, plane) + fold), smoothstep(-0.042, -0.014, dist));
  } else if (mode == 19) {
    // Nested flowing sine fields bend both the scene and the reflected nacre.
    float field = smoothstep(0.06, 0.60, rad);
    vec2 p = centered * 6.5;
    float t = uTime * 0.38;
    vec2 tide = sin(p.yx + vec2(t, -t) + 1.2 * cos(p + vec2(-0.7, 0.65) * t));
    vec2 flow = cos(1.62 * p + 1.85 * tide - t);
    vec2 normal = 0.56 * tide + 0.44 * flow;
    vec2 bend = normal * (0.001 + 0.011 * field) / vec2(aspect, 1.0);
    vec3 ray = tap(uv + bend);
    float y = luma(ray);
    float rim = smoothstep(0.018, 0.31, abs(y - luma(bloom)) + fwidth(y) * 0.42);
    float fresnel = dot(normal, normal) * 0.5;
    float path = p.x * 0.65 + p.y + dot(flow, vec2(1.3, -1.6)) + 2.0 * tide.x + t;
    vec3 opal = 0.55 + 0.45 * cos(path + y * 8.0 + fresnel * 4.0 + vec3(0.0, 2.09, 4.19));
    vec3 teal = vec3(0.06, 0.94, 0.86), amber = vec3(1.0, 0.59, 0.19);
    float glint = 0.5 + 0.5 * sin(path * 0.68 - t);
    vec3 metal = mix(teal, amber, smoothstep(0.19, 0.84, 0.78 * glint + 0.53 * uWarmth - 0.14));
    float ribbon = abs(sin(path + y * 2.2));
    float shine = exp(-ribbon * 8.0) + 0.72 * exp(-ribbon * 38.0);
    vec3 silk = metal * (0.08 + shine * (0.34 + 0.22 * uLock)) * (0.26 + fresnel);
    vec3 glaze = opal * (rim * 0.52 + fresnel * (0.18 * field + y * 0.28));
    col = shoulder(ray + glaze + silk * field + bloom * metal * 0.28);
  }
  return col;
}

void main() {
  vec2 px = 1.0 / max(vec2(1.0), uResolution);
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  float rad = length(centered);
  vec3 src = tap(vUv);
  vec3 bloom = softBloom(vUv, px);
  vec3 col = evalLens(uMode, vUv, px, aspect, centered, rad, src, bloom);
  if (uBlend > 0.001 && uModeB != uMode) {
    vec3 colB = evalLens(uModeB, vUv, px, aspect, centered, rad, src, bloom);
    col = mix(col, colB, clamp(uBlend, 0.0, 1.0));
  }

  // Subtle Zeiss optical vignette & film grain
  float vig = 1.0 - smoothstep(0.52, 1.12, rad) * 0.26;
  float grain = (hash21(floor(gl_FragCoord.xy) + floor(uTime * 18.0) * 7.3) - 0.5) * 0.024;
  gl_FragColor = vec4(max(vec3(0.0), col * vig + grain), 1.0);
}
`,Be=Math.PI*2;class ra{constructor(a){this.host=a,this.canvas=document.createElement("canvas"),this.canvas.className="mgs-3d-vector-hud",this.canvas.hidden=!0,this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize()}canvas;ctx;enabled=!1;history=[];setEnabled(a){this.enabled=a,this.canvas.hidden=!a,a&&this.resize()}isEnabled(){return this.enabled}resize(){const a=Math.max(2,this.host.clientWidth||1280),e=Math.max(2,this.host.clientHeight||720),i=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(a*i),this.canvas.height=Math.round(e*i)}render(a){const e=!!(a.gameplaySnap&&(a.gameplaySnap.active||a.gameplaySnap.burst01>.01)),i=!!(a.tactile&&(a.tactile.shiftTuning||a.tactile.rippleAge01<1));if(!this.enabled&&!e&&!i){this.canvas.hidden||(this.canvas.hidden=!0);return}this.canvas.hidden&&(this.canvas.hidden=!1,this.resize());const s=Math.min(window.devicePixelRatio||1,2),o=this.canvas.width/s,r=this.canvas.height/s,n=this.ctx;if(n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,o,r),!this.enabled){a.gameplaySnap&&ke(n,o,r,a.gameplaySnap,a.warmth01),a.tactile&&pt(n,o,r,a.tactile,a.tuneA,a.tuneB,a.warmth01);return}this.history.push(a.lock01),this.history.length>72&&this.history.shift();const l=Math.max(0,Math.min(1,(a.warmth01-.18)/.72)),c=l>.38?"#f4bd78":"#8ee2ff",h=l>.38?"rgba(244, 189, 120, 0.30)":"rgba(142, 226, 255, 0.30)",d="#8be9c0",f=o*.5,w=r*.49,g=Math.min(o,r)*.35;n.save(),n.strokeStyle=h,n.lineWidth=1,n.beginPath(),n.arc(f,w,g,-.55,.55),n.stroke(),n.beginPath(),n.arc(f,w,g,Math.PI-.55,Math.PI+.55),n.stroke();const b=(a.orbitYaw*180/Math.PI%360+360)%360,p=a.orbitPitch*180/Math.PI;for(let T=-8;T<=8;T++){const C=T*.068,_=T%4===0,A=_?10:5;n.strokeStyle=_?c:h,n.beginPath(),n.moveTo(f+Math.cos(C)*(g+2),w+Math.sin(C)*(g+2)),n.lineTo(f+Math.cos(C)*(g+2+A),w+Math.sin(C)*(g+2+A)),n.moveTo(f-Math.cos(C)*(g+2),w+Math.sin(C)*(g+2)),n.lineTo(f-Math.cos(C)*(g+2+A),w+Math.sin(C)*(g+2+A)),n.stroke()}const v=-Math.PI*.5+(a.tuneA-.5)*1.8,u=Math.PI*.5+(a.tuneB-.5)*1.8,m=(T,C,_)=>{const A=f+Math.cos(T)*(g-6),B=w+Math.sin(T)*(g-6),E=f+Math.cos(T)*(g+22),U=w+Math.sin(T)*(g+22);n.strokeStyle=_,n.lineWidth=1.6,n.beginPath(),n.moveTo(A,B),n.lineTo(E,U),n.stroke(),n.fillStyle=_,n.beginPath(),n.arc(E,U,3,0,Be),n.fill(),n.font="600 9.5px ui-monospace, monospace",n.fillText(C,E+(Math.cos(T)>=0?7:-58),U+3)};m(v,`A ${(a.tuneA*100).toFixed(0)}%`,c),m(u,`B ${(a.tuneB*100).toFixed(0)}%`,d);const y=o-210,M=92,x=186,P=54;n.fillStyle="rgba(4, 9, 17, 0.72)",n.fillRect(y,M,x,P),n.strokeStyle=h,n.lineWidth=1,n.strokeRect(y,M,x,P),n.font="600 9px ui-monospace, monospace",n.fillStyle=c,n.fillText(`AZ ${b.toFixed(1)}° · EL ${p.toFixed(1)}°`,y+8,M+13),n.strokeStyle=a.lock01>.8?d:c,n.lineWidth=1.5,n.beginPath(),this.history.forEach((T,C)=>{const _=y+8+C/71*(x-16),A=M+P-8-T*28;C===0?n.moveTo(_,A):n.lineTo(_,A)}),n.stroke();const S=gt[a.minigameId]??"ZEISS 3D INSTRUMENT TELEMETRY";n.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="rgba(196, 224, 248, 0.84)",n.fillText(S,24,r-86),n.fillStyle=a.lock01>.82?d:c,n.fillText(`LIVE RESONANCE ${(a.lock01*100).toFixed(1)}% · VECTOR OVERLAY ACTIVE`,24,r-70),n.restore(),a.gameplaySnap&&ke(n,o,r,a.gameplaySnap,a.warmth01),a.tactile&&pt(n,o,r,a.tactile,a.tuneA,a.tuneB,a.warmth01)}dispose(){this.canvas.remove()}}function pt(t,a,e,i,s,o,r){const n=Math.max(0,Math.min(1,(r-.18)/.72)),l=n>.38?"244, 189, 120":"142, 226, 255";if(t.save(),i.rippleAge01<1){const c=1-i.rippleAge01,h=i.rippleX01*a,d=i.rippleY01*e,f=10+i.rippleAge01*48;t.strokeStyle=`rgba(${l}, ${(c*.78).toFixed(2)})`,t.lineWidth=1.6,t.beginPath(),t.arc(h,d,f,0,Be),t.stroke(),t.strokeStyle=`rgba(139, 233, 192, ${(c*.45).toFixed(2)})`,t.lineWidth=1,t.beginPath(),t.arc(h,d,f*.56,0,Be),t.stroke()}if(i.shiftTuning){const c=i.pointerX01*a,h=i.pointerY01*e;t.strokeStyle=`rgba(${l}, 0.72)`,t.lineWidth=1.2,t.beginPath(),t.arc(c,h,24,0,Be),t.moveTo(c-36,h),t.lineTo(c-10,h),t.moveTo(c+10,h),t.lineTo(c+36,h),t.moveTo(c,h-36),t.lineTo(c,h-10),t.moveTo(c,h+10),t.lineTo(c,h+36),t.stroke(),t.font="600 9.5px ui-monospace, monospace",t.fillStyle=n>.38?"#f4bd78":"#8ee2ff",t.fillText(`TUNE A ${Math.round(s*100)}% · B ${Math.round(o*100)}%`,c+30,h-14)}t.restore()}const Ve={zeiss:0,cyanotype:1,infrared:2,prism_chromatic:3,oneiric_dream:4,kaleido_mandala:5,liquid_mercury:6,risograph_gold:7,stained_glass:8,droste_spiral:9,kintsugi_gold:10,phosphor_crt:11,opaline_caustics:12,eclipse_corona:13,soap_iridescence:14,chagall_gouache:15,sophon_circuit:16,spice_mirage:17,dimensional_foil:18,solaris_opal:19,robed_candle_chiaroscuro:20,hyperbolic_escher_tile:21,biolum_mycelium_glow:22,astral_gold_astrolabe:23};class fa{constructor(a,e={}){this.host=a,this.cb=e,this.reducedMotionQuery=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.renderer=new It({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(263951,1),this.renderer.toneMapping=Et,this.renderer.toneMappingExposure=1.12,this.host.appendChild(this.renderer.domElement),this.scene=new at,this.scene.fog=new $t(263951,.036),this.camera=new Dt(46,16/9,.1,160),this.renderTarget=new Gt(1280,720,{minFilter:st,magFilter:st,format:Ut,type:Yt,depthBuffer:!0}),this.postScene=new at,this.postCam=new Xt(-1,1,1,-1,0,1),this.postMat=new I({vertexShader:ia,fragmentShader:na,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.renderTarget.texture},uResolution:{value:new R(1280,720)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postQuad=new q(new F(2,2),this.postMat),this.postScene.add(this.postQuad);const i=1400,s=new Float32Array(i*3),o=new Float32Array(i*3);for(let c=0;c<i;c++){const h=24+c*73%58,d=c*2.39996%(Math.PI*2),f=Math.acos(1-2*((c+.5)/i));s[c*3]=h*Math.sin(f)*Math.cos(d),s[c*3+1]=h*Math.cos(f),s[c*3+2]=h*Math.sin(f)*Math.sin(d);const w=c%3===0;o[c*3]=w?1:.72,o[c*3+1]=w?.88:.86,o[c*3+2]=w?.72:1}const r=new me;r.setAttribute("position",new ve(s,3)),r.setAttribute("color",new ve(o,3));const n=new mt({size:.16,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,blending:N});this.starPoints=new ae(r,n),this.scene.add(this.starPoints),this.backdrop=new Ht,this.scene.add(this.backdrop.root),this.vectorHud=new ra(this.host),this.ambientLight=new Vt(7177384,.75),this.keyLight=new kt(16768944,1.85),this.keyLight.position.set(5,7,6),this.rimLight=new it(7657727,2.2,28,1.4),this.rimLight.position.set(-5,3,-5),this.fillLight=new it(15906155,1.4,24,1.5),this.fillLight.position.set(4,-3,3),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.fillLight);const l=this.renderer.domElement;l.style.cursor="grab",this.onResizeBound=()=>this.resize(),this.onPointerDownBound=c=>{this.dragging=!0,this.shiftDrag=c.shiftKey||c.button===2,this.lastPtrX=c.clientX,this.lastPtrY=c.clientY;const h=l.getBoundingClientRect();h.width>0&&h.height>0&&(this.rippleX01=(c.clientX-h.left)/h.width,this.rippleY01=(c.clientY-h.top)/h.height,this.rippleAge01=0),l.style.cursor=this.shiftDrag?"crosshair":"grabbing",l.setPointerCapture?.(c.pointerId)},this.onPointerMoveBound=c=>{const h=l.getBoundingClientRect();if(h.width>0&&h.height>0&&(this.pointerX=(c.clientX-h.left)/h.width*2-1,this.pointerY=(c.clientY-h.top)/h.height*2-1),!this.dragging)return;const d=c.clientX-this.lastPtrX,f=c.clientY-this.lastPtrY;this.lastPtrX=c.clientX,this.lastPtrY=c.clientY,this.shiftDrag||c.shiftKey?this.cb.onDialDrag?.(d*.0028,-f*.0028):(this.orbitYaw-=d*.0065,this.orbitPitch=Math.max(-.95,Math.min(.95,this.orbitPitch+f*.0055)))},this.onPointerUpBound=()=>{this.dragging=!1,this.shiftDrag=!1,l.style.cursor="grab"},this.onWheelBound=c=>{c.preventDefault(),this.zoomScale=Math.max(.55,Math.min(1.85,this.zoomScale*(1+c.deltaY*.001)))},l.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),l.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound),this.resize()}renderer;scene;camera;renderTarget;postScene;postCam;postMat;postQuad;starPoints;backdrop;vectorHud;ambientLight;keyLight;rimLight;fillLight;activeRig=null;minigameId="wave_shaper";slot="b";tune01=.38;tuneB01=.54;warmth01=.85;opticalGrade="zeiss";gameplaySnap=null;lastLock=0;pointerX=0;pointerY=0;rippleX01=.5;rippleY01=.5;rippleAge01=1;baseCamPos=new D(0,1.8,5.4);lookAtPos=new D(0,0,0);orbitYaw=0;orbitPitch=0;zoomScale=1;autoOrbit=!1;dragging=!1;shiftDrag=!1;lastPtrX=0;lastPtrY=0;active=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;reducedMotionQuery;onResizeBound;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onWheelBound;loadConcept(a,e){this.disposeActiveRig(),this.minigameId=a,this.slot=e;const i=oa(a,e);return this.activeRig=i,this.scene.add(i.root),this.baseCamPos.set(i.cameraPos[0],i.cameraPos[1],i.cameraPos[2]),this.lookAtPos.set(i.cameraLookAt[0],i.cameraLookAt[1],i.cameraLookAt[2]),this.camera.fov=i.fov,this.camera.updateProjectionMatrix(),this.orbitYaw=0,this.orbitPitch=0,this.zoomScale=1,this.elapsed=0,{tuneLabel:i.tuneLabel,tuneBLabel:i.tuneBLabel}}getActiveKey(){return`${this.minigameId}:${this.slot}`}setParams(a,e,i){this.tune01=a,this.tuneB01=e,this.warmth01=i}setOpticalGrade(a){this.opticalGrade=a,this.postMat.uniforms.uMode.value=Ve[a]??0}setOpticalAlchemy(a,e){this.postMat.uniforms.uModeB.value=Ve[a]??0,this.postMat.uniforms.uBlend.value=Math.max(0,Math.min(1,e))}setBackdrop(a){this.backdrop.setMode(a)}setVectorsVisible(a){this.vectorHud.setEnabled(a)}setGameplaySnapshot(a){this.gameplaySnap=a}setAutoOrbit(a){this.autoOrbit=a}setCameraPreset(a){a==="hero"?this.setOrbit(0,0,1):a==="top"?this.setOrbit(.15,-.78,1.08):a==="macro"?this.setOrbit(.32,-.1,.64):a==="side"&&this.setOrbit(1.18,-.12,1.02)}setOrbit(a,e,i=1){this.orbitYaw=a,this.orbitPitch=Math.max(-.95,Math.min(.95,e)),this.zoomScale=Math.max(.55,Math.min(1.85,i))}findLockTarget(){if(!this.activeRig)return[.66,.52];let a=.5,e=.5,i=-1;const s=(o,r)=>this.activeRig.update({t:this.elapsed,tune01:o,tuneB01:r,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!0});for(let o=0;o<=10;o++)for(let r=0;r<=10;r++){const n=o/10,l=r/10,c=s(n,l);c>i&&(i=c,a=n,e=l)}for(let o=.05;o>=.008;o*=.45)for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++){const l=Math.max(0,Math.min(1,a+r*o)),c=Math.max(0,Math.min(1,e+n*o)),h=s(l,c);h>i&&(i=h,a=l,e=c)}return[a,e]}setActive(a){this.disposed||this.active===a||(this.active=a,a?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const a=Math.max(2,this.host.clientWidth||1280),e=Math.max(2,this.host.clientHeight||720),i=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=a/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(a,e,!1);const s=Math.max(2,Math.round(a*i)),o=Math.max(2,Math.round(e*i));this.renderTarget.setSize(s,o),this.postMat.uniforms.uResolution.value.set(s,o),this.vectorHud.resize()}loop=a=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.06,Math.max(.001,(a-this.lastMs)/1e3));this.lastMs=a;const i=!!this.reducedMotionQuery?.matches;i||(this.elapsed+=e,this.autoOrbit&&!this.dragging&&(this.orbitYaw+=e*.34)),this.rippleAge01<1&&(this.rippleAge01=Math.min(1,this.rippleAge01+e*2.4));const s=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));this.keyLight.color.setRGB(.68+s*.32,.84+s*.04,1-s*.28),this.fillLight.color.setRGB(.42+s*.54,.68+s*.06,.96-s*.52),this.rimLight.color.setRGB(.45+s*.12,.84,1);const o=this.baseCamPos.clone().sub(this.lookAtPos).multiplyScalar(this.zoomScale),r=new Ot().setFromVector3(o);if(r.theta+=this.orbitYaw+(i?0:Math.sin(this.elapsed*.22)*.05),r.phi=Math.max(.18,Math.min(Math.PI-.18,r.phi+this.orbitPitch)),o.setFromSpherical(r),this.camera.position.copy(this.lookAtPos).add(o),this.camera.lookAt(this.lookAtPos),this.starPoints.rotation.y=this.elapsed*.012,this.backdrop.update(this.elapsed,this.warmth01),this.activeRig){const n=this.activeRig.update({t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:this.pointerX,pointerY:this.pointerY,reducedMotion:i});this.lastLock=Math.max(0,Math.min(1,n)),this.cb.onLockChange?.(this.lastLock)}this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=s,this.postMat.uniforms.uLock.value=this.lastLock,this.postMat.uniforms.uMode.value=Ve[this.opticalGrade]??0,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam),this.vectorHud.render({minigameId:this.minigameId,tuneA:this.tune01,tuneB:this.tuneB01,lock01:this.lastLock,warmth01:this.warmth01,orbitYaw:this.orbitYaw,orbitPitch:this.orbitPitch,elapsed:this.elapsed,gameplaySnap:this.gameplaySnap,tactile:{pointerX01:(this.pointerX+1)*.5,pointerY01:(this.pointerY+1)*.5,shiftTuning:this.dragging&&this.shiftDrag,rippleX01:this.rippleX01,rippleY01:this.rippleY01,rippleAge01:this.rippleAge01}})};disposeActiveRig(){this.activeRig&&(this.scene.remove(this.activeRig.root),this.activeRig.dispose(),this.activeRig=null)}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0,this.disposeActiveRig(),this.vectorHud.dispose(),this.backdrop.dispose(),this.renderTarget.dispose(),this.postQuad.geometry.dispose(),this.postMat.dispose(),this.starPoints.geometry.dispose(),this.starPoints.material.dispose();const a=this.renderer.domElement;a.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),a.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("resize",this.onResizeBound),this.renderer.dispose(),a.remove()}}export{da as M,fa as a,ma as b,na as c,ia as d,oa as e,pa as g};
