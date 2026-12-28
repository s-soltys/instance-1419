import{M as de,m as Se,C as q,r as Ge,V as Z,s as ge,t as xe,u as Pe,v as Re,n as me,U as Te,l as _e,w as Ae,x as Be,y as Xe,z as se,c as ce,J as Ve,D as Oe,H as He,o as Le,g as Ce,d as Q,G as B,K as Ye,B as we,F as ye,P as be,A as ze,b as Ze,N as Ee,O as Ne,Q as ue,q as Ie,T as qe,e as Qe,f as Je,S as Me,X as Ke,Y as $e}from"./three-PvofbLFm.js";import{m as et}from"./index-DbkhAd4c.js";import"./phaser-C0GVeCTV.js";class J extends de{constructor(r,t={}){super(r),this.isReflector=!0,this.type="Reflector",this.camera=new Se;const a=this,M=t.color!==void 0?new q(t.color):new q(8355711),b=t.textureWidth||512,x=t.textureHeight||512,C=t.clipBias||0,h=t.shader||J.ReflectorShader,U=t.multisample!==void 0?t.multisample:4,o=new Ge,c=new Z,l=new Z,j=new Z,w=new ge,v=new Z(0,0,-1),z=new xe,S=new Z,k=new Z,g=new xe,P=new ge,m=this.camera,W=new Pe(b,x,{samples:U,type:Re}),G=new me({name:h.name!==void 0?h.name:"unspecified",uniforms:Te.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});G.uniforms.tDiffuse.value=W.texture,G.uniforms.color.value=M,G.uniforms.textureMatrix.value=P,this.material=G,this.onBeforeRender=function(y,K,O){if(l.setFromMatrixPosition(a.matrixWorld),j.setFromMatrixPosition(O.matrixWorld),w.extractRotation(a.matrixWorld),c.set(0,0,1),c.applyMatrix4(w),S.subVectors(l,j),S.dot(c)>0)return;S.reflect(c).negate(),S.add(l),w.extractRotation(O.matrixWorld),v.set(0,0,-1),v.applyMatrix4(w),v.add(j),k.subVectors(l,v),k.reflect(c).negate(),k.add(l),m.position.copy(S),m.up.set(0,1,0),m.up.applyMatrix4(w),m.up.reflect(c),m.lookAt(k),m.far=O.far,m.updateMatrixWorld(),m.projectionMatrix.copy(O.projectionMatrix),P.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),P.multiply(m.projectionMatrix),P.multiply(m.matrixWorldInverse),P.multiply(a.matrixWorld),o.setFromNormalAndCoplanarPoint(c,l),o.applyMatrix4(m.matrixWorldInverse),z.set(o.normal.x,o.normal.y,o.normal.z,o.constant);const D=m.projectionMatrix;g.x=(Math.sign(z.x)+D.elements[8])/D.elements[0],g.y=(Math.sign(z.y)+D.elements[9])/D.elements[5],g.z=-1,g.w=(1+D.elements[10])/D.elements[14],z.multiplyScalar(2/z.dot(g)),D.elements[2]=z.x,D.elements[6]=z.y,D.elements[10]=z.z+1-C,D.elements[14]=z.w,a.visible=!1;const $=y.getRenderTarget(),ee=y.xr.enabled,te=y.shadowMap.autoUpdate;y.xr.enabled=!1,y.shadowMap.autoUpdate=!1,y.setRenderTarget(W),y.state.buffers.depth.setMask(!0),y.autoClear===!1&&y.clear(),y.render(K,m),y.xr.enabled=ee,y.shadowMap.autoUpdate=te,y.setRenderTarget($);const N=O.viewport;N!==void 0&&y.state.viewport(N),a.visible=!0},this.getRenderTarget=function(){return W},this.dispose=function(){W.dispose(),a.material.dispose()}}}J.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const tt=""+new URL("crossing-crFUy8oQ.webp",import.meta.url).href,le=Math.PI*2,{sin:R,cos:L}=Math,E=$e.clamp;let ie=1419;function f(){return ie=1664525*ie+1013904223>>>0,ie/4294967296}function ot(){const i=new J(new ue(320,320),{textureWidth:896,textureHeight:512,multisample:0,shader:{uniforms:{...J.ReflectorShader.uniforms,time:{value:0}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec3 world;
        void main(){
          world=(modelMatrix*vec4(position,1.)).xyz;
          projected=textureMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float time;
        varying vec4 projected;
        varying vec3 world;
        float hash(vec2 p){return fract(sin(dot(p,vec2(23.7,59.3)))*12754.23);}
        float noise(vec2 p){
          vec2 i=floor(p),f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
        }
        void main(){
          vec2 p=world.xz;
          float d=distance(world,cameraPosition);
          float t=time*.36;
          float a=noise(p*vec2(1.7,6.)+vec2(t,t));
          float b=noise(p*vec2(4.,17.)-vec2(t,t*.5)+a);
          float c=noise(p*vec2(15.,52.)+vec2(-t,t)+b);
          vec2 shift=vec2(b-.5,a+.52*b+.24*c-.88)*vec2(.014,.062);
          vec2 uv=projected.xy/projected.w+shift*min(1.,16./d);
          vec3 light=texture2D(tDiffuse,clamp(uv,.001,.999)).rgb;
          float gleam=smoothstep(.86,1.,c)*smoothstep(.2,.8,a);
          gl_FragColor=vec4(light*vec3(.39,.52,.62)*(.76+.4*b)+vec3(.004,.012,.018)+gleam*light*.45,1.);
        }`}});return i.rotation.x=-Math.PI/2,i}function at(i){const r=new Pe(1,1,{type:Re,samples:2}),t=new _e,a=new Ne(-1,1,1,-1,0,1),M=new me({uniforms:{frame:{value:r.texture},time:{value:0},mood:{value:0},approach:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D frame;
      uniform float time,mood,approach;
      void main(){
        vec2 p=v-.5;
        float r=dot(p,p);
        vec2 shift=p*r*(.007+.005*approach);
        vec3 col=vec3(texture2D(frame,v+shift).r,texture2D(frame,v).g,texture2D(frame,v-shift).b);
        vec3 halo=vec3(0.);
        for(int i=0;i<8;i++){
          float a=float(i)*2.39996+6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          vec2 off=vec2(cos(a)*.59,sin(a))*(.003+.003*float(i));
          halo+=max(vec3(0),texture2D(frame,v+off).rgb-.7);
        }
        col+=halo*.019;
        float y=dot(col,vec3(.25,.65,.1));
        if(mood==1.){
          float ember=smoothstep(.04,.34,col.r-6.*col.g);
          col=mix(col,vec3(.22*y,.86*y,1.11*y),.84*(1.-ember));
        }
        if(mood==2.) col=mix(col,vec3(.96*y,1.09*y,1.15*y),.51);
        col+=vec3(.002,.006,.009)*(1.-smoothstep(.0,.13,y));
        col*=1.-smoothstep(.08,.58,r)*.81;
        col+=vec3(.6,.52,.41)*approach*approach;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+floor(time*18.)*.072));
        gl_FragColor.rgb+=(grain-.5)*.045;
      }`});return t.add(new de(new ue(2,2),M)),(b,x,C,h,U)=>{const o=i.domElement,c=Math.min(1,1800/o.width);r.setSize(Math.floor(o.width*c),Math.floor(o.height*c)),M.uniforms.time.value=C,M.uniforms.mood.value=h,M.uniforms.approach.value=U,i.setRenderTarget(r),i.render(b,x),i.setRenderTarget(null),i.render(t,a)}}function F(i,r,t,a=0,M=0,b=0){const x=new de(r,t);return x.position.set(a,M,b),i.add(x),x}const d=(i,r,t,a,M,...b)=>F(i,new Ie(t,a,M),r,...b),H=(i,r,t,a,...M)=>F(i,new qe(t,a,10,128),r,...M),fe=i=>new ce({color:i});function nt(i,r,t,a,...M){const b=document.createElement("canvas");b.width=b.height=256;const x=b.getContext("2d"),C=x.createRadialGradient(128,128,0,128,128,128);for(const[U,o]of[[0,1],[.12,.6],[.34,.18],[1,0]])C.addColorStop(U,`rgba(255,255,255,${o})`);x.fillStyle=C,x.fillRect(0,0,256,256);const h=new Qe(new Je({map:new Ce(b),color:r,opacity:a,transparent:!0,blending:ze,depthWrite:!1}));return h.position.set(...M),h.scale.setScalar(t),i.add(h),h}function I(i){const r=new Map;for(const t of[...i.children]){if(!t.isMesh)continue;const a=t.geometry;t.updateMatrix(),a.applyMatrix4(t.matrix),r.has(t.material)||r.set(t.material,[]),r.get(t.material).push(a),i.remove(t)}for(const[t,a]of r)F(i,et(a),t)}function rt(i){const r=new B;i.add(r);const t=new Me(1,32,18),a=t.attributes.position;for(let o=0;o<a.count;o++){const c=a.getX(o),l=.68+.32*L((c-.27)*2.5);a.setXYZ(o,c*.46,a.getY(o)*.146*l,a.getZ(o)*.098*l)}t.computeVertexNormals();const M=new Q({color:15815948,roughness:.42,metalness:.25,emissive:8725761}),b=new Q({color:15493406,side:Ke,roughness:.6,emissive:12334848,transparent:!0,opacity:.81}),x=new ue(1,1,16,16),C=x.attributes.position;for(let o=0;o<C.count;o++){const c=C.getX(o)+.5,l=C.getY(o)*2;C.setXYZ(o,-c*(.21+.23*l*l),l*(.038+.168*c)+c*c*.05,.019*c*R(l*15))}x.computeVertexNormals();const h=new B;F(h,t,M),F(h,x,b,-.365,0,0),F(h,x,b,.13,.083,0).scale.set(.8,.33,.72),F(h,x,b,.08,-.075,0).scale.set(.6,.32,.6);for(const o of[-1,1])F(h,new Me(.018,8,6),fe(1444356),.326,.024,.069*o);const U=Array.from({length:24},(o,c)=>{const l=h.clone();return r.add(l),l.scale.setScalar(.32+f()**2*.65),{f:l,offset:f()*le,altitude:.6+f()*5.4,radius:3.3+f()*6,z:c%3*3}});return(o,c)=>{if(r.visible=c===1,!!r.visible)for(const{f:l,offset:j,altitude:w,radius:v,z}of U){const S=j+o*.96/v;l.position.set(v*R(S),w+.26*R(2*S+o*.61),z+v*L(S)),l.rotation.set(0,S+.16*R(o*4+j),.14*L(o*.61+j),"YXZ"),l.children[1].rotation.y=.24*R(o*5+j)}}}let ae;function lt(){return ae||(ae=new Ee().loadAsync(tt).catch(i=>{throw ae=null,i})),ae}function ft(i,r){const t=new _e,a=new Se(59,1,.045,290),M=at(i),b=ot();t.add(b),t.fog=new Ae(14983534,.022),t.background=new q(15838584),r.colorSpace=Be,r.wrapS=Xe;const x=new se(106,106,166,256,1,!0),C=x.attributes.uv;for(let e=0;e<C.count;e++)C.setX(e,(C.getX(e)-.5)*3+.5);const h=F(t,x,new ce({map:r,side:Ve,fog:!1}),0,77,0),U=new Oe(16760694,3.8);U.position.set(-6,4,-9),t.add(U,new He(16047553,6832952,.75));const o=new Le(16757333,33,12);o.position.set(0,2.4,.4),t.add(o);const c=document.createElement("canvas");c.width=c.height=512;const l=c.getContext("2d");l.fillStyle="#827466",l.fillRect(0,0,512,512);for(let e=0;e<45e3;e++)l.fillStyle=f()<.42?"#0c090526":"#eed6b622",l.fillRect(f()*512,f()*512,1+f()*4,f()**3*16+1);const j=new Ce(c),w=new Q({color:7559236,map:j,bumpMap:j,bumpScale:.065,roughness:.63}),v=new Q({color:12484675,metalness:.64,roughness:.32}),z=new Q({color:15320733,roughness:.45}),S=fe(new q(3.2,1.48,.46)),k=new B;t.add(k);const g=new B;t.add(g);for(let e=-11;e<34;e++){const n=e*.69;if(e>=0&&e<16){const s=(16-e)*.112;d(k,w,2.7,.28,.678,0,s-.032,n),d(k,v,2.7,.018,.02,0,s+.105,n+.34);for(const u of[-1,1])d(k,S,.075,.016,.075,u*1.07,s+.11,n)}d(g,w,2.65+f()*.09,.36,.66,0,-.092+f()*.018,n);for(const s of[-1,1])d(g,v,.028,.012,.66,s*1.07,.116,n),e%4===0&&d(g,S,.105,.018,.105,s*1.07,.119,n);e%2===0&&(d(g,v,.045,.02,.045,0,.115,n).rotation.y=.785)}for(let e=0;e<84;e++){const n=f()*le,s=24+f()*52,u=3+f()**2*35;if(Math.abs(R(n))<.126)continue;const p=d(g,w,1+f()*5,u,1+f()*4,s*R(n),u*.43-3,s*L(n));p.rotation.y=n,p.rotation.z=f()*.18-.09;const _=p.position.x/(12-p.position.z);_>.18&&_<.44&&p.position.z<0&&(p.position.y-=u*.78)}for(const e of[-1,1])for(let n=-5;n<5;n++){const s=7+f()*12,u=4+n*6,p=e*Math.max(8+f()*6,(12-u)*.4+.9),_=.9+f()*3;d(g,w,1.5,s,1.5,p,s*.5+_,u),d(g,v,1.51,.18,1.51,p,_+.2,u);for(let V=0;V<6;V++)d(g,v,.036,s-.22,.085,p-e*.76,_+s*.5+.11,u-.59+V*.225),d(g,w,1.55,.055,1.55,p,_+.37+.1*V,u);d(g,S,1.29,.025,1.29,p,_-.01,u),d(g,v,1.52,.04,1.52,p,_*.37,u),d(g,S,.045,s,.03,p-e*.55,s*.5+_,u+.76),d(g,w,1.5,_*.38,1.5,p,_*.18,u)}I(g),I(k);const P=new B;t.add(P),P.position.y=2.42,H(P,w,3.68,.22),H(P,v,3.41,.054),H(P,S,3.32,.014),H(P,v,4.14,.026);for(let e=0;e<120;e++){const n=e/120*le,s=e%10===0?.52:e%5===0?.24:.08;d(P,e%10===0?S:v,.019,s,.045,R(n)*3.94,L(n)*3.94,.07).rotation.z=-n}I(P);const m=new B;t.add(m),m.position.set(-.03,.12,0),d(m,w,2.35,.14,1.05,0,.91,0);for(const e of[-.97,.97])for(const n of[-.36,.36])d(m,v,.075,.91,.075,e,.45,n);for(const e of[-1,1]){const n=e*.62;F(m,new se(.13,.1,.26,32),z,n,1.11,0),F(m,new se(.119,.119,.01,32),w,n,1.24,0),H(m,z,.064,.019,n+.135*e,1.1,0);const s=new B;m.add(s),s.position.set(e*1.32,0,-.31),s.rotation.y=-e*.89,d(s,w,.68,.09,.63,0,.54,0);for(const u of[-.27,.27])d(s,v,.05,1.58,.05,u,.79,-.25),d(s,v,.05,.54,.05,u,.27,.25);for(let u=0;u<4;u++)d(s,w,.59,.132,.075,0,1.45-u*.18,-.25);I(s)}I(m);const W=new B;t.add(W),W.scale.x=.64,W.position.y=1.89,H(W,v,1.88,.085),H(W,S,1.77,.018);const G=F(W,new Ye(1.76,90),new ce({map:r,color:9628159}));G.material.map=r.clone(),G.material.map.repeat.set(.5,.7),G.material.map.offset.set(.12,.2),G.material.map.needsUpdate=!0;const y=new B;t.add(y),d(y,w,3.26,6.8,.48,0,3.4,0),d(y,fe(new q(5,4.1,2.8)),2.68,6.48,.05,0,3.24,.25),y.position.y=1.71;const K=nt(t,16762743,9,.5,0,2,.75),O=rt(t),D=[];for(let e=0;e<2300;e++){const n=e%2===0?1:-1;D.push(n*(5.2+f()**3*.62),f()*11,e%3*7-5+f()*.6)}const $=new we;$.setAttribute("position",new ye(D,3));const ee=new be($,new me({uniforms:{t:{value:0}},depthWrite:!1,transparent:!0,blending:ze,vertexShader:`
      uniform float t; varying float alpha;
      void main(){
        vec3 p=position;
        p.y=mod(p.y-t*(1.7+.3*sin(p.x*125.)),11.);
        p.x+=.12*sin(p.y*.8+t*.36);
        alpha=.65*min(1.,p.y*.6);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(16./gl_Position.w,1.,4.);
      }`,fragmentShader:"varying float alpha; void main(){gl_FragColor=vec4(1.,.51,.14,alpha);}"}));t.add(ee);const te=new we,N=[];for(let e=0;e<3e3;e++)N.push((f()-.5)*44,f()*12,(f()-.5)*44);te.setAttribute("position",new ye(N,3));const ne=new be(te,new Ze({color:16770745,transparent:!0,opacity:.65,size:.022,depthWrite:!1}));t.add(ne);let Y,X,oe,T,A,re;return{reset(e){Y=e,T=X=re=0,oe=.065,A=12,m.visible=e===0,W.visible=e===1,y.visible=k.visible=e===2,K.position.y=e===2?4:2,P.visible=e!==2,o.color.set(e===1?8642047:16757333),K.material.opacity=[.22,.48,.95][e]},look(e,n){X-=e*.004,oe=E(oe-n*.003,-1.15,1.2)},draw(e,n,s,u){const p=(...ke)=>Number(ke.some(Ue=>s.has(Ue)));X+=n*1.45*(p("arrowleft")-p("arrowright"));const _=p("w","arrowup")-p("s","arrowdown"),V=p("d")-p("a"),pe=(p("shift")?5.6:3.1)*n/Math.max(1,Math.hypot(_,V)),We=T,De=A,ve=Y===2?1.18:6.8;T=E(T+(V*L(X)-_*R(X))*pe,-ve,ve),A=E(A+(-V*R(X)-_*L(X))*pe,1.48,18),re+=Math.hypot(T-We,A-De);const he=Math.hypot(T,A),Fe=E((4-he)/2.5,0,1),je=Y===2?E((16-A/.69)*.112,0,1.8)*E((1.57-Math.abs(T))*4,0,1):0;return a.position.set(T,1.68+je+(u?0:.026*R(re*4.3)+.011*R(e*1.3)),A),a.rotation.set(oe,X,0,"YXZ"),a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),h.position.set(T,77,A),P.rotation.z=e*.031,P.rotation.y=.15*R(e*.4),W.rotation.y=.21*R(e*.32),G.material.map.offset.y=.19+.07*R(e*.2),ne.rotation.y=e*.024,ne.position.y=.4*R(e*.46),o.intensity=37+R(e*1.4)*6,b.material.uniforms.time.value=e,ee.material.uniforms.t.value=e,O(e,Y),M(t,a,e,Y,Fe),Y===2||Math.abs(T)<1.07?A:he}}}export{ft as crossing,lt as loadSky};
