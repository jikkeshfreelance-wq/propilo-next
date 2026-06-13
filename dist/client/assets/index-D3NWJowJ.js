import{r as a,j as s}from"./index-CNQTAr82.js";import{v as ge,I as Se,F as le,b as Z,c as B,W as _e,d as te,S as xe,V as y,e as se,U as ce,f as ee,g as D,M as Fe,h as G,L as Ee,i as ve,j as Ce,u as K,k as V,_ as ue,B as ie,l as z,R as Pe,O as Le,a as v,m as Te,A as ze,n as Ue,C as Ie,E as Re,P as Be,o as De,D as ye}from"./Preload-DKHM4WIr.js";import{S as Ge,a as Oe,u as Ne}from"./ScrollControls-Bzkug44L.js";import{v as We,S as Ve}from"./Sparkles-DHSoT_yK.js";import{F as R}from"./Float-DrelMko0.js";import{M as O}from"./MeshTransmissionMaterial-khgc22u1.js";const be=ge>=125?"uv1":"uv2",he=new te,k=new y;class ne extends Se{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new le(t,3)),this.setAttribute("uv",new le(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Z(e,6,1);return this.setAttribute("instanceStart",new B(i,3,0)),this.setAttribute("instanceEnd",new B(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t,e=3){let i;t instanceof Float32Array?i=t:Array.isArray(t)&&(i=new Float32Array(t));const n=new Z(i,e*2,1);return this.setAttribute("instanceColorStart",new B(n,e,0)),this.setAttribute("instanceColorEnd",new B(n,e,e)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new _e(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new te);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),he.setFromBufferAttribute(e),this.boundingBox.union(he))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xe),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let o=0,c=t.count;o<c;o++)k.fromBufferAttribute(t,o),n=Math.max(n,i.distanceToSquared(k)),k.fromBufferAttribute(e,o),n=Math.max(n,i.distanceToSquared(k));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}class Ae extends ne{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,i=new Float32Array(2*e);for(let n=0;n<e;n+=3)i[2*n]=t[n],i[2*n+1]=t[n+1],i[2*n+2]=t[n+2],i[2*n+3]=t[n+3],i[2*n+4]=t[n+4],i[2*n+5]=t[n+5];return super.setPositions(i),this}setColors(t,e=3){const i=t.length-e,n=new Float32Array(2*i);if(e===3)for(let o=0;o<i;o+=e)n[2*o]=t[o],n[2*o+1]=t[o+1],n[2*o+2]=t[o+2],n[2*o+3]=t[o+3],n[2*o+4]=t[o+4],n[2*o+5]=t[o+5];else for(let o=0;o<i;o+=e)n[2*o]=t[o],n[2*o+1]=t[o+1],n[2*o+2]=t[o+2],n[2*o+3]=t[o+3],n[2*o+4]=t[o+4],n[2*o+5]=t[o+5],n[2*o+6]=t[o+6],n[2*o+7]=t[o+7];return super.setColors(n,e),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class re extends se{constructor(t){super({type:"LineMaterial",uniforms:ce.clone(ce.merge([ee.common,ee.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new D(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${ge>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(t)}}const Y=new G,de=new y,pe=new y,b=new G,A=new G,C=new G,X=new y,J=new ve,j=new Ee,fe=new y,$=new te,q=new xe,P=new G;let L,I;function me(r,t,e){return P.set(0,0,-t,1).applyMatrix4(r.projectionMatrix),P.multiplyScalar(1/P.w),P.x=I/e.width,P.y=I/e.height,P.applyMatrix4(r.projectionMatrixInverse),P.multiplyScalar(1/P.w),Math.abs(Math.max(P.x,P.y))}function He(r,t){const e=r.matrixWorld,i=r.geometry,n=i.attributes.instanceStart,o=i.attributes.instanceEnd,c=Math.min(i.instanceCount,n.count);for(let l=0,u=c;l<u;l++){j.start.fromBufferAttribute(n,l),j.end.fromBufferAttribute(o,l),j.applyMatrix4(e);const x=new y,f=new y;L.distanceSqToSegment(j.start,j.end,f,x),f.distanceTo(x)<I*.5&&t.push({point:f,pointOnLine:x,distance:L.origin.distanceTo(f),object:r,face:null,faceIndex:l,uv:null,[be]:null})}}function ke(r,t,e){const i=t.projectionMatrix,o=r.material.resolution,c=r.matrixWorld,l=r.geometry,u=l.attributes.instanceStart,x=l.attributes.instanceEnd,f=Math.min(l.instanceCount,u.count),p=-t.near;L.at(1,C),C.w=1,C.applyMatrix4(t.matrixWorldInverse),C.applyMatrix4(i),C.multiplyScalar(1/C.w),C.x*=o.x/2,C.y*=o.y/2,C.z=0,X.copy(C),J.multiplyMatrices(t.matrixWorldInverse,c);for(let g=0,M=f;g<M;g++){if(b.fromBufferAttribute(u,g),A.fromBufferAttribute(x,g),b.w=1,A.w=1,b.applyMatrix4(J),A.applyMatrix4(J),b.z>p&&A.z>p)continue;if(b.z>p){const h=b.z-A.z,m=(b.z-p)/h;b.lerp(A,m)}else if(A.z>p){const h=A.z-b.z,m=(A.z-p)/h;A.lerp(b,m)}b.applyMatrix4(i),A.applyMatrix4(i),b.multiplyScalar(1/b.w),A.multiplyScalar(1/A.w),b.x*=o.x/2,b.y*=o.y/2,A.x*=o.x/2,A.y*=o.y/2,j.start.copy(b),j.start.z=0,j.end.copy(A),j.end.z=0;const E=j.closestPointToPointParameter(X,!0);j.at(E,fe);const F=Ce.lerp(b.z,A.z,E),S=F>=-1&&F<=1,T=X.distanceTo(fe)<I*.5;if(S&&T){j.start.fromBufferAttribute(u,g),j.end.fromBufferAttribute(x,g),j.start.applyMatrix4(c),j.end.applyMatrix4(c);const h=new y,m=new y;L.distanceSqToSegment(j.start,j.end,m,h),e.push({point:m,pointOnLine:h,distance:L.origin.distanceTo(m),object:r,face:null,faceIndex:g,uv:null,[be]:null})}}}class we extends Fe{constructor(t=new ne,e=new re({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,n=new Float32Array(2*e.count);for(let c=0,l=0,u=e.count;c<u;c++,l+=2)de.fromBufferAttribute(e,c),pe.fromBufferAttribute(i,c),n[l]=l===0?0:n[l-1],n[l+1]=n[l]+de.distanceTo(pe);const o=new Z(n,2,1);return t.setAttribute("instanceDistanceStart",new B(o,1,0)),t.setAttribute("instanceDistanceEnd",new B(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,n=t.camera;n===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;L=t.ray;const c=this.matrixWorld,l=this.geometry,u=this.material;I=u.linewidth+o,l.boundingSphere===null&&l.computeBoundingSphere(),q.copy(l.boundingSphere).applyMatrix4(c);let x;if(i)x=I*.5;else{const p=Math.max(n.near,q.distanceToPoint(L.origin));x=me(n,p,u.resolution)}if(q.radius+=x,L.intersectsSphere(q)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),$.copy(l.boundingBox).applyMatrix4(c);let f;if(i)f=I*.5;else{const p=Math.max(n.near,$.distanceToPoint(L.origin));f=me(n,p,u.resolution)}$.expandByScalar(f),L.intersectsBox($)!==!1&&(i?He(this,e):ke(this,n,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Y),this.material.uniforms.resolution.value.set(Y.z,Y.w))}}class $e extends we{constructor(t=new Ae,e=new re({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}const qe=a.forwardRef(function({points:t,color:e=16777215,vertexColors:i,linewidth:n,lineWidth:o,segments:c,dashed:l,...u},x){var f,p;const g=K(S=>S.size),M=a.useMemo(()=>c?new we:new $e,[c]),[_]=a.useState(()=>new re),E=(i==null||(f=i[0])==null?void 0:f.length)===4?4:3,F=a.useMemo(()=>{const S=c?new ne:new Ae,T=t.map(h=>{const m=Array.isArray(h);return h instanceof y||h instanceof G?[h.x,h.y,h.z]:h instanceof D?[h.x,h.y,0]:m&&h.length===3?[h[0],h[1],h[2]]:m&&h.length===2?[h[0],h[1],0]:h});if(S.setPositions(T.flat()),i){e=16777215;const h=i.map(m=>m instanceof V?m.toArray():m);S.setColors(h.flat(),E)}return S},[t,c,i,E]);return a.useLayoutEffect(()=>{M.computeLineDistances()},[t,M]),a.useLayoutEffect(()=>{l?_.defines.USE_DASH="":delete _.defines.USE_DASH,_.needsUpdate=!0},[l,_]),a.useEffect(()=>()=>{F.dispose(),_.dispose()},[F]),a.createElement("primitive",ue({object:M,ref:x},u),a.createElement("primitive",{object:F,attach:"geometry"}),a.createElement("primitive",ue({object:_,attach:"material",color:e,vertexColors:!!i,resolution:[g.width,g.height],linewidth:(p=n??o)!==null&&p!==void 0?p:1,dashed:l,transparent:E===4},u)))});var Ke=Object.defineProperty,Ye=(r,t,e)=>t in r?Ke(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e,d=(r,t,e)=>(Ye(r,typeof t!="symbol"?t+"":t,e),e);function Q(r,t,e,i,n){let o;if(r=r.subarray||r.slice?r:r.buffer,e=e.subarray||e.slice?e:e.buffer,r=t?r.subarray?r.subarray(t,n&&t+n):r.slice(t,n&&t+n):r,e.set)e.set(r,i);else for(o=0;o<r.length;o++)e[o+i]=r[o];return e}function Xe(r){return r instanceof Float32Array?r:r instanceof ie?r.getAttribute("position").array:r.map(t=>{const e=Array.isArray(t);return t instanceof y?[t.x,t.y,t.z]:t instanceof D?[t.x,t.y,0]:e&&t.length===3?[t[0],t[1],t[2]]:e&&t.length===2?[t[0],t[1],0]:t}).flat()}class Je extends ie{constructor(){super(),d(this,"type","MeshLine"),d(this,"isMeshLine",!0),d(this,"positions",[]),d(this,"previous",[]),d(this,"next",[]),d(this,"side",[]),d(this,"width",[]),d(this,"indices_array",[]),d(this,"uvs",[]),d(this,"counters",[]),d(this,"widthCallback",null),d(this,"_attributes"),d(this,"_points",[]),d(this,"points"),d(this,"matrixWorld",new ve),Object.defineProperties(this,{points:{enumerable:!0,get(){return this._points},set(t){this.setPoints(t,this.widthCallback)}}})}setMatrixWorld(t){this.matrixWorld=t}setPoints(t,e){if(t=Xe(t),this._points=t,this.widthCallback=e??null,this.positions=[],this.counters=[],t.length&&t[0]instanceof y)for(let i=0;i<t.length;i++){const n=t[i],o=i/(t.length-1);this.positions.push(n.x,n.y,n.z),this.positions.push(n.x,n.y,n.z),this.counters.push(o),this.counters.push(o)}else for(let i=0;i<t.length;i+=3){const n=i/(t.length-1);this.positions.push(t[i],t[i+1],t[i+2]),this.positions.push(t[i],t[i+1],t[i+2]),this.counters.push(n),this.counters.push(n)}this.process()}compareV3(t,e){const i=t*6,n=e*6;return this.positions[i]===this.positions[n]&&this.positions[i+1]===this.positions[n+1]&&this.positions[i+2]===this.positions[n+2]}copyV3(t){const e=t*6;return[this.positions[e],this.positions[e+1],this.positions[e+2]]}process(){const t=this.positions.length/6;this.previous=[],this.next=[],this.side=[],this.width=[],this.indices_array=[],this.uvs=[];let e,i;this.compareV3(0,t-1)?i=this.copyV3(t-2):i=this.copyV3(0),this.previous.push(i[0],i[1],i[2]),this.previous.push(i[0],i[1],i[2]);for(let n=0;n<t;n++){if(this.side.push(1),this.side.push(-1),this.widthCallback?e=this.widthCallback(n/(t-1)):e=1,this.width.push(e),this.width.push(e),this.uvs.push(n/(t-1),0),this.uvs.push(n/(t-1),1),n<t-1){i=this.copyV3(n),this.previous.push(i[0],i[1],i[2]),this.previous.push(i[0],i[1],i[2]);const o=n*2;this.indices_array.push(o,o+1,o+2),this.indices_array.push(o+2,o+1,o+3)}n>0&&(i=this.copyV3(n),this.next.push(i[0],i[1],i[2]),this.next.push(i[0],i[1],i[2]))}this.compareV3(t-1,0)?i=this.copyV3(1):i=this.copyV3(t-1),this.next.push(i[0],i[1],i[2]),this.next.push(i[0],i[1],i[2]),!this._attributes||this._attributes.position.count!==this.counters.length?this._attributes={position:new z(new Float32Array(this.positions),3),previous:new z(new Float32Array(this.previous),3),next:new z(new Float32Array(this.next),3),side:new z(new Float32Array(this.side),1),width:new z(new Float32Array(this.width),1),uv:new z(new Float32Array(this.uvs),2),index:new z(new Uint16Array(this.indices_array),1),counters:new z(new Float32Array(this.counters),1)}:(this._attributes.position.copyArray(new Float32Array(this.positions)),this._attributes.position.needsUpdate=!0,this._attributes.previous.copyArray(new Float32Array(this.previous)),this._attributes.previous.needsUpdate=!0,this._attributes.next.copyArray(new Float32Array(this.next)),this._attributes.next.needsUpdate=!0,this._attributes.side.copyArray(new Float32Array(this.side)),this._attributes.side.needsUpdate=!0,this._attributes.width.copyArray(new Float32Array(this.width)),this._attributes.width.needsUpdate=!0,this._attributes.uv.copyArray(new Float32Array(this.uvs)),this._attributes.uv.needsUpdate=!0,this._attributes.index.copyArray(new Uint16Array(this.indices_array)),this._attributes.index.needsUpdate=!0),this.setAttribute("position",this._attributes.position),this.setAttribute("previous",this._attributes.previous),this.setAttribute("next",this._attributes.next),this.setAttribute("side",this._attributes.side),this.setAttribute("width",this._attributes.width),this.setAttribute("uv",this._attributes.uv),this.setAttribute("counters",this._attributes.counters),this.setAttribute("position",this._attributes.position),this.setAttribute("previous",this._attributes.previous),this.setAttribute("next",this._attributes.next),this.setAttribute("side",this._attributes.side),this.setAttribute("width",this._attributes.width),this.setAttribute("uv",this._attributes.uv),this.setAttribute("counters",this._attributes.counters),this.setIndex(this._attributes.index),this.computeBoundingSphere(),this.computeBoundingBox()}advance({x:t,y:e,z:i}){const n=this._attributes.position.array,o=this._attributes.previous.array,c=this._attributes.next.array,l=n.length;Q(n,0,o,0,l),Q(n,6,n,0,l-6),n[l-6]=t,n[l-5]=e,n[l-4]=i,n[l-3]=t,n[l-2]=e,n[l-1]=i,Q(n,6,c,0,l-6),c[l-6]=t,c[l-5]=e,c[l-4]=i,c[l-3]=t,c[l-2]=e,c[l-1]=i,this._attributes.position.needsUpdate=!0,this._attributes.previous.needsUpdate=!0,this._attributes.next.needsUpdate=!0}}const Qe=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  #include <fog_pars_vertex>
  #include <clipping_planes_pars_vertex>

  attribute vec3 previous;
  attribute vec3 next;
  attribute float side;
  attribute float width;
  attribute float counters;
  
  uniform vec2 resolution;
  uniform float lineWidth;
  uniform vec3 color;
  uniform float opacity;
  uniform float sizeAttenuation;
  
  varying vec2 vUV;
  varying vec4 vColor;
  varying float vCounters;
  
  vec2 fix(vec4 i, float aspect) {
    vec2 res = i.xy / i.w;
    res.x *= aspect;
    return res;
  }
  
  void main() {
    float aspect = resolution.x / resolution.y;
    vColor = vec4(color, opacity);
    vUV = uv;
    vCounters = counters;
  
    mat4 m = projectionMatrix * modelViewMatrix;
    vec4 finalPosition = m * vec4(position, 1.0) * aspect;
    vec4 prevPos = m * vec4(previous, 1.0);
    vec4 nextPos = m * vec4(next, 1.0);
  
    vec2 currentP = fix(finalPosition, aspect);
    vec2 prevP = fix(prevPos, aspect);
    vec2 nextP = fix(nextPos, aspect);
  
    float w = lineWidth * width;
  
    vec2 dir;
    if (nextP == currentP) dir = normalize(currentP - prevP);
    else if (prevP == currentP) dir = normalize(nextP - currentP);
    else {
      vec2 dir1 = normalize(currentP - prevP);
      vec2 dir2 = normalize(nextP - currentP);
      dir = normalize(dir1 + dir2);
  
      vec2 perp = vec2(-dir1.y, dir1.x);
      vec2 miter = vec2(-dir.y, dir.x);
      //w = clamp(w / dot(miter, perp), 0., 4. * lineWidth * width);
    }
  
    //vec2 normal = (cross(vec3(dir, 0.), vec3(0., 0., 1.))).xy;
    vec4 normal = vec4(-dir.y, dir.x, 0., 1.);
    normal.xy *= .5 * w;
    //normal *= projectionMatrix;
    if (sizeAttenuation == 0.) {
      normal.xy *= finalPosition.w;
      normal.xy /= (vec4(resolution, 0., 1.) * projectionMatrix).xy * aspect;
    }
  
    finalPosition.xy += normal.xy * side;
    gl_Position = finalPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    #include <clipping_planes_vertex>
    #include <fog_vertex>
  }
`,Ze=parseInt(Pe.replace(/\D+/g,"")),et=Ze>=154?"colorspace_fragment":"encodings_fragment",tt=`
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  
  uniform sampler2D map;
  uniform sampler2D alphaMap;
  uniform float useGradient;
  uniform float useMap;
  uniform float useAlphaMap;
  uniform float useDash;
  uniform float dashArray;
  uniform float dashOffset;
  uniform float dashRatio;
  uniform float visibility;
  uniform float alphaTest;
  uniform vec2 repeat;
  uniform vec3 gradient[2];
  
  varying vec2 vUV;
  varying vec4 vColor;
  varying float vCounters;
  
  void main() {
    #include <logdepthbuf_fragment>
    vec4 diffuseColor = vColor;
    if (useGradient == 1.) diffuseColor = vec4(mix(gradient[0], gradient[1], vCounters), 1.0);
    if (useMap == 1.) diffuseColor *= texture2D(map, vUV * repeat);
    if (useAlphaMap == 1.) diffuseColor.a *= texture2D(alphaMap, vUV * repeat).a;
    if (diffuseColor.a < alphaTest) discard;
    if (useDash == 1.) diffuseColor.a *= ceil(mod(vCounters + dashOffset, dashArray) - (dashArray * dashRatio));
    diffuseColor.a *= step(vCounters, visibility);
    #include <clipping_planes_fragment>
    gl_FragColor = diffuseColor;     
    #include <fog_fragment>
    #include <tonemapping_fragment>
    #include <${et}>
  }
`;class st extends se{constructor(t){super({uniforms:{...ee.fog,lineWidth:{value:1},map:{value:null},useMap:{value:0},alphaMap:{value:null},useAlphaMap:{value:0},color:{value:new V(16777215)},gradient:{value:[new V(16711680),new V(65280)]},opacity:{value:1},resolution:{value:new D(1,1)},sizeAttenuation:{value:1},dashArray:{value:0},dashOffset:{value:0},dashRatio:{value:.5},useDash:{value:0},useGradient:{value:0},visibility:{value:1},alphaTest:{value:0},repeat:{value:new D(1,1)}},vertexShader:Qe,fragmentShader:tt}),d(this,"lineWidth"),d(this,"map"),d(this,"useMap"),d(this,"alphaMap"),d(this,"useAlphaMap"),d(this,"color"),d(this,"gradient"),d(this,"resolution"),d(this,"sizeAttenuation"),d(this,"dashArray"),d(this,"dashOffset"),d(this,"dashRatio"),d(this,"useDash"),d(this,"useGradient"),d(this,"visibility"),d(this,"repeat"),this.type="MeshLineMaterial",Object.defineProperties(this,{lineWidth:{enumerable:!0,get(){return this.uniforms.lineWidth.value},set(e){this.uniforms.lineWidth.value=e}},map:{enumerable:!0,get(){return this.uniforms.map.value},set(e){this.uniforms.map.value=e}},useMap:{enumerable:!0,get(){return this.uniforms.useMap.value},set(e){this.uniforms.useMap.value=e}},alphaMap:{enumerable:!0,get(){return this.uniforms.alphaMap.value},set(e){this.uniforms.alphaMap.value=e}},useAlphaMap:{enumerable:!0,get(){return this.uniforms.useAlphaMap.value},set(e){this.uniforms.useAlphaMap.value=e}},color:{enumerable:!0,get(){return this.uniforms.color.value},set(e){this.uniforms.color.value=e}},gradient:{enumerable:!0,get(){return this.uniforms.gradient.value},set(e){this.uniforms.gradient.value=e}},opacity:{enumerable:!0,get(){return this.uniforms.opacity.value},set(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get(){return this.uniforms.resolution.value},set(e){this.uniforms.resolution.value.copy(e)}},sizeAttenuation:{enumerable:!0,get(){return this.uniforms.sizeAttenuation.value},set(e){this.uniforms.sizeAttenuation.value=e}},dashArray:{enumerable:!0,get(){return this.uniforms.dashArray.value},set(e){this.uniforms.dashArray.value=e,this.useDash=e!==0?1:0}},dashOffset:{enumerable:!0,get(){return this.uniforms.dashOffset.value},set(e){this.uniforms.dashOffset.value=e}},dashRatio:{enumerable:!0,get(){return this.uniforms.dashRatio.value},set(e){this.uniforms.dashRatio.value=e}},useDash:{enumerable:!0,get(){return this.uniforms.useDash.value},set(e){this.uniforms.useDash.value=e}},useGradient:{enumerable:!0,get(){return this.uniforms.useGradient.value},set(e){this.uniforms.useGradient.value=e}},visibility:{enumerable:!0,get(){return this.uniforms.visibility.value},set(e){this.uniforms.visibility.value=e}},alphaTest:{enumerable:!0,get(){return this.uniforms.alphaTest.value},set(e){this.uniforms.alphaTest.value=e}},repeat:{enumerable:!0,get(){return this.uniforms.repeat.value},set(e){this.uniforms.repeat.value.copy(e)}}}),this.setValues(t)}copy(t){return super.copy(t),this.lineWidth=t.lineWidth,this.map=t.map,this.useMap=t.useMap,this.alphaMap=t.alphaMap,this.useAlphaMap=t.useAlphaMap,this.color.copy(t.color),this.gradient=t.gradient,this.opacity=t.opacity,this.resolution.copy(t.resolution),this.sizeAttenuation=t.sizeAttenuation,this.dashArray=t.dashArray,this.dashOffset=t.dashOffset,this.dashRatio=t.dashRatio,this.useDash=t.useDash,this.useGradient=t.useGradient,this.visibility=t.visibility,this.alphaTest=t.alphaTest,this.repeat.copy(t.repeat),this}}const je={width:.2,length:1,decay:1,local:!1,stride:0,interval:1},it=(r,t=1)=>(r.set(r.subarray(t)),r.fill(-1/0,-t),r);function nt(r,t){const{length:e,local:i,decay:n,interval:o,stride:c}={...je,...t},l=a.useRef(null),[u]=a.useState(()=>new y);a.useLayoutEffect(()=>{r&&(l.current=Float32Array.from({length:e*10*3},(p,g)=>r.position.getComponent(g%3)))},[e,r]);const x=a.useRef(new y),f=a.useRef(0);return v(()=>{if(r&&l.current){if(f.current===0){let p;i?p=r.position:(r.getWorldPosition(u),p=u);const g=1*n;for(let M=0;M<g;M++)p.distanceTo(x.current)<c||(it(l.current,3),l.current.set(p.toArray(),l.current.length-3));x.current.copy(p)}f.current++,f.current=f.current%o}}),l}const rt=a.forwardRef((r,t)=>{const{children:e}=r,{width:i,length:n,decay:o,local:c,stride:l,interval:u}={...je,...r},{color:x="hotpink",attenuation:f,target:p}=r,g=K(m=>m.size),M=K(m=>m.scene),_=a.useRef(null),[E,F]=a.useState(null),S=nt(E,{length:n,decay:o,local:c,stride:l,interval:u});a.useEffect(()=>{const m=p?.current||_.current.children.find(H=>H instanceof Le);m&&F(m)},[S,p]);const T=a.useMemo(()=>new Je,[]),h=a.useMemo(()=>{var m,H;const oe=new st({lineWidth:.1*i,color:x,sizeAttenuation:1,resolution:new D(g.width,g.height)});let N;if(e)if(Array.isArray(e))N=e.find(W=>{const ae=W;return typeof ae.type=="string"&&ae.type==="meshLineMaterial"});else{const W=e;typeof W.type=="string"&&W.type==="meshLineMaterial"&&(N=W)}return typeof((m=N)==null?void 0:m.props)=="object"&&((H=N)==null?void 0:H.props)!==null&&oe.setValues(N.props),oe},[i,x,g,e]);return a.useEffect(()=>{h.uniforms.resolution.value.set(g.width,g.height)},[g]),v(()=>{S.current&&T.setPoints(S.current,f)}),a.createElement("group",null,Te(a.createElement("mesh",{ref:t,geometry:T,material:h}),M),a.createElement("group",{ref:_},e))});class ot extends se{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
      uniform float time;
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
        gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + sin(time + 100.0));
        gl_Position = projectionMatrix * mvPosition;
      }`,fragmentShader:`
      uniform sampler2D pointTexture;
      uniform float fade;
      varying vec3 vColor;
      void main() {
        float opacity = 1.0;
        if (fade == 1.0) {
          float d = distance(gl_PointCoord, vec2(0.5, 0.5));
          opacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
        }
        gl_FragColor = vec4(vColor, opacity);

        #include <tonemapping_fragment>
	      #include <${We>=154?"colorspace_fragment":"encodings_fragment"}>
      }`})}}const at=r=>new y().setFromSpherical(new Ue(r,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),lt=a.forwardRef(({radius:r=100,depth:t=50,count:e=5e3,saturation:i=0,factor:n=4,fade:o=!1,speed:c=1},l)=>{const u=a.useRef(null),[x,f,p]=a.useMemo(()=>{const M=[],_=[],E=Array.from({length:e},()=>(.5+.5*Math.random())*n),F=new V;let S=r+t;const T=t/e;for(let h=0;h<e;h++)S-=T*Math.random(),M.push(...at(S).toArray()),F.setHSL(h/e,i,.9),_.push(F.r,F.g,F.b);return[new Float32Array(M),new Float32Array(_),new Float32Array(E)]},[e,t,n,r,i]);v(M=>u.current&&(u.current.uniforms.time.value=M.clock.elapsedTime*c));const[g]=a.useState(()=>new ot);return a.createElement("points",{ref:l},a.createElement("bufferGeometry",null,a.createElement("bufferAttribute",{attach:"attributes-position",args:[x,3]}),a.createElement("bufferAttribute",{attach:"attributes-color",args:[f,3]}),a.createElement("bufferAttribute",{attach:"attributes-size",args:[p,1]})),a.createElement("primitive",{ref:u,object:g,attach:"material",blending:ze,"uniforms-fade-value":o,depthWrite:!1,transparent:!0,vertexColors:!0}))}),U=[{chapter:"00 / Enter",title:`We engineer
the next era
of digital experiences.`,body:"Propilo is a technology studio crafting software, brand and automation systems for ambitious companies across the globe.",meta:["Studio est. 2019","Global engagements","Premium partnerships"]},{chapter:"01 / Story",title:`A studio born
from a single
belief.`,body:"That serious digital products are built at the intersection of engineering rigour and editorial taste — never one without the other.",meta:["Mission · Build the digital infrastructure of ambitious companies","Vision · A studio synonymous with category-defining work"]},{chapter:"02 / Innovation Core",title:`Ideas, suspended
in orbit.`,body:"Research, prototyping and applied creative technology. Every product begins as gravity — a clear thesis the universe organises itself around.",meta:["R&D Lab","Rapid prototyping","Applied AI"]},{chapter:"03 / Software City",title:`A living
software
ecosystem.`,body:"Distributed systems, micro-services and platform engineering. Data highways move at the speed of decisions; uptime is a quiet promise.",meta:["Node · Go · Rust · Python","Postgres · Redis · Kafka","AWS · GCP · Cloudflare"]},{chapter:"04 / Mobile Atelier",title:`Native rituals.
Daily-driver
apps.`,body:"iOS, Android and cross-platform builds engineered for the small moments — the ones users return to twenty times a day.",meta:["Swift · Kotlin","React Native · Flutter","60fps interaction"]},{chapter:"05 / Web Cathedral",title:`Web experiences
built like
architecture.`,body:"Marketing surfaces, commerce platforms and product UIs — sculpted with the same care a luxury house gives a flagship store.",meta:["Next · Remix · TanStack","Headless CMS","Edge-delivered"]},{chapter:"06 / Design Lab",title:`Interfaces
that feel
inevitable.`,body:"Motion, typography and interaction design refined to the precision of an industrial instrument. Wireframes assemble themselves; glass materialises.",meta:["Design systems","Prototyping","Motion language"]},{chapter:"07 / Brand Universe",title:`Identities
with
gravitational pull.`,body:"Brand systems, narrative and visual language engineered to magnetise the right attention and compound trust over time.",meta:["Naming · Strategy","Identity systems","Editorial direction"]},{chapter:"08 / Marketing Constellation",title:`Audiences,
mapped
and awakened.`,body:"Content engines, paid orchestration and SEO infrastructure that turn visibility into recurring demand.",meta:["Performance · SEO","Content systems","Lifecycle automation"]},{chapter:"09 / Automation Network",title:`Automation
that compounds
your advantage.`,body:"AI agents, integration fabrics and workflow engines woven into the fabric of how your business actually operates.",meta:["LLM orchestration","Workflow engines","Integration fabric"]},{chapter:"10 / Technology Galaxy",title:`Our tools,
as constellations.`,body:"React planets and Node ecosystems orbit Cloud infrastructure. Every dependency a deliberate choice; every layer auditable.",meta:["React · Vue · Svelte","Node · Go · Python","AWS · GCP · Cloudflare"]},{chapter:"11 / Industry Districts",title:`We've shipped
across
five districts.`,body:"Healthcare, Real Estate, Education, Finance and Technology. Each district shaped by its own constraints and rituals.",meta:["Healthcare","Real Estate","Education","Finance","Technology"]},{chapter:"12 / Portfolio Dimension",title:`Selected
orbits
we've engineered.`,body:"Step inside the projects. Each environment carries the metrics, the craft and the partnership that produced it.",meta:["Lumina Bank · +312% activation","Apex Estates · ×4 lead velocity","Helia Health · 98 NPS"]},{chapter:"13 / Trust Sphere",title:`What partners
say, in
their own gravity.`,body:"Testimonials, achievements and the quiet metrics. Trust, as a renewable resource.",meta:["120+ shipped","32 industries","98% retention"]},{chapter:"14 / Careers",title:`Build the next
orbit with us.`,body:"Designers, engineers and strategists. Remote-first, deeply collaborative, allergic to mediocrity.",meta:["Senior Engineers","Product Designers","Brand Strategists"]},{chapter:"15 / Command Center",title:`Let's build
your next
orbit.`,body:"Selected partners. Premium engagements. Begin a conversation with the studio.",meta:["hello@propilo.com","Studios · Remote-first","Reply within 24h"]}],Me=U.length,w=14;function Gt(){return s.jsxs("div",{className:"fixed inset-0 bg-[#F4F3EE] text-[#0A0A0F]",children:[s.jsxs(Ie,{dpr:[1,1.6],gl:{antialias:!0,alpha:!1,powerPreference:"high-performance"},camera:{position:[0,0,6],fov:42},children:[s.jsx("color",{attach:"background",args:["#F4F3EE"]}),s.jsx("fog",{attach:"fog",args:["#F4F3EE",14,42]}),s.jsxs(a.Suspense,{fallback:null,children:[s.jsx(Re,{preset:"city",environmentIntensity:.55}),s.jsx("ambientLight",{intensity:.4}),s.jsx("directionalLight",{position:[6,8,4],intensity:1.1,color:"#FFF6E2"}),s.jsx("directionalLight",{position:[-6,-2,-4],intensity:.4,color:"#E9DAB8"}),s.jsxs(Ge,{pages:Me,damping:.28,children:[s.jsx(ct,{}),s.jsx(Oe,{html:!0,style:{width:"100%"},children:s.jsx(Ct,{})})]}),s.jsx(Be,{all:!0})]})]}),s.jsx(Pt,{}),s.jsx(Lt,{}),s.jsx(Tt,{})]})}function ct(){const r=Ne(),t=a.useRef(null),{camera:e,pointer:i}=K(),n=a.useRef(new y);return v((o,c)=>{const l=r.offset,u=-l*w*(U.length-1),x=Math.sin(l*Math.PI*2)*.6,f=Math.cos(l*Math.PI*1.6)*.3;e.position.x+=(i.x*1.4+x-e.position.x)*Math.min(1,c*2),e.position.y+=(-i.y*.7+f-e.position.y)*Math.min(1,c*2),e.position.z+=(u+6-e.position.z)*Math.min(1,c*3),n.current.set(0,0,u-2),e.lookAt(n.current),t.current&&(t.current.rotation.y=l*.35)}),s.jsxs("group",{ref:t,children:[s.jsx(lt,{radius:70,depth:50,count:1600,factor:2,saturation:0,fade:!0,speed:.5}),s.jsx(Ve,{count:140,scale:[24,12,60],size:2.4,speed:.35,color:"#D6B36A"}),s.jsx(ut,{position:[0,0,0]}),s.jsx(ht,{position:[0,0,-w*1]}),s.jsx(dt,{position:[0,0,-w*2]}),s.jsx(pt,{position:[0,0,-w*3]}),s.jsx(mt,{position:[0,0,-w*4]}),s.jsx(gt,{position:[0,0,-w*5]}),s.jsx(xt,{position:[0,0,-w*6]}),s.jsx(vt,{position:[0,0,-w*7]}),s.jsx(yt,{position:[0,0,-w*8]}),s.jsx(bt,{position:[0,0,-w*9]}),s.jsx(At,{position:[0,0,-w*10]}),s.jsx(wt,{position:[0,0,-w*11]}),s.jsx(jt,{position:[0,0,-w*12]}),s.jsx(Mt,{position:[0,0,-w*13]}),s.jsx(St,{position:[0,0,-w*14]}),s.jsx(_t,{position:[0,0,-w*15]}),s.jsx(Ft,{}),s.jsx(Et,{})]})}function ut({position:r}){const t=a.useRef(null),e=a.useMemo(()=>Array.from({length:48},()=>({seed:Math.random(),target:new y((Math.random()-.5)*4.2,(Math.random()-.5)*3.2,(Math.random()-.5)*4.2),start:new y((Math.random()-.5)*28,(Math.random()-.5)*20,(Math.random()-.5)*28),rot:new De(Math.random()*Math.PI,Math.random()*Math.PI,0)})),[]);return v(({clock:i})=>{const n=Math.min(1,i.elapsedTime/3.4),o=1-Math.pow(1-n,4);t.current.children.forEach((c,l)=>{const u=e[l];c.position.lerpVectors(u.start,u.target,o),c.rotation.x=u.rot.x+i.elapsedTime*.08*(u.seed-.5),c.rotation.y=u.rot.y+i.elapsedTime*.1*(u.seed-.5)})}),s.jsxs("group",{position:r,children:[s.jsx("group",{ref:t,children:e.map((i,n)=>s.jsxs("mesh",{children:[s.jsx("boxGeometry",{args:[.32,.32,.32]}),s.jsx("meshPhysicalMaterial",{color:n%5===0?"#C9A85A":"#FFFFFF",metalness:.6,roughness:.15,clearcoat:1,clearcoatRoughness:.1})]},n))}),s.jsx(R,{speed:1.2,rotationIntensity:.4,floatIntensity:.6,children:s.jsxs("mesh",{children:[s.jsx("icosahedronGeometry",{args:[1.1,0]}),s.jsx(O,{thickness:.6,transmission:1,roughness:.05,ior:1.35,chromaticAberration:.04,backside:!0,color:"#FFFFFF"})]})})]})}function ht({position:r}){const t=a.useRef(null),e=a.useRef(null);return v(({clock:i})=>{t.current.rotation.y=i.elapsedTime*.18,e.current.rotation.z=i.elapsedTime*.06}),s.jsxs("group",{position:r,children:[s.jsxs("mesh",{ref:t,children:[s.jsx("boxGeometry",{args:[1.4,3.2,.18]}),s.jsx("meshPhysicalMaterial",{color:"#0A0A0F",metalness:.6,roughness:.25,clearcoat:1})]}),s.jsx(R,{speed:1.2,floatIntensity:.4,children:s.jsxs("mesh",{position:[1.6,.8,0],children:[s.jsx("sphereGeometry",{args:[.32,48,48]}),s.jsx(O,{thickness:.6,transmission:1,roughness:.05,ior:1.4,color:"#FFFFFF"})]})}),s.jsx("group",{ref:e,children:[2.2,2.7,3.3].map((i,n)=>s.jsxs("mesh",{rotation:[Math.PI/2+n*.3,0,n*.4],children:[s.jsx("torusGeometry",{args:[i,.006,6,200]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",metalness:1,roughness:.2})]},n))})]})}function dt({position:r}){const t=a.useRef(null);return v(({clock:e})=>{t.current.rotation.y=e.elapsedTime*.15,t.current.rotation.x=Math.sin(e.elapsedTime*.2)*.15}),s.jsxs("group",{position:r,children:[s.jsx(R,{floatIntensity:.8,speed:1,children:s.jsxs("mesh",{children:[s.jsx("sphereGeometry",{args:[1.4,64,64]}),s.jsx(O,{thickness:1,transmission:1,roughness:.08,ior:1.4,chromaticAberration:.06,color:"#FFFFFF"})]})}),s.jsxs("group",{ref:t,children:[[2.4,3.1,3.9,4.6].map((e,i)=>s.jsxs("mesh",{rotation:[Math.PI/2+i*.4,i*.6,0],children:[s.jsx("torusGeometry",{args:[e,.012,8,160]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",metalness:.9,roughness:.2})]},i)),Array.from({length:26}).map((e,i)=>{const n=i/26*Math.PI*2,o=2.4+i%4*.6;return s.jsxs("mesh",{position:[Math.cos(n)*o,Math.sin(n*1.3)*.6,Math.sin(n)*o],children:[s.jsx("sphereGeometry",{args:[.08,16,16]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",emissive:"#C9A85A",emissiveIntensity:.7})]},i)})]})]})}function pt({position:r}){const t=a.useMemo(()=>Array.from({length:42},()=>({x:(Math.random()-.5)*8,z:(Math.random()-.5)*8,h:.6+Math.random()*2.6,w:.35+Math.random()*.25,seed:Math.random()})),[]),e=a.useRef(null);return v(({clock:i})=>{e.current.children.forEach((n,o)=>{const c=t[o];c&&(n.scale.y=1+Math.sin(i.elapsedTime*.8+c.seed*6)*.04)})}),s.jsxs("group",{position:r,children:[s.jsx("group",{ref:e,children:t.map((i,n)=>s.jsxs("mesh",{position:[i.x,i.h/2-1.2,i.z],children:[s.jsx("boxGeometry",{args:[i.w,i.h,i.w]}),s.jsx("meshPhysicalMaterial",{color:n%7===0?"#C9A85A":"#FFFFFF",metalness:.5,roughness:.25,clearcoat:1})]},n))}),[.4,-.2,-.8].map((i,n)=>s.jsx(ft,{y:i,offset:n*.7},n)),s.jsx(R,{speed:1.5,floatIntensity:.6,children:s.jsxs("mesh",{position:[0,1.6,0],children:[s.jsx("torusKnotGeometry",{args:[.45,.13,160,18]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",metalness:1,roughness:.18})]})})]})}function ft({y:r,offset:t}){const e=a.useRef(null);return v(({clock:i})=>{e.current&&(e.current.position.x=(i.elapsedTime*2+t)%12-6)}),s.jsxs(s.Fragment,{children:[s.jsxs("mesh",{position:[0,r,0],rotation:[0,0,Math.PI/2],children:[s.jsx("cylinderGeometry",{args:[.004,.004,16,6]}),s.jsx("meshBasicMaterial",{color:"#C9A85A",transparent:!0,opacity:.18})]}),s.jsxs("mesh",{ref:e,position:[0,r,0],children:[s.jsx("sphereGeometry",{args:[.04,12,12]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",emissive:"#C9A85A",emissiveIntensity:1.2})]})]})}function mt({position:r}){const t=a.useRef(null);return v(({clock:e})=>{t.current.children.forEach((i,n)=>{i.rotation.y=Math.sin(e.elapsedTime*.4+n)*.4,i.position.y=Math.sin(e.elapsedTime*.6+n*1.4)*.2+(n-2)*.6})}),s.jsx("group",{position:r,children:s.jsx("group",{ref:t,children:Array.from({length:5}).map((e,i)=>s.jsxs("group",{position:[(i-2)*1.1,0,i%2?.4:-.4],children:[s.jsxs("mesh",{children:[s.jsx("boxGeometry",{args:[.7,1.4,.06]}),s.jsx("meshPhysicalMaterial",{color:"#0A0A0F",metalness:.7,roughness:.2,clearcoat:1})]}),s.jsxs("mesh",{position:[0,0,.032],children:[s.jsx("planeGeometry",{args:[.6,1.28]}),s.jsx("meshBasicMaterial",{color:i%2?"#C9A85A":"#F4F3EE",transparent:!0,opacity:.85})]})]},i))})})}function gt({position:r}){return s.jsx("group",{position:r,children:Array.from({length:8}).map((t,e)=>s.jsxs("group",{position:[(e-3.5)*1.1,0,-e*.4],children:[s.jsxs("mesh",{position:[0,0,0],children:[s.jsx("torusGeometry",{args:[.9,.03,16,64,Math.PI]}),s.jsx("meshPhysicalMaterial",{color:"#FFFFFF",metalness:.4,roughness:.15,transmission:.7,thickness:.3,ior:1.3})]}),s.jsxs("mesh",{position:[-.9,-.4,0],children:[s.jsx("cylinderGeometry",{args:[.04,.04,.8,12]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",metalness:1,roughness:.2})]}),s.jsxs("mesh",{position:[.9,-.4,0],children:[s.jsx("cylinderGeometry",{args:[.04,.04,.8,12]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",metalness:1,roughness:.2})]})]},e))})}function xt({position:r}){const t=a.useRef(null);return v(({clock:e})=>{t.current.children.forEach((i,n)=>{i.position.x=Math.sin(e.elapsedTime*.4+n)*.3,i.rotation.z=Math.sin(e.elapsedTime*.2+n*.5)*.05})}),s.jsxs("group",{position:r,children:[s.jsx("group",{ref:t,children:Array.from({length:9}).map((e,i)=>s.jsxs("mesh",{position:[0,0,-i*.32],rotation:[0,0,(i-4)*.05],children:[s.jsx("planeGeometry",{args:[3.2-i*.16,2-i*.08,1,1]}),s.jsx("meshPhysicalMaterial",{color:"#FFFFFF",transmission:.92,roughness:.08,thickness:.2,ior:1.4,transparent:!0,opacity:.55,side:ye})]},i))}),s.jsxs("mesh",{position:[0,0,.6],children:[s.jsx("ringGeometry",{args:[1.1,1.13,96]}),s.jsx("meshBasicMaterial",{color:"#C9A85A"})]})]})}function vt({position:r}){const t=a.useRef(null);return v(({clock:e})=>{t.current.rotation.y=e.elapsedTime*.5,t.current.rotation.x=Math.sin(e.elapsedTime*.3)*.2}),s.jsxs("group",{position:r,children:[s.jsxs("mesh",{ref:t,children:[s.jsx("torusKnotGeometry",{args:[1,.32,220,28]}),s.jsx("meshPhysicalMaterial",{color:"#C9A85A",metalness:1,roughness:.12,clearcoat:1})]}),[1.6,1.95,2.3].map((e,i)=>s.jsxs("mesh",{rotation:[Math.PI/2,0,i*.7],children:[s.jsx("torusGeometry",{args:[e,.008,6,160]}),s.jsx("meshStandardMaterial",{color:"#0A0A0F",metalness:.4,roughness:.5})]},i))]})}function yt({position:r}){const t=a.useRef(null),e=a.useMemo(()=>Array.from({length:36},(i,n)=>{const o=n/36*Math.PI*2,c=2.4+Math.sin(n*.7)*.6;return new y(Math.cos(o)*c,Math.sin(n*.5)*.8,Math.sin(o)*c)}),[]);return v(({clock:i})=>{t.current.rotation.y=i.elapsedTime*.1}),s.jsxs("group",{position:r,ref:t,children:[e.map((i,n)=>s.jsxs("mesh",{position:i,children:[s.jsx("sphereGeometry",{args:[.06+(n%4===0?.06:0),12,12]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",emissive:"#C9A85A",emissiveIntensity:.9})]},n)),s.jsx(qe,{points:[...e,e[0]],color:"#0A0A0F",opacity:.18,transparent:!0,lineWidth:1}),s.jsx(R,{speed:1.2,floatIntensity:.6,children:s.jsxs("mesh",{children:[s.jsx("icosahedronGeometry",{args:[.7,1]}),s.jsx(O,{thickness:.5,transmission:1,roughness:.05,ior:1.35,color:"#FFFFFF"})]})})]})}function bt({position:r}){const t=a.useRef(null),e=a.useMemo(()=>Array.from({length:36},()=>{const n=1.8+Math.random()*1.8,o=Math.random()*Math.PI*2,c=(Math.random()-.5)*Math.PI;return new y(Math.cos(o)*Math.cos(c)*n,Math.sin(c)*n,Math.sin(o)*Math.cos(c)*n)}),[]),i=a.useMemo(()=>{const n=[];return e.forEach((o,c)=>{e.slice(c+1).forEach(l=>{o.distanceTo(l)<1.6&&n.push(o,l)})}),new ie().setFromPoints(n)},[e]);return v(({clock:n})=>{t.current.rotation.y=n.elapsedTime*.12}),s.jsxs("group",{position:r,ref:t,children:[e.map((n,o)=>s.jsxs("mesh",{position:n,children:[s.jsx("sphereGeometry",{args:[.07,16,16]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",emissive:"#C9A85A",emissiveIntensity:.8})]},o)),s.jsx("lineSegments",{geometry:i,children:s.jsx("lineBasicMaterial",{color:"#0A0A0F",transparent:!0,opacity:.25})})]})}function At({position:r}){const t=a.useRef(null),e=a.useMemo(()=>[{name:"React",color:"#C9A85A",r:.55,dist:2.4,speed:.6},{name:"Node",color:"#FFFFFF",r:.45,dist:3.2,speed:.45},{name:"Vue",color:"#0A0A0F",r:.35,dist:4,speed:.36},{name:"Cloud",color:"#C9A85A",r:.5,dist:4.8,speed:.28},{name:"AI",color:"#FFFFFF",r:.3,dist:1.6,speed:.9}],[]);return v(({clock:i})=>{t.current.children.forEach((n,o)=>{const c=e[o],l=i.elapsedTime*c.speed;n.position.set(Math.cos(l)*c.dist,Math.sin(l*.7)*.4,Math.sin(l)*c.dist)})}),s.jsxs("group",{position:r,children:[s.jsxs("mesh",{children:[s.jsx("sphereGeometry",{args:[.9,48,48]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",emissive:"#C9A85A",emissiveIntensity:.9})]}),s.jsx("group",{ref:t,children:e.map((i,n)=>s.jsxs("mesh",{children:[s.jsx("sphereGeometry",{args:[i.r,32,32]}),s.jsx("meshPhysicalMaterial",{color:i.color,metalness:.6,roughness:.25,clearcoat:1})]},n))}),e.map((i,n)=>s.jsxs("mesh",{rotation:[Math.PI/2,0,0],children:[s.jsx("torusGeometry",{args:[i.dist,.004,6,160]}),s.jsx("meshBasicMaterial",{color:"#C9A85A",transparent:!0,opacity:.2})]},n))]})}function wt({position:r}){const t=a.useMemo(()=>[{c:"#C9A85A",x:-3},{c:"#FFFFFF",x:-1.5},{c:"#0A0A0F",x:0},{c:"#C9A85A",x:1.5},{c:"#FFFFFF",x:3}],[]),e=a.useRef(null);return v(({clock:i})=>{e.current.children.forEach((n,o)=>{n.rotation.y=i.elapsedTime*.3+o})}),s.jsx("group",{position:r,children:s.jsx("group",{ref:e,children:t.map((i,n)=>s.jsxs("group",{position:[i.x,0,0],children:[s.jsxs("mesh",{children:[s.jsx("octahedronGeometry",{args:[.55,0]}),s.jsx("meshPhysicalMaterial",{color:i.c,metalness:.7,roughness:.2,clearcoat:1})]}),s.jsxs("mesh",{rotation:[Math.PI/2,0,0],children:[s.jsx("torusGeometry",{args:[.85,.005,6,96]}),s.jsx("meshBasicMaterial",{color:"#C9A85A"})]})]},n))})})}function jt({position:r}){const t=a.useRef(null);return v(({clock:e})=>{t.current.children.forEach((i,n)=>{i.position.z=Math.sin(e.elapsedTime*.4+n*1.2)*.3,i.rotation.y=Math.sin(e.elapsedTime*.3+n)*.15})}),s.jsx("group",{position:r,children:s.jsx("group",{ref:t,children:Array.from({length:6}).map((e,i)=>{const n=i/6*Math.PI*2,o=2.4;return s.jsxs("group",{position:[Math.cos(n)*o,Math.sin(n*.6)*.4,Math.sin(n)*o],children:[s.jsxs("mesh",{rotation:[0,-n+Math.PI/2,0],children:[s.jsx("planeGeometry",{args:[1.5,1]}),s.jsx("meshPhysicalMaterial",{color:i%2?"#C9A85A":"#0A0A0F",metalness:.5,roughness:.25,side:ye})]}),s.jsxs("mesh",{rotation:[0,-n+Math.PI/2,0],position:[0,0,.01],children:[s.jsx("planeGeometry",{args:[1.42,.92]}),s.jsx("meshBasicMaterial",{color:"#FFFFFF",transparent:!0,opacity:.08})]})]},i)})})})}function Mt({position:r}){const t=a.useRef(null);return v(({clock:e})=>{t.current.rotation.y=e.elapsedTime*.15}),s.jsxs("group",{position:r,children:[s.jsx(R,{floatIntensity:.6,speed:1,children:s.jsxs("mesh",{children:[s.jsx("sphereGeometry",{args:[1.6,64,64]}),s.jsx(O,{thickness:1.2,transmission:1,roughness:.05,ior:1.45,chromaticAberration:.07,color:"#FFFFFF"})]})}),s.jsx("group",{ref:t,children:Array.from({length:18}).map((e,i)=>{const n=i/18*Math.PI*2;return s.jsxs("mesh",{position:[Math.cos(n)*2.6,Math.sin(n*2)*.6,Math.sin(n)*2.6],children:[s.jsx("boxGeometry",{args:[.04,.4+i%5*.1,.04]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",emissive:"#C9A85A",emissiveIntensity:.7})]},i)})})]})}function St({position:r}){const t=a.useRef(null),e=a.useMemo(()=>Array.from({length:28},()=>({o:new y((Math.random()-.5)*6,(Math.random()-.5)*3,(Math.random()-.5)*4),s:.5+Math.random()})),[]);return v(({clock:i})=>{t.current.children.forEach((n,o)=>{const c=e[o];n.position.x=c.o.x+Math.sin(i.elapsedTime*c.s+o)*.6,n.position.y=c.o.y+Math.cos(i.elapsedTime*c.s*.7+o)*.4,n.rotation.z=i.elapsedTime*c.s*.4})}),s.jsx("group",{position:r,children:s.jsx("group",{ref:t,children:e.map((i,n)=>s.jsxs("mesh",{children:[s.jsx("tetrahedronGeometry",{args:[.18,0]}),s.jsx("meshPhysicalMaterial",{color:n%4===0?"#C9A85A":"#FFFFFF",metalness:.6,roughness:.2,clearcoat:1})]},n))})})}function _t({position:r}){const t=a.useRef(null),e=a.useRef(null);return v(({clock:i})=>{const n=1+Math.sin(i.elapsedTime*1.4)*.05;e.current.scale.setScalar(n),t.current.rotation.z=i.elapsedTime*.4}),s.jsxs("group",{position:r,children:[s.jsx(R,{floatIntensity:.6,speed:1.4,children:s.jsxs("mesh",{ref:e,children:[s.jsx("sphereGeometry",{args:[.9,64,64]}),s.jsx(O,{thickness:.8,transmission:1,roughness:.05,ior:1.4,chromaticAberration:.05,color:"#FFFFFF"})]})}),s.jsxs("mesh",{ref:t,rotation:[Math.PI/2.4,0,0],children:[s.jsx("torusGeometry",{args:[1.6,.012,8,200]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",metalness:1,roughness:.2})]}),Array.from({length:5}).map((i,n)=>{const o=n/5*Math.PI*2;return s.jsxs("mesh",{position:[Math.cos(o)*2.4,Math.sin(o)*2.4,0],children:[s.jsx("sphereGeometry",{args:[.06,12,12]}),s.jsx("meshStandardMaterial",{color:"#C9A85A",emissive:"#C9A85A",emissiveIntensity:1})]},n)})]})}function Ft(){const r=a.useRef(null);return v(({clock:t})=>{r.current.children.forEach((e,i)=>{const n=(t.elapsedTime*.4+i*.7)%8;e.position.z=-n*12,e.material&&(e.material.opacity=.05+Math.sin(n)*.05)})}),s.jsx("group",{ref:r,children:Array.from({length:6}).map((t,e)=>s.jsxs("mesh",{position:[(e-3)*1.2,(e%2?1:-1)*.6,0],rotation:[0,0,Math.PI/2],children:[s.jsx("cylinderGeometry",{args:[.02,.02,60,8]}),s.jsx("meshBasicMaterial",{color:"#C9A85A",transparent:!0,opacity:.08})]},e))})}function Et(){const r=a.useRef(null),t=a.useMemo(()=>Array.from({length:4},()=>({offset:Math.random()*Math.PI*2,r:8+Math.random()*4,y:(Math.random()-.5)*3})),[]);return v(({clock:e})=>{r.current.children.forEach((i,n)=>{const o=t[n],c=e.elapsedTime*.6+o.offset;i.position.set(Math.cos(c)*o.r,o.y+Math.sin(c*.5)*.6,-(e.elapsedTime*4%(w*(U.length-1))))})}),s.jsx("group",{ref:r,children:t.map((e,i)=>s.jsx(rt,{width:.5,length:6,color:"#C9A85A",attenuation:n=>n*n,children:s.jsxs("mesh",{children:[s.jsx("sphereGeometry",{args:[.05,12,12]}),s.jsx("meshBasicMaterial",{color:"#C9A85A"})]})},i))})}function Ct(){return s.jsx("div",{className:"relative pointer-events-none",style:{height:`${Me*100}vh`},children:U.map((r,t)=>s.jsx("section",{className:"absolute left-0 right-0 h-screen flex items-center",style:{top:`${t*100}vh`},children:s.jsx("div",{className:`w-full max-w-[1400px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 ${t%2?"md:justify-items-end":""}`,children:s.jsxs("div",{className:`md:col-span-6 ${t%2?"md:col-start-7 text-right":"md:col-start-1"}`,children:[s.jsxs("div",{className:`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-[#C9A85A] ${t%2?"flex-row-reverse":""}`,children:[s.jsx("span",{className:"h-px w-8 bg-[#C9A85A]"}),r.chapter]}),s.jsx("h2",{className:"mt-6 font-display font-medium text-balance",style:{fontSize:"clamp(2.4rem, 6vw, 5.4rem)",lineHeight:.98,letterSpacing:"-0.03em",whiteSpace:"pre-line"},children:r.title}),s.jsx("p",{className:"mt-6 max-w-md text-[15px] leading-relaxed text-[#5A5A66] text-pretty",style:t%2?{marginLeft:"auto"}:void 0,children:r.body}),r.meta&&s.jsx("ul",{className:`mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-[#0A0A0F]/70 ${t%2?"justify-end":""}`,style:t%2?{marginLeft:"auto"}:void 0,children:r.meta.map(e=>s.jsxs("li",{className:"flex items-center gap-2",children:[s.jsx("span",{className:"h-1 w-1 rounded-full bg-[#C9A85A]"}),e]},e))}),t===U.length-1&&s.jsxs("div",{className:`mt-10 flex gap-3 ${t%2?"justify-end":""}`,children:[s.jsxs("a",{href:"mailto:hello@propilo.com",className:"pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0F] text-[#F4F3EE] text-sm tracking-wide hover:bg-[#C9A85A] hover:text-[#0A0A0F] transition-colors",children:["Begin a conversation",s.jsx("span",{"aria-hidden":!0,children:"→"})]}),s.jsx("a",{href:"#",className:"pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0A0A0F]/15 text-sm tracking-wide hover:border-[#C9A85A] hover:text-[#C9A85A] transition-colors",children:"Open careers"})]})]})})},t))})}function Pt(){const[r,t]=a.useState(!0);return a.useEffect(()=>{const e=()=>t(window.scrollY<50);return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)},[]),r?s.jsxs("div",{className:"fixed bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 pointer-events-none",children:[s.jsx("div",{className:"text-[10px] uppercase tracking-[0.36em] text-[#5A5A66]",children:"Scroll to travel"}),s.jsx("div",{className:"h-10 w-px bg-gradient-to-b from-[#C9A85A] to-transparent"})]}):null}function Lt(){const[r,t]=a.useState(0);return a.useEffect(()=>{const e=()=>{const i=document.documentElement.scrollHeight-window.innerHeight,n=i>0?window.scrollY/i:0;t(Math.min(U.length-1,Math.round(n*(U.length-1))))};return window.addEventListener("scroll",e,{passive:!0}),e(),()=>window.removeEventListener("scroll",e)},[]),s.jsx("div",{className:"hidden lg:flex fixed top-1/2 -translate-y-1/2 right-6 z-40 flex-col gap-2 pointer-events-none",children:U.map((e,i)=>s.jsxs("div",{className:"flex items-center gap-3 justify-end",children:[s.jsx("span",{className:`text-[10px] uppercase tracking-[0.28em] transition-opacity ${i===r?"opacity-100 text-[#0A0A0F]":"opacity-0"}`,children:e.chapter.split(" / ")[1]}),s.jsx("span",{className:`h-px transition-all duration-500 ${i===r?"w-8 bg-[#C9A85A]":"w-3 bg-[#0A0A0F]/30"}`})]},i))})}function Tt(){const[r,t]=a.useState(!1);return a.useEffect(()=>{const e=setTimeout(()=>t(!0),1600),i=setTimeout(()=>t(!1),7600);return()=>{clearTimeout(e),clearTimeout(i)}},[]),s.jsx("div",{className:`fixed top-24 left-6 z-40 max-w-xs pointer-events-none transition-all duration-700 ${r?"opacity-100 translate-y-0":"opacity-0 -translate-y-2"}`,children:s.jsxs("div",{className:"px-4 py-3 rounded-2xl bg-white/70 backdrop-blur border border-[#0A0A0F]/10 shadow-[0_8px_30px_rgba(10,10,15,0.06)]",children:[s.jsx("div",{className:"text-[10px] uppercase tracking-[0.28em] text-[#C9A85A]",children:"Welcome traveller"}),s.jsx("div",{className:"mt-1 text-[12px] text-[#0A0A0F]/80 leading-relaxed",children:"Scroll slowly. Move your mouse to drift the camera. 16 worlds await."})]})})}export{Gt as component};
