import{M as N,r as _e,C as O,w as Ge,V as E,x as ye,y as be,z as Re,J as Ce,h as ne,U as Ie,G as F,d as V,D as ue,c as Y,j as $,T as pe,S as ae,A as he,i as se,v as je,q as ze,K as Te,N as Ue,O as Xe,Q as Ve,s as Ae,H as Be,t as Ze,g as We,X as Oe,B as Me,F as Se,P as Pe,b as Ye,Y as He,Z as Ee,e as Le,f as Ne,l as qe}from"./three-DNFJIjAF.js";import{m as De,s as $e}from"./index-qhJ8fzP5.js";import"./phaser-C0GVeCTV.js";class K extends N{constructor(c,o={}){super(c),this.isReflector=!0,this.type="Reflector",this.camera=new _e;const s=this,d=o.color!==void 0?new O(o.color):new O(8355711),h=o.textureWidth||512,m=o.textureHeight||512,u=o.clipBias||0,f=o.shader||K.ReflectorShader,g=o.multisample!==void 0?o.multisample:4,e=new Ge,t=new E,a=new E,i=new E,l=new ye,p=new E(0,0,-1),S=new be,P=new E,I=new E,k=new be,_=new ye,W=this.camera,A=new Re(h,m,{samples:g,type:Ce}),C=new ne({name:f.name!==void 0?f.name:"unspecified",uniforms:Ie.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});C.uniforms.tDiffuse.value=A.texture,C.uniforms.color.value=d,C.uniforms.textureMatrix.value=_,this.material=C,this.onBeforeRender=function(y,X,T){if(a.setFromMatrixPosition(s.matrixWorld),i.setFromMatrixPosition(T.matrixWorld),l.extractRotation(s.matrixWorld),t.set(0,0,1),t.applyMatrix4(l),P.subVectors(a,i),P.dot(t)>0)return;P.reflect(t).negate(),P.add(a),l.extractRotation(T.matrixWorld),p.set(0,0,-1),p.applyMatrix4(l),p.add(i),I.subVectors(a,p),I.reflect(t).negate(),I.add(a),W.position.copy(P),W.up.set(0,1,0),W.up.applyMatrix4(l),W.up.reflect(t),W.lookAt(I),W.far=T.far,W.updateMatrixWorld(),W.projectionMatrix.copy(T.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(W.projectionMatrix),_.multiply(W.matrixWorldInverse),_.multiply(s.matrixWorld),e.setFromNormalAndCoplanarPoint(t,a),e.applyMatrix4(W.matrixWorldInverse),S.set(e.normal.x,e.normal.y,e.normal.z,e.constant);const j=W.projectionMatrix;k.x=(Math.sign(S.x)+j.elements[8])/j.elements[0],k.y=(Math.sign(S.y)+j.elements[9])/j.elements[5],k.z=-1,k.w=(1+j.elements[10])/j.elements[14],S.multiplyScalar(2/S.dot(k)),j.elements[2]=S.x,j.elements[6]=S.y,j.elements[10]=S.z+1-u,j.elements[14]=S.w,s.visible=!1;const ee=y.getRenderTarget(),ie=y.xr.enabled,te=y.shadowMap.autoUpdate;y.xr.enabled=!1,y.shadowMap.autoUpdate=!1,y.setRenderTarget(A),y.state.buffers.depth.setMask(!0),y.autoClear===!1&&y.clear(),y.render(X,W),y.xr.enabled=ie,y.shadowMap.autoUpdate=te,y.setRenderTarget(ee);const q=T.viewport;q!==void 0&&y.state.viewport(q),s.visible=!0},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),s.material.dispose()}}}K.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const U=Math.PI*2;function Q(r){const c=new Map;function o(m,u,f,g,e,t=0){u.rotateZ(t),u.translate(f,g,e),c.has(m)||c.set(m,[]),c.get(m).push(u)}function s(m,u,f,g,...e){o(m,new je(u,f,g),...e)}function d(m,u,f,g,...e){o(m,new pe(u,f,6,Math.ceil(96*g/U),g),...e)}function h(){for(const[m,u]of c)r.add(new N(De(u),m))}return{place:o,block:s,arc:d,finish:h}}function Je(r,c){const o=new F;o.position.y=.12;const{block:s,place:d,arc:h,finish:m}=Q(o),u=new V({color:7704722,roughness:.92}),f=new V({color:16770750,emissive:16755285,emissiveIntensity:.94,flatShading:!0,side:ue}),g=new Y({color:16768131});s(c,1.14,.16,1.05,-.56,.54,0),s(u,1.02,.16,.92,-.56,.68,.01),s(c,1.12,1.46,.17,-.56,1.24,-.46);for(let i=0;i<6;i++)s(u,.15,1.16,.19,-.98+.167*i,1.34,-.34);for(const i of[-1,1]){const l=-.56+i*.55;s(r,.06,2,.07,l,1,-.46),s(r,.06,1.04,.07,l,1.04*.5,.41),s(c,.16,.088,1.2,l,1.06,0)}s(c,1.21,.88,.86,.81,.56,-.01);for(let i=0;i<3;i++)s(r,1.14,.23,.04,.81,.29+i*.26,.43),s(c,1.11,.2,.048,.81,.29+i*.26,.43),s(r,.2,.043,.125,.81,.29+i*.26,.48);for(const i of[-1,1])s(r,.055,.14,.72,.81+.54*i,.07,0);s(r,1.31,.068,.95,.81,1.02,0);const e=(i,l,p,S)=>d(r,new $(i,l,p,36),.88,S,-.15);e(.21,.26,.073,1.09),e(.059,.16,.13,1.19),e(.036,.036,1.46,1.91);const t=new $(.41,.72,.85,112,1,!0),a=t.attributes.position;for(let i=0;i<a.count;i++){const l=i%113%2?1.035:1;a.setX(i,a.getX(i)*l),a.setZ(i,a.getZ(i)*l)}t.computeVertexNormals(),d(f,t,.88,2.38,-.15);for(const[i,l]of[[.735,1.95],[.42,2.81]])d(r,new pe(i,.024,6,72).rotateX(Math.PI/2),.88,l,-.15);s(r,.012,.51,.012,1.27,1.71,.04),d(g,new ae(.038,8,6),1.27,1.46,.04);for(const i of[-.118,.118])h(g,.096,.009,U,.62+i,1.16,.31),s(r,.015,.013,.275,.62+i*1.78,1.16,.175);return s(g,.059,.014,.014,.62,1.16,.31),m(),o}function Ke(r,c,o){const s=new Y({color:new O(.14,1.55,1.9)}),{block:d,arc:h,finish:m}=Q(r);for(let e=-6;e<=4;e++){const t=5.8*e-3;for(const a of[-1,1]){const i=a*7.7;d(c,1.34,6.6,1.5,i,3,t),d(c,2,1.2,2,i,.38,t);for(let l=-2;l<=2;l++)d(o,.074,5.25,.25,i+.22*l,3.55,t+.79);for(const l of[1.01,5.84,6.17])d(o,1.68,.105,1.75,i,l,t);d(s,.052,5,.06,i-a*.694,3.51,t+.52),d(c,1.03,20,1.82,i+a*6.6,9,t-2.9),d(s,.1,18,.16,i+a*6.06,9,t-2.9),d(c,.1,.26,5.93,i-.65*a,6,t)}h(c,7.7,.64,Math.PI,0,6,t),h(o,7.2,.154,Math.PI,0,6,t+.41),h(s,7.03,.026,Math.PI,0,6,t+.41)}for(let e=0;e<3;e++){const t=-3-e*4.6,a=4.4+e*.48;for(const i of[-1,1])d(c,.48,4.23,.43,i*a,2,t),d(o,.065,4.11,.12,i*(a-.26),2,t+.19),d(s,.035,3.96,.07,i*(a-.34),2,t+.1);h(c,a,.26,Math.PI,0,4,t),h(o,a-.26,.054,Math.PI,0,4,t+.18),h(s,a-.34,.025,Math.PI,0,4,t+.1)}m();const u=new F;r.add(u),u.position.set(0,5.3,-17);const f=Q(u);for(let e=0;e<18;e++){const t=e/18*U;f.arc(o,2.26,.051,U,2.44*Math.cos(t),2.44*Math.sin(t),0),f.arc(s,2.15,.016,U,2.44*Math.cos(t),2.44*Math.sin(t),0)}f.arc(s,4.9,.05,U,0,0,0),f.arc(o,5.06,.12,U,0,0,0),f.finish();const g=new ne({uniforms:{time:{value:0}},transparent:!0,side:ue,depthWrite:!1,blending:he,vertexShader:`
      varying vec2 v;
      void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
    `,fragmentShader:`
      uniform float time;
      varying vec2 v;
      void main(){
        float x=v.x+.024*sin(time*.27+v.y);
        float ray=.48+.17*sin(x*12.+time*.31)+.17*sin(x*47.-time*.2)+.18*sin(x*121.+time*.19);
        float fade=sin(v.x*3.14159)*smoothstep(0.,.26,v.y)*(1.-smoothstep(.72,1.,v.y));
        gl_FragColor=vec4(.11,.59,.79,fade*ray*.29);
      }`});for(const e of[-1,1])for(let t=-2;t<3;t++){const a=new N(new se(4.5,17),g);a.position.set(e*6.7,7.6,t*5.8+.2),a.rotation.z=-e*.49,r.add(a)}return e=>{g.uniforms.time.value=e,u.rotation.z=e*.032}}function Qe(r,c,o){const s=new Y({color:new O(4.5,1.05,.14),fog:!1}),d=new V({color:2102297,roughness:.74}),h=new N(new ae(9.8,64,40),new Y({color:1576209,fog:!1}));h.position.set(-5.4,8,-27),r.add(h);const{arc:m,block:u,finish:f}=Q(r);m(s,10.22,.13,U,-5.4,8,-27),m(o,10.64,.17,U,-5.4,8,-27),m(s,10.92,.025,U,-5.4,8,-27);for(const e of[-1,1])for(let t=0;t<19;t++){const a=24-3.1*t,i=e*(9.6+Math.sin(t*12.23+e)*1.3+Math.max(0,-a)*.21),l=4+3.1*Math.sin(t*3.89+e),p=e*(.22+.33*Math.sin(t*4.32+e));u(d,1.64,l,1.53,i,l*.5+1.68,a,p),u(s,.079,l,.058,i+.69*Math.cos(p),l*.5+1.68+.69*Math.sin(p),a+.78,p),u(c,1.64,4,1.53,i,-1.47,a)}f();const g=[];for(let e=0;e<4;e++){const t=new F;t.position.set(-5.4,8,-27),r.add(t);const a=Q(t),i=13+2.6*e;for(let l=0;l<7;l++){const p=l*U/7;a.arc(d,i,.41,.81,0,0,0,p),a.arc(o,i-.47,.09,.81,0,0,0,p),a.arc(s,i-.63,.046,.81,0,0,0,p);for(let S=0;S<11;S++){const P=p+.074*S;a.block(S===0?s:o,S===0?.12:.07,S===0?1.26:.51,.14,Math.cos(P)*(i+.56),Math.sin(P)*(i+.56),0,P+Math.PI/2)}}a.finish(),g.push(t)}return e=>{g.forEach((t,a)=>{t.rotation.set(.63+a*.23,.49*Math.sin(a*2.7+.065*e),a+.043*e*(a%2?1:-1),"YXZ")})}}function et(r,c,o,s,d,h){const m=new Map;let u;return(f,g)=>{if(f!==u){u=f;const e=f==="b",t=f==="c";if(c.visible=!e&&!t,!c.visible&&!m.has(f)){const a=new F;r.add(a),m.set(f,{root:a,animate:(e?Ke:Qe)(a,d,h)})}for(const[a,i]of m)i.root.visible=a===f;o.material.color.set(e?5148347:t?16741707:16777215),r.fog.color.set(e?3437962:t?14766119:14983534),r.fog.density=e?.036:t?.014:.022,s.color.set(e?11131391:t?16738355:16760694)}m.get(f)?.animate(g)}}const de=Math.PI*2,{sin:z,cos:J}=Math,le=qe.clamp;let fe=1419;function w(){return fe=1664525*fe+1013904223>>>0,fe/4294967296}function tt(){const r=new K(new se(320,320),{textureWidth:896,textureHeight:512,multisample:0,shader:{uniforms:{...K.ReflectorShader.uniforms,time:{value:0}},vertexShader:`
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
        }`}});return r.rotation.x=-Math.PI/2,r}function ot(r){const c=new Re(1,1,{type:Ce,samples:2}),o=new ze,s=new Ee(-1,1,1,-1,0,1),d=new ne({uniforms:{frame:{value:c.texture},time:{value:0},mood:{value:0},world:{value:0},approach:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D frame;
      uniform float time,mood,approach,world;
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
        if(world==1.){
          float warm=smoothstep(.03,.46,col.r-col.g);
          col=mix(col,col*vec3(.5,1.04,1.19)+vec3(.015,.16,.21)*y,.83*(1.-warm));
        }else if(world==2.){
          col=col*vec3(1.11,.75,.64)+vec3(.05,.009,.022)*y;
        }else if(mood==1.){
          float ember=smoothstep(.04,.34,col.r-6.*col.g);
          col=mix(col,vec3(.22*y,.86*y,1.11*y),.84*(1.-ember));
        }
        if(world==0. && mood==2.) col=mix(col,vec3(.96*y,1.09*y,1.15*y),.51);
        col+=vec3(.002,.006,.009)*(1.-smoothstep(.0,.13,y));
        col*=1.-smoothstep(.08,.58,r)*.81;
        col+=vec3(.6,.52,.41)*approach*approach;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+floor(time*18.)*.072));
        gl_FragColor.rgb+=(grain-.5)*.045;
      }`});return o.add(new N(new se(2,2),d)),(h,m,u,f,g,e)=>{const t=r.domElement,a=Math.min(1,1800/t.width);c.setSize(Math.floor(t.width*a),Math.floor(t.height*a)),d.uniforms.time.value=u,d.uniforms.world.value=e==="b"?1:e==="c"?2:0,d.uniforms.mood.value=f,d.uniforms.approach.value=g,r.setRenderTarget(c),r.render(h,m),r.setRenderTarget(null),r.render(o,s)}}function G(r,c,o,s=0,d=0,h=0){const m=new N(c,o);return m.position.set(s,d,h),r.add(m),m}const b=(r,c,o,s,d,...h)=>G(r,new je(o,s,d),c,...h),Z=(r,c,o,s,...d)=>G(r,new pe(o,s,10,128),c,...d),me=r=>new Y({color:r});function at(r,c,o,s,...d){const h=document.createElement("canvas");h.width=h.height=256;const m=h.getContext("2d"),u=m.createRadialGradient(128,128,0,128,128,128);for(const[g,e]of[[0,1],[.12,.6],[.34,.18],[1,0]])u.addColorStop(g,`rgba(255,255,255,${e})`);m.fillStyle=u,m.fillRect(0,0,256,256);const f=new Le(new Ne({map:new We(h),color:c,opacity:s,transparent:!0,blending:he,depthWrite:!1}));return f.position.set(...d),f.scale.setScalar(o),r.add(f),f}function L(r){const c=new Map;for(const o of[...r.children]){if(!o.isMesh)continue;const s=o.geometry;o.updateMatrix(),s.applyMatrix4(o.matrix),c.has(o.material)||c.set(o.material,[]),c.get(o.material).push(s),r.remove(o)}for(const[o,s]of c)G(r,De(s),o)}function nt(r){const c=new F;r.add(c);const o=new ae(1,32,18),s=o.attributes.position;for(let e=0;e<s.count;e++){const t=s.getX(e),a=.68+.32*J((t-.27)*2.5);s.setXYZ(e,t*.46,s.getY(e)*.146*a,s.getZ(e)*.098*a)}o.computeVertexNormals();const d=new V({color:15815948,roughness:.42,metalness:.25,emissive:8725761}),h=new V({color:15493406,side:ue,roughness:.6,emissive:12334848,transparent:!0,opacity:.81}),m=new se(1,1,16,16),u=m.attributes.position;for(let e=0;e<u.count;e++){const t=u.getX(e)+.5,a=u.getY(e)*2;u.setXYZ(e,-t*(.21+.23*a*a),a*(.038+.168*t)+t*t*.05,.019*t*z(a*15))}m.computeVertexNormals();const f=new F;G(f,o,d),G(f,m,h,-.365,0,0),G(f,m,h,.13,.083,0).scale.set(.8,.33,.72),G(f,m,h,.08,-.075,0).scale.set(.6,.32,.6);for(const e of[-1,1])G(f,new ae(.018,8,6),me(1444356),.326,.024,.069*e);const g=Array.from({length:24},(e,t)=>{const a=f.clone();return c.add(a),a.scale.setScalar(.32+w()**2*.65),{f:a,offset:w()*de,altitude:.6+w()*5.4,radius:3.3+w()*6,z:t%3*3}});return(e,t)=>{if(c.visible=t===1,!!c.visible)for(const{f:a,offset:i,altitude:l,radius:p,z:S}of g){const P=i+e*.96/p;a.position.set(p*z(P),l+.26*z(2*P+e*.61),S+p*J(P)),a.rotation.set(0,P+.16*z(e*4+i),.14*J(e*.61+i),"YXZ"),a.children[1].rotation.y=.24*z(e*5+i)}}}let oe;function ct(){return oe||(oe=new He().loadAsync($e).catch(r=>{throw oe=null,r})),oe}function lt(r,c){const o=new ze,s=new _e(59,1,.045,290),d=ot(r),h=tt();o.add(h),o.fog=new Te(14983534,.022),o.background=new O(15838584),c.colorSpace=Ue,c.wrapS=Xe;const m=new $(106,106,166,256,1,!0),u=m.attributes.uv;for(let n=0;n<u.count;n++)u.setX(n,(u.getX(n)-.5)*3+.5);const f=G(o,m,new Y({map:c,side:Ve,fog:!1}),0,77,0),g=new Ae(16760694,3.8);g.position.set(-6,4,-9),o.add(g,new Be(16047553,6832952,.75));const e=new Ze(16757333,33,12);e.position.set(0,2.4,.4),o.add(e);const t=document.createElement("canvas");t.width=t.height=512;const a=t.getContext("2d");a.fillStyle="#827466",a.fillRect(0,0,512,512);for(let n=0;n<45e3;n++)a.fillStyle=w()<.42?"#0c090526":"#eed6b622",a.fillRect(w()*512,w()*512,1+w()*4,w()**3*16+1);const i=new We(t),l=new V({color:7559236,map:i,bumpMap:i,bumpScale:.065,roughness:.63}),p=new V({color:12484675,metalness:.64,roughness:.32}),S=new V({color:15320733,roughness:.45}),P=me(new O(3.2,1.48,.46)),I=new F;o.add(I);const k=new F;o.add(k);for(let n=-11;n<34;n++){const v=n*.69;if(n>=0&&n<16){const x=(16-n)*.112;b(I,l,2.7,.28,.678,0,x-.032,v),b(I,p,2.7,.018,.02,0,x+.105,v+.34);for(const M of[-1,1])b(I,P,.075,.016,.075,M*1.07,x+.11,v)}b(k,l,2.65+w()*.09,.36,.66,0,-.092+w()*.018,v);for(const x of[-1,1])b(k,p,.028,.012,.66,x*1.07,.116,v),n%4===0&&b(k,P,.105,.018,.105,x*1.07,.119,v);n%2===0&&(b(k,p,.045,.02,.045,0,.115,v).rotation.y=.785)}const _=new F;o.add(_);for(let n=0;n<84;n++){const v=w()*de,x=24+w()*52,M=3+w()**2*35;if(Math.abs(z(v))<.126)continue;const R=b(_,l,1+w()*5,M,1+w()*4,x*z(v),M*.43-3,x*J(v));R.rotation.y=v,R.rotation.z=w()*.18-.09;const D=R.position.x/(12-R.position.z);D>.18&&D<.44&&R.position.z<0&&(R.position.y-=M*.78)}for(const n of[-1,1])for(let v=-5;v<5;v++){const x=7+w()*12,M=4+v*6,R=n*Math.max(8+w()*6,(12-M)*.4+.9),D=.9+w()*3;b(_,l,1.5,x,1.5,R,x*.5+D,M),b(_,p,1.51,.18,1.51,R,D+.2,M);for(let B=0;B<6;B++)b(_,p,.036,x-.22,.085,R-n*.76,D+x*.5+.11,M-.59+B*.225),b(_,l,1.55,.055,1.55,R,D+.37+.1*B,M);b(_,P,1.29,.025,1.29,R,D-.01,M),b(_,p,1.52,.04,1.52,R,D*.37,M),b(_,P,.045,x,.03,R-n*.55,x*.5+D,M+.76),b(_,l,1.5,D*.38,1.5,R,D*.18,M)}L(_);const W=et(o,_,f,g,l,p),A=Je(p,l);o.add(A),L(k),L(I);const C=new F;o.add(C),C.position.y=2.42,Z(C,l,3.68,.22),Z(C,p,3.41,.054),Z(C,P,3.32,.014),Z(C,p,4.14,.026);for(let n=0;n<120;n++){const v=n/120*de,x=n%10===0?.52:n%5===0?.24:.08;b(C,n%10===0?P:p,.019,x,.045,z(v)*3.94,J(v)*3.94,.07).rotation.z=-v}L(C);const y=new F;o.add(y),y.position.set(-.03,.12,0),b(y,l,2.35,.14,1.05,0,.91,0);for(const n of[-.97,.97])for(const v of[-.36,.36])b(y,p,.075,.91,.075,n,.45,v);for(const n of[-1,1]){const v=n*.62;G(y,new $(.13,.1,.26,32),S,v,1.11,0),G(y,new $(.119,.119,.01,32),l,v,1.24,0),Z(y,S,.064,.019,v+.135*n,1.1,0);const x=new F;y.add(x),x.position.set(n*1.32,0,-.31),x.rotation.y=-n*.89,b(x,l,.68,.09,.63,0,.54,0);for(const M of[-.27,.27])b(x,p,.05,1.58,.05,M,.79,-.25),b(x,p,.05,.54,.05,M,.27,.25);for(let M=0;M<4;M++)b(x,l,.59,.132,.075,0,1.45-M*.18,-.25);L(x)}L(y);const X=new F;o.add(X),X.scale.x=.64,X.position.y=1.89,Z(X,p,1.88,.085),Z(X,P,1.77,.018);const T=G(X,new Oe(1.76,90),new Y({map:c,color:9628159}));T.material.map=c.clone(),T.material.map.repeat.set(.5,.7),T.material.map.offset.set(.12,.2),T.material.map.needsUpdate=!0;const j=new F;o.add(j),b(j,l,3.26,6.8,.48,0,3.4,0),b(j,me(new O(5,4.1,2.8)),2.68,6.48,.05,0,3.24,.25),j.position.y=1.71;const ee=at(o,16762743,9,.5,0,2,.75),ie=nt(o),te=[];for(let n=0;n<2300;n++){const v=n%2===0?1:-1;te.push(v*(5.2+w()**3*.62),w()*11,n%3*7-5+w()*.6)}const q=new Me;q.setAttribute("position",new Se(te,3));const ve=new Pe(q,new ne({uniforms:{t:{value:0}},depthWrite:!1,transparent:!0,blending:he,vertexShader:`
      uniform float t; varying float alpha;
      void main(){
        vec3 p=position;
        p.y=mod(p.y-t*(1.7+.3*sin(p.x*125.)),11.);
        p.x+=.12*sin(p.y*.8+t*.36);
        alpha=.65*min(1.,p.y*.6);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(16./gl_Position.w,1.,4.);
      }`,fragmentShader:"varying float alpha; void main(){gl_FragColor=vec4(1.,.51,.14,alpha);}"}));o.add(ve);const xe=new Me,ge=[];for(let n=0;n<3e3;n++)ge.push((w()-.5)*44,w()*12,(w()-.5)*44);xe.setAttribute("position",new Se(ge,3));const re=new Pe(xe,new Ye({color:16770745,transparent:!0,opacity:.65,size:.022,depthWrite:!1}));o.add(re);let H;return{reset(n){H=n,A.visible=n===3,y.visible=n===0,X.visible=n===1,j.visible=I.visible=n===2,ee.position.y=n===2?4:2,C.visible=n!==2,n===3?e.position.set(.88,2.4,-.15):e.position.set(0,2.4,.4),e.color.set(n===1?8642047:16757333),ee.material.opacity=[.22,.48,.95,.22][n]},draw(n,{x:v,z:x,yaw:M,pitch:R,stride:D},B){const we=Math.hypot(v,x),Fe=le((4-we)/2.5,0,1),ke=H===2?le((16-x/.69)*.112,0,1.8)*le((1.57-Math.abs(v))*4,0,1):0;s.position.set(v,1.68+ke+(B?0:.026*z(D*4.3)+.011*z(n*1.3)),x),s.rotation.set(R,M,0,"YXZ"),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),f.position.set(v,77,x),C.rotation.z=n*.031,C.rotation.y=.15*z(n*.4),X.rotation.y=.21*z(n*.32),T.material.map.offset.y=.19+.07*z(n*.2),re.rotation.y=n*.024,re.position.y=.4*z(n*.46),e.intensity=H===3?15+z(n*1.4)*1.5:37+z(n*1.4)*6,h.material.uniforms.time.value=n;const ce=document.body.dataset.look;return W(ce,B?0:n),ve.material.uniforms.t.value=ce==="c"?-n:n,ie(n,H),d(o,s,n,H,Fe,ce),H===2||Math.abs(v)<1.07?x:we}}}export{lt as crossing,ct as loadSky};
