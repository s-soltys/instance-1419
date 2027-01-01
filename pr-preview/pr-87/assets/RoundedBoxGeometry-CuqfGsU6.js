import{M as I,h as F,g as k,ak as D,e as M,Y as H,au as P,i as V,al as L,a as N,av as X,l as q,m as Y,a9 as J}from"./three-DsbHGyOb.js";class B extends I{constructor(p,a={}){super(p),this.isReflector=!0,this.type="Reflector",this.camera=new F;const l=this,u=a.color!==void 0?new k(a.color):new k(8355711),s=a.textureWidth||512,c=a.textureHeight||512,h=a.clipBias||0,t=a.shader||B.ReflectorShader,m=a.multisample!==void 0?a.multisample:4,e=new D,n=new M,r=new M,i=new M,o=new H,g=new M(0,0,-1),f=new P,d=new M,A=new M,T=new P,R=new H,y=this.camera,G=new V(s,c,{samples:m,type:L}),E=new N({name:t.name!==void 0?t.name:"unspecified",uniforms:X.clone(t.uniforms),fragmentShader:t.fragmentShader,vertexShader:t.vertexShader});E.uniforms.tDiffuse.value=G.texture,E.uniforms.color.value=u,E.uniforms.textureMatrix.value=R,this.material=E,this.onBeforeRender=function(x,W,z){if(r.setFromMatrixPosition(l.matrixWorld),i.setFromMatrixPosition(z.matrixWorld),o.extractRotation(l.matrixWorld),n.set(0,0,1),n.applyMatrix4(o),d.subVectors(r,i),d.dot(n)>0)return;d.reflect(n).negate(),d.add(r),o.extractRotation(z.matrixWorld),g.set(0,0,-1),g.applyMatrix4(o),g.add(i),A.subVectors(r,g),A.reflect(n).negate(),A.add(r),y.position.copy(d),y.up.set(0,1,0),y.up.applyMatrix4(o),y.up.reflect(n),y.lookAt(A),y.far=z.far,y.updateMatrixWorld(),y.projectionMatrix.copy(z.projectionMatrix),R.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),R.multiply(y.projectionMatrix),R.multiply(y.matrixWorldInverse),R.multiply(l.matrixWorld),e.setFromNormalAndCoplanarPoint(n,r),e.applyMatrix4(y.matrixWorldInverse),f.set(e.normal.x,e.normal.y,e.normal.z,e.constant);const w=y.projectionMatrix;T.x=(Math.sign(f.x)+w.elements[8])/w.elements[0],T.y=(Math.sign(f.y)+w.elements[9])/w.elements[5],T.z=-1,T.w=(1+w.elements[10])/w.elements[14],f.multiplyScalar(2/f.dot(T)),w.elements[2]=f.x,w.elements[6]=f.y,w.elements[10]=f.z+1-h,w.elements[14]=f.w,l.visible=!1;const O=x.getRenderTarget(),_=x.xr.enabled,C=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(G),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(W,y),x.xr.enabled=_,x.shadowMap.autoUpdate=C,x.setRenderTarget(O);const S=z.viewport;S!==void 0&&x.state.viewport(S),l.visible=!0},this.getRenderTarget=function(){return G},this.dispose=function(){G.dispose(),l.material.dispose()}}}B.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Q(b,p=!1){const a=b[0].index!==null,l=new Set(Object.keys(b[0].attributes)),u=new Set(Object.keys(b[0].morphAttributes)),s={},c={},h=b[0].morphTargetsRelative,t=new q;let m=0;for(let e=0;e<b.length;++e){const n=b[e];let r=0;if(a!==(n.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const i in n.attributes){if(!l.has(i))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+'. All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.'),null;s[i]===void 0&&(s[i]=[]),s[i].push(n.attributes[i]),r++}if(r!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". Make sure all geometries have the same number of attributes."),null;if(h!==n.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const i in n.morphAttributes){if(!u.has(i))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+".  .morphAttributes must be consistent throughout all geometries."),null;c[i]===void 0&&(c[i]=[]),c[i].push(n.morphAttributes[i])}if(p){let i;if(a)i=n.index.count;else if(n.attributes.position!==void 0)i=n.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". The geometry must have either an index or a position attribute"),null;t.addGroup(m,i,e),m+=i}}if(a){let e=0;const n=[];for(let r=0;r<b.length;++r){const i=b[r].index;for(let o=0;o<i.count;++o)n.push(i.getX(o)+e);e+=b[r].attributes.position.count}t.setIndex(n)}for(const e in s){const n=j(s[e]);if(!n)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" attribute."),null;t.setAttribute(e,n)}for(const e in c){const n=c[e][0].length;if(n===0)break;t.morphAttributes=t.morphAttributes||{},t.morphAttributes[e]=[];for(let r=0;r<n;++r){const i=[];for(let g=0;g<c[e].length;++g)i.push(c[e][g][r]);const o=j(i);if(!o)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" morphAttribute."),null;t.morphAttributes[e].push(o)}}return t}function j(b){let p,a,l,u=-1,s=0;for(let m=0;m<b.length;++m){const e=b[m];if(p===void 0&&(p=e.array.constructor),p!==e.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(a===void 0&&(a=e.itemSize),a!==e.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(l===void 0&&(l=e.normalized),l!==e.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(u===-1&&(u=e.gpuType),u!==e.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=e.count*a}const c=new p(s),h=new Y(c,a,l);let t=0;for(let m=0;m<b.length;++m){const e=b[m];if(e.isInterleavedBufferAttribute){const n=t/a;for(let r=0,i=e.count;r<i;r++)for(let o=0;o<a;o++){const g=e.getComponent(r,o);h.setComponent(r+n,o,g)}}else c.set(e.array,t);t+=e.count*a}return u!==void 0&&(h.gpuType=u),h}const U=new M;function v(b,p,a,l,u,s){const c=2*Math.PI*u/4,h=Math.max(s-2*u,0),t=Math.PI/4;U.copy(p),U[l]=0,U.normalize();const m=.5*c/(c+h),e=1-U.angleTo(b)/t;return Math.sign(U[a])===1?e*m:h/(c+h)+m+m*(1-e)}class Z extends J{constructor(p=1,a=1,l=1,u=2,s=.1){if(u=u*2+1,s=Math.min(p/2,a/2,l/2,s),super(1,1,1,u,u,u),u===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const h=new M,t=new M,m=new M(p,a,l).divideScalar(2).subScalar(s),e=this.attributes.position.array,n=this.attributes.normal.array,r=this.attributes.uv.array,i=e.length/6,o=new M,g=.5/u;for(let f=0,d=0;f<e.length;f+=3,d+=2)switch(h.fromArray(e,f),t.copy(h),t.x-=Math.sign(t.x)*g,t.y-=Math.sign(t.y)*g,t.z-=Math.sign(t.z)*g,t.normalize(),e[f+0]=m.x*Math.sign(h.x)+t.x*s,e[f+1]=m.y*Math.sign(h.y)+t.y*s,e[f+2]=m.z*Math.sign(h.z)+t.z*s,n[f+0]=t.x,n[f+1]=t.y,n[f+2]=t.z,Math.floor(f/i)){case 0:o.set(1,0,0),r[d+0]=v(o,t,"z","y",s,l),r[d+1]=1-v(o,t,"y","z",s,a);break;case 1:o.set(-1,0,0),r[d+0]=1-v(o,t,"z","y",s,l),r[d+1]=1-v(o,t,"y","z",s,a);break;case 2:o.set(0,1,0),r[d+0]=1-v(o,t,"x","z",s,p),r[d+1]=v(o,t,"z","x",s,l);break;case 3:o.set(0,-1,0),r[d+0]=1-v(o,t,"x","z",s,p),r[d+1]=1-v(o,t,"z","x",s,l);break;case 4:o.set(0,0,1),r[d+0]=1-v(o,t,"x","y",s,p),r[d+1]=1-v(o,t,"y","x",s,a);break;case 5:o.set(0,0,-1),r[d+0]=v(o,t,"x","y",s,p),r[d+1]=1-v(o,t,"y","x",s,a);break}}}export{Z as R,B as a,Q as m};
