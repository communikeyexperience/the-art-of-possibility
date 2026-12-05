import{a as e,c as t,d as n,f as r,i,l as a,o,p as s,r as c,u as l}from"./index-C802W0hA.js";import{A as u,B as d,C as f,D as p,E as m,F as h,G as g,H as _,I as v,K as y,L as b,O as x,Q as S,R as C,S as w,W as T,X as E,Z as D,c as O,d as k,f as A,h as j,l as M,q as N,s as P,t as F,v as I,w as ee,x as te,y as L}from"./three.module-DctolJMz.js";var R=`
  float aop_hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float aop_noise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(aop_hash(i + vec3(0,0,0)), aop_hash(i + vec3(1,0,0)), f.x),
                   mix(aop_hash(i + vec3(0,1,0)), aop_hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(aop_hash(i + vec3(0,0,1)), aop_hash(i + vec3(1,0,1)), f.x),
                   mix(aop_hash(i + vec3(0,1,1)), aop_hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float aop_fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * aop_noise(p); p *= 2.03; a *= 0.5; } return s; }
`;function ne(e){let t=new u({color:e.color,roughness:e.roughness,metalness:0,clearcoat:e.clearcoat,clearcoatRoughness:.18,specularIntensity:1,ior:1.55,envMap:e.envMap,envMapIntensity:e.envIntensity,flatShading:e.faceted}),n={uRoughVar:{value:e.roughnessVariation},uMicro:{value:e.micro},uVeins:{value:e.veins},uTone:{value:e.tone??0}};return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         attribute vec2 aRand;
         varying vec2 vRand;
         varying vec3 vObjPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vRand = aRand;
         vObjPos = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uRoughVar; uniform float uMicro; uniform float uVeins; uniform float uTone;
         varying vec2 vRand;
         varying vec3 vObjPos;
         ${R}`).replace(`#include <color_fragment>`,`#include <color_fragment>
         float vn = aop_fbm(vObjPos * 3.1 + vRand.x * 0.7);
         float vein = 1.0 - abs(vn * 2.0 - 1.0);
         vein = smoothstep(0.985, 1.0, vein) * uVeins;
         float tone = mix(0.78, 1.22, vRand.y) * (1.0 + uTone * 0.9);
         diffuseColor.rgb *= tone * (1.0 + vein * 1.6);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
         float micro = aop_noise(vObjPos * 38.0) - 0.5;
         roughnessFactor = clamp(roughnessFactor * mix(1.0 - uRoughVar, 1.0 + uRoughVar, vRand.x) + micro * uMicro * 0.35, 0.05, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
         {
           vec3 q = vObjPos * 26.0;
           float e = 0.07;
           float n0 = aop_noise(q);
           vec3 g = vec3(aop_noise(q + vec3(e,0,0)) - n0, aop_noise(q + vec3(0,e,0)) - n0, aop_noise(q + vec3(0,0,e)) - n0) / e;
           vec3 gv = (viewMatrix * vec4(g, 0.0)).xyz;
           normal = normalize(normal - gv * uMicro * 0.025);
         }`)},t.customProgramCacheKey=()=>e.faceted?`mineral-faceted`:`mineral-smooth`,{material:t,uniforms:n}}function z(e,t,n,r){let i=Math.sin(e*127.1+t*311.7+n*74.7+r*19.19)*43758.5453;return i-Math.floor(i)}function B(e,t,n){let r=new w(1,e),i=r.attributes.position,a=new D;for(let e=0;e<i.count;e++){a.fromBufferAttribute(i,e);let r=Math.round(a.x*1e4)/1e4,o=Math.round(a.y*1e4)/1e4,s=Math.round(a.z*1e4)/1e4,c=1+(z(r,o,s,n)-.5)*2*t,l=new D(z(o,s,r,n+1)-.5,z(s,r,o,n+2)-.5,z(r,s,o,n+3)-.5);l.addScaledVector(a,-l.dot(a)).multiplyScalar(t*.9),a.add(l).normalize().multiplyScalar(c),i.setXYZ(e,a.x,a.y,a.z)}return r.computeVertexNormals(),V(r,n),r}function V(e,t){let n=e.attributes.position.count,r=new Float32Array(n*2);for(let e=0;e<n/3;e++){let n=z(e,e*.37,1.7,t),i=z(e*1.3,2.1,e*.71,t);for(let t=0;t<3;t++)r[(e*3+t)*2]=n,r[(e*3+t)*2+1]=i}e.setAttribute(`aRand`,new P(r,2))}function re(e){let t=new N(1,96,64),n=t.attributes.position.count,r=new Float32Array(n*2).fill(.5);for(let t=0;t<n;t++)r[t*2+1]=.45+z(e,1,2,3)*.1;return t.setAttribute(`aRand`,new P(r,2)),t}function ie(e,t,n){let r=1024,i=document.createElement(`canvas`);i.width=r,i.height=512;let a=i.getContext(`2d`),o=n.horizonRow/n.height,s=2*Math.atan(Math.tan(m.degToRad(n.fovV/2))*(n.width/n.height)),c=m.degToRad(n.fovV),l=s/(2*Math.PI)*r,u=c/Math.PI*512,d=256-u*o;a.filter=`blur(28px)`,a.drawImage(t,0,0,n.width,n.horizonRow,0,0,r,258),a.drawImage(t,0,n.horizonRow,n.width,n.height-n.horizonRow,0,254,r,258),a.filter=`blur(6px)`,a.drawImage(t,256-l/2,d,l,u),a.filter=`none`,a.globalAlpha=.85,a.drawImage(t,256-l/2,d,l,u),a.globalAlpha=1;let f=new M(i);f.mapping=303,f.colorSpace=_;let p=new F(e),h=p.fromEquirectangular(f).texture;return f.dispose(),p.dispose(),h}function ae(e){let t=new Float32Array(e.count*3),n=new Float32Array(e.count),r=e.seed??1,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let r=0;r<e.count;r++)t[r*3]=(i()-.5)*e.size.x,t[r*3+1]=(i()-.5)*e.size.y,t[r*3+2]=(i()-.5)*e.size.z,n[r]=i();let a=new O;a.setAttribute(`position`,new P(t,3)),a.setAttribute(`aRnd`,new P(n,1));let o={uTime:{value:0},uCenter:{value:e.center.clone()},uSize:{value:e.size.clone()},uDrift:{value:e.drift.clone()},uColor:{value:e.color.clone()},uOpacity:{value:e.opacity},uPointSize:{value:e.pointSize},uScale:{value:1},uLightPos:{value:e.lightPos?.clone()??new D},uLightRadius:{value:e.lightRadius??0},uLightGain:{value:0}},s=new g({uniforms:o,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute float aRnd;
      uniform float uTime, uPointSize, uScale, uLightRadius, uLightGain;
      uniform vec3 uCenter, uSize, uDrift, uLightPos;
      varying float vA;
      void main() {
        vec3 p = position + uDrift * uTime * (0.6 + 0.8 * aRnd);
        p.y += sin(uTime * (0.3 + aRnd) + aRnd * 30.0) * uSize.y * 0.01;
        p = mod(p + uSize * 0.5, uSize) - uSize * 0.5;
        vec4 w = vec4(uCenter + p, 1.0);
        vec4 mv = viewMatrix * w;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uPointSize * uScale * (0.5 + aRnd) / max(1.0, -mv.z);
        float edge = 1.0 - smoothstep(0.38, 0.5, max(max(abs(p.x / uSize.x), abs(p.y / uSize.y)), abs(p.z / uSize.z)));
        float lit = uLightRadius > 0.0 ? 1.0 + uLightGain * (1.0 - smoothstep(0.0, uLightRadius, distance(w.xyz, uLightPos))) : 1.0;
        vA = edge * (0.35 + 0.65 * aRnd) * lit * smoothstep(1.0, 6.0, -mv.z);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor * a * vA * uOpacity, a * vA * uOpacity);
      }
    `}),c=new C(a,s);return c.frustumCulled=!1,{points:c,uniforms:o,setViewportHeight(e){o.uScale.value=e},dispose(){a.dispose(),s.dispose()}}}function H(e){let t=e.width/e.height,n=new h(e.fovV,t,1,6e4),r=Math.tan(m.degToRad(e.fovV/2)),i=1-2*e.horizonRow/e.height,a=Math.atan(-i*r);return n.position.set(0,e.camHeight,0),n.rotation.set(a,0,0,`YXZ`),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),n}function U(e,t,n,r){let i=Math.tan(m.degToRad(e.fov/2)),a=i*e.aspect,o=2*n/t.width-1,s=1-2*r/t.height;return new D(o*a,s*i,-1).applyQuaternion(e.quaternion).normalize()}function W(e,t,n,r,i){let a=Math.tan(m.degToRad(e.fov/2)),o=a*e.aspect,s=2*n/t.width-1,c=1-2*r/t.height;return e.localToWorld(new D(s*o*i,c*a*i,-i))}function G(e,t,n,r){let i=Math.tan(m.degToRad(e.fov/2));return n/(t.height/2)*i*r}function K(e){return new p().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)}function q(e,t){return e.colorSpace=_,e.generateMipmaps=!0,e.minFilter=ee,e.magFilter=f,e.wrapS=k,e.wrapT=k,e.anisotropy=t.capabilities.getMaxAnisotropy(),e.needsUpdate=!0,e}var J=`
  uniform sampler2D uMap;
  uniform mat4 uRefVP;
  uniform vec2 uImg;
  uniform float uDebug;
  uniform vec3 uFogColor;
  uniform float uFog;         // uniform veil toward uFogColor (transitions)
  uniform vec3 uHazeColor;
  uniform float uHaze;        // atmospheric perspective density (per world unit)
  uniform vec3 uCamPos;
  uniform float uGain;        // brightness multiplier (world exposure)
  vec2 toUV(vec3 p) { vec4 c = uRefVP * vec4(p, 1.0); return (c.xy / c.w) * 0.5 + 0.5; }
  vec2 pxToUV(vec2 px) { return vec2(px.x / uImg.x, 1.0 - px.y / uImg.y); }
  vec3 atmosphere(vec3 col, vec3 worldPos) {
    if (uHaze > 0.0) {
      float d = distance(worldPos, uCamPos);
      col = mix(col, uHazeColor, 1.0 - exp(-d * uHaze));
    }
    return mix(col * uGain, uFogColor, uFog);
  }
`,Y=`
  uniform vec3 uOffset;
  varying vec3 vRest;
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vRest = w.xyz - uOffset; // texture stays attached when the proxy moves
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,oe=`
  ${J}
  #define MAX_HOLES 24
  uniform vec4 uHoles[MAX_HOLES];
  uniform int uHoleCount;
  uniform float uHoleBlur;
  uniform sampler2D uMask;
  uniform float uUseMask;
  uniform float uMaskInvert;
  uniform float uFill;        // 1 = the mask marks a region to replace with a dark blurred clean plate
  varying vec3 vRest;
  varying vec3 vWorld;
  void main() {
    vec2 uv = toUV(vRest);
    vec2 c = clamp(uv, vec2(0.0), vec2(1.0));
    float outside = length(uv - c);
    vec3 col = outside > 0.0
      ? textureLod(uMap, c, min(2.0 + outside * 80.0, 7.0)).rgb // blurred extension beyond the frame
      : texture2D(uMap, uv).rgb;
    vec2 px = vec2(c.x * uImg.x, (1.0 - c.y) * uImg.y);
    for (int i = 0; i < MAX_HOLES; i++) {
      if (i >= uHoleCount) break;
      vec4 h = uHoles[i];
      float dy = px.y - h.y;
      if (abs(dy) >= h.z) continue;
      float dx = sqrt(h.z * h.z - dy * dy);
      float x0 = h.x - dx - h.w, x1 = h.x + dx + h.w;
      if (px.x <= x0 || px.x >= x1) continue;
      vec3 a = textureLod(uMap, pxToUV(vec2(max(x0, 0.0), px.y)), uHoleBlur).rgb;
      vec3 b = textureLod(uMap, pxToUV(vec2(min(x1, uImg.x), px.y)), uHoleBlur).rgb;
      if (x0 < 0.0) a = b;
      if (x1 > uImg.x) b = a;
      vec3 f = mix(a, b, smoothstep(0.0, 1.0, (px.x - x0) / (x1 - x0)));
      float e = smoothstep(0.0, h.w, min(px.x - x0, x1 - px.x));
      col = mix(col, f, e);
      if (uDebug > 0.5) col = mix(col, vec3(1.0, 0.0, 1.0), 0.45 * e);
    }
    float alpha = 1.0;
    if (uFill > 0.5) {
      float m = texture2D(uMask, c).r;
      vec3 plate = textureLod(uMap, c, 5.5).rgb * 0.45;
      col = mix(col, plate, m);
      if (uDebug > 0.5) col = mix(col, vec3(1.0, 0.0, 1.0), 0.4 * m);
    } else if (uUseMask > 0.5) {
      float m = texture2D(uMask, c).r;
      alpha = mix(m, 1.0 - m, uMaskInvert);
      if (outside > 0.0) alpha = uMaskInvert > 0.5 ? 1.0 : 0.0;
      if (alpha < 0.004) discard;
    }
    col = atmosphere(col, vWorld);
    if (uDebug > 0.5) col = mix(col, vec3(0.2, 0.9, 0.4), 0.15);
    gl_FragColor = vec4(col, alpha);
  }
`,se=`
  ${J}
  uniform vec3 uCircle; // cx, cy, r (px)
  uniform float uAlpha;
  varying vec3 vRest;
  varying vec3 vWorld;
  void main() {
    vec2 uv = toUV(vRest);
    vec2 px = vec2(uv.x * uImg.x, (1.0 - uv.y) * uImg.y);
    float d = length(px - uCircle.xy);
    float a = clamp((uCircle.z * 1.015 - d) / 1.5 + 0.5, 0.0, 1.0) * uAlpha;
    if (a <= 0.002) discard;
    vec3 col = atmosphere(texture2D(uMap, uv).rgb, vWorld);
    if (uDebug > 0.5 && d > uCircle.z * 0.96) col = vec3(1.0, 0.15, 0.1);
    gl_FragColor = vec4(col, a);
  }
`;function X(e,t,n){return{uMap:{value:e},uRefVP:{value:t},uImg:{value:new E(n.width,n.height)},uDebug:{value:0},uOffset:{value:new D},uFogColor:{value:new A(1,1,1)},uFog:{value:0},uHazeColor:{value:new A(1,1,1)},uHaze:{value:0},uCamPos:{value:new D},uGain:{value:1}}}function ce(e,t,n,r={}){let i=(r.holes??[]).slice(0,24).map(e=>new S(e.cx,e.cy,e.r*(r.holeMargin??1.1),8)),a=i.length;for(;i.length<24;)i.push(new S);return new g({vertexShader:Y,fragmentShader:oe,transparent:r.transparent??!!r.mask,depthWrite:!r.mask,uniforms:{...X(e,t,n),uHoles:{value:i},uHoleCount:{value:a},uHoleBlur:{value:2},uMask:{value:r.mask??r.fillMask??null},uUseMask:{value:+!!r.mask},uFill:{value:+!!r.fillMask},uMaskInvert:{value:+!!r.maskInvert}}})}function le(e,t,n,r){return new g({vertexShader:Y,fragmentShader:se,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...X(e,t,n),uCircle:{value:r},uAlpha:{value:1}}})}function ue(e,t){for(let n of e){let e=n.uniforms;e.uCamPos.value.copy(t.camPos),e.uFog.value=t.fog,e.uFogColor.value.copy(t.fogColor),e.uHaze.value=t.haze,e.uHazeColor.value.copy(t.hazeColor),e.uGain.value=t.gain,e.uDebug.value=+!!t.debug}}function de(e,t,n){let r=n.cols??200,i=n.rows??170,a=n.margin??{left:.35,right:.35,top:.6,bottom:.25},o=-a.left*t.width,s=t.width*(1+a.right),c=-a.top*t.height,l=t.height*(1+a.bottom),u=n.maxGround??n.mountainDistance,d=e.position.clone(),f=t.horizonRow,p=e=>{if(e<.5){let t=e/.5;return c+(f-c)*(1-(1-t)**1.8)}let t=(e-.5)/.5;return f+(l-f)*t**1.8},h=new Float32Array((r+1)*(i+1)*3),g=new Float32Array((r+1)*(i+1)),_=0;for(let a=0;a<=i;a++){let c=p(a/i);for(let i=0;i<=r;i++){let a=U(e,t,o+(s-o)*i/r,c),l=m.smoothstep(c,n.mountainTop-50,n.mountainTop+10),f=m.lerp(n.skyDistance,n.mountainDistance,l)/Math.max(.05,-a.z),p=0;if(a.y<-1e-5){let e=d.y/-a.y;if(n.relief)for(let t=0;t<3;t++){let t=d.x+a.x*e,r=d.z+a.z*e;e=(d.y-n.relief(t,r))/-a.y}e>0&&e<Math.min(f,u/Math.max(.05,-a.z))&&(f=e,p=1)}h[_*3]=d.x+a.x*f,h[_*3+1]=d.y+a.y*f,h[_*3+2]=d.z+a.z*f,g[_]=p,_++}}let v=[];for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+1,a=n+r+1,o=a+1;v.push(n,a,i,i,a,o)}let y=new O;return y.setAttribute(`position`,new P(h,3)),y.setAttribute(`ground`,new P(g,1)),y.setIndex(v),y.computeBoundingSphere(),y}function fe(e,t,n,r,i,a=1,o=t.fovV){let s=t.width/t.height,c=n/Math.max(1,r),l=Math.tan(m.degToRad(o/2))*a;if(c>=s)e.fov=m.radToDeg(2*Math.atan(l*s/c)),e.aspect=c,e.clearViewOffset();else{e.fov=m.radToDeg(2*Math.atan(l));let t=r*s;e.aspect=s;let a=m.clamp(i*t-n/2,0,t-n);e.setViewOffset(t,r,a,0,n,r)}e.updateProjectionMatrix()}var pe=`
  attribute float aDepth;
  varying float vDepth;
  varying vec3 vPos;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vDepth = aDepth;
    vPos = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,me=`
  uniform float uGlow;    // 0..1 crack intensity
  uniform float uHeat;    // emission multiplier (HDR)
  uniform float uTime;
  varying float vDepth;
  varying vec3 vPos;
  varying vec3 vN;
  varying vec3 vView;
  ${R}
  void main() {
    float n = aop_fbm(vPos * 7.0 + vec3(0.0, uTime * 0.05, 0.0));
    float crystals = smoothstep(0.55, 0.9, aop_noise(vPos * 40.0));
    float depth = pow(clamp(vDepth, 0.0, 1.0), 0.8);
    vec3 stone = vec3(0.035, 0.028, 0.022) * (0.6 + 0.8 * n);
    vec3 gold = mix(vec3(1.0, 0.42, 0.08), vec3(1.0, 0.78, 0.45), depth);
    float e = uGlow * uHeat * 0.22 * (0.12 + 1.4 * depth * depth + 0.45 * crystals * depth) * (0.75 + 0.5 * n);
    float rim = pow(1.0 - abs(dot(vN, vView)), 2.0);
    vec3 col = stone + gold * e + gold * rim * uGlow * 0.15;
    gl_FragColor = vec4(col, 1.0);
  }
`,Z=`
  uniform float uGlow;
  uniform float uHeat;
  varying vec2 vUv;
  varying vec3 vP;
  float h1(float x) { return fract(sin(x * 91.7) * 4375.85); }
  void main() {
    float core = exp(-pow((vUv.y - 0.5) * 6.5, 2.0));
    // the seam breathes along its length: brighter knots, thinner stretches
    float knots = 0.55 + 0.45 * sin(vP.x * 37.0 + vP.y * 23.0) * sin(vP.z * 29.0 - vP.y * 11.0);
    vec3 c = mix(vec3(1.0, 0.42, 0.08), vec3(1.0, 0.84, 0.56), core * knots);
    gl_FragColor = vec4(c * uGlow * uHeat * 0.32 * (0.2 + 1.3 * core) * knots, core * uGlow);
  }
`,he=`
  varying vec2 vUv;
  varying vec3 vP;
  void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;function ge(e){let t=B(e.detail,e.jitter,e.seed),n=t.attributes.position,r=t.attributes.aRand,i=e.normal.clone().normalize(),a=n.count/3,o=new Int8Array(a),s=[new D,new D,new D],c=new D,l=e=>`${Math.round(e.x*1e4)},${Math.round(e.y*1e4)},${Math.round(e.z*1e4)}`,u=(e,t)=>{let n=l(e),r=l(t);return n<r?`${n}|${r}`:`${r}|${n}`},d=t=>(z(Math.round(t.x*3),Math.round(t.y*3),Math.round(t.z*3),e.seed)-.5)*.6+Math.sin(t.x*4.1+e.seed)*.25+Math.sin(t.y*5.3-e.seed)*.25+Math.sin(t.z*3.7)*.2;for(let t=0;t<a;t++){c.set(0,0,0);for(let e=0;e<3;e++)c.add(s[e].fromBufferAttribute(n,t*3+e));c.divideScalar(3),o[t]=c.dot(i)+e.jag*d(c)>=0?0:1}let f=new Map;for(let e=0;e<a;e++)for(let t=0;t<3;t++){let r=u(new D().fromBufferAttribute(n,e*3+t),new D().fromBufferAttribute(n,e*3+(t+1)%3)),i=f.get(r);i?i.push(e):f.set(r,[e])}let p=[[],[]],m=[[],[]],h=[[],[]];for(let e=0;e<a;e++){let t=o[e];for(let i=0;i<3;i++)s[i].fromBufferAttribute(n,e*3+i),p[t].push(s[i].x,s[i].y,s[i].z),m[t].push(r.getX(e*3+i),r.getY(e*3+i));for(let n=0;n<3;n++){let r=s[n],i=s[(n+1)%3],a=f.get(u(r,i)).find(t=>t!==e);a!==void 0&&o[a]!==t&&h[t].push({a:r.clone(),b:i.clone()})}}let _={uGlow:{value:0},uHeat:{value:6},uTime:{value:0}},v=new g({vertexShader:pe,fragmentShader:me,uniforms:_,side:2}),y=new g({vertexShader:he,fragmentShader:Z,uniforms:_,transparent:!0,depthWrite:!1,blending:2,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),b=[t],S=new L,C=[new L,new L],w=[];for(let t=0;t<2;t++){let n=new O;n.setAttribute(`position`,new I(p[t],3)),n.setAttribute(`aRand`,new I(m[t],2)),n.computeVertexNormals(),n.attributes.aRand||V(n,e.seed+t);let r=new x(n,e.shellMaterial);w.push(r),C[t].add(r),b.push(n);let a=[],o=[];for(let n of h[t]){let t=n.a.clone().add(n.b).multiplyScalar(.5),r=t.clone().multiplyScalar(.18+.08*z(t.x,t.y,t.z,e.seed+7));r.addScaledVector(i,-r.dot(i)*.85);let s=n.a.clone().multiplyScalar(.55).addScaledVector(i,-n.a.dot(i)*.45),c=n.b.clone().multiplyScalar(.55).addScaledVector(i,-n.b.dot(i)*.45);a.push(n.a.x,n.a.y,n.a.z,n.b.x,n.b.y,n.b.z,c.x,c.y,c.z),o.push(0,0,.55),a.push(n.a.x,n.a.y,n.a.z,c.x,c.y,c.z,s.x,s.y,s.z),o.push(0,.55,.55),a.push(s.x,s.y,s.z,c.x,c.y,c.z,r.x,r.y,r.z),o.push(.55,.55,1)}let s=new O;s.setAttribute(`position`,new I(a,3)),s.setAttribute(`aDepth`,new I(o,1)),s.computeVertexNormals(),C[t].add(new x(s,v)),b.push(s);let c=[],l=[],u=e.seamWidth;for(let e of h[t]){let n=e.a.clone().add(e.b).multiplyScalar(.5).normalize(),r=e.b.clone().sub(e.a).normalize(),a=new D().crossVectors(n,r).normalize(),o=t===0?1:-1;a.dot(i)*o<0&&(a=a.negate());let s=1.002,d=e.a.clone().multiplyScalar(s).addScaledVector(a,-u*.15),f=e.b.clone().multiplyScalar(s).addScaledVector(a,-u*.15),p=e.a.clone().multiplyScalar(s).addScaledVector(a,u),m=e.b.clone().multiplyScalar(s).addScaledVector(a,u);c.push(d.x,d.y,d.z,f.x,f.y,f.z,m.x,m.y,m.z,d.x,d.y,d.z,m.x,m.y,m.z,p.x,p.y,p.z),l.push(0,.5,1,.5,1,1,0,.5,1,1,0,1)}let d=new O;d.setAttribute(`position`,new I(c,3)),d.setAttribute(`uv`,new I(l,2));let f=new x(d,y);f.renderOrder=5,C[t].add(f),b.push(d),S.add(C[t])}let T=e.hinge.clone().normalize();return{group:S,halves:C,shells:w,normal:i,hinge:T,cutUniforms:_,setOpen(e,t){C[0].position.copy(i).multiplyScalar(e),C[1].position.copy(i).multiplyScalar(-e),C[0].quaternion.setFromAxisAngle(T,t),C[1].quaternion.setFromAxisAngle(T,-t)},dispose(){for(let e of b)e.dispose();v.dispose(),y.dispose()}}}function _e(e){let t=new L,n=new L,r=re(e.seed),i=[r],a=[],o=e.ref.position;return e.spheres.forEach((s,c)=>{let l=s.depth*e.depthScale,u=W(e.ref,e.spec,s.cx,s.cy,l),d=u.distanceTo(o),f=G(e.ref,e.spec,s.r,l)/l,p=d*Math.sin(Math.atan(f)),m=s.kind===`faceted`,h=s.tint??0,{material:g,uniforms:_}=ne({color:m?new A(.045,.04,.036):new A(.05+h*.12,.045+h*.09,.04+h*.05),roughness:m?e.look.roughness*.8:e.look.roughness,roughnessVariation:m?e.look.roughnessVariation:e.look.roughnessVariation*.3,micro:e.look.micro,veins:m?.14:.08,clearcoat:m?.35:.65,envMap:e.env,envIntensity:e.look.envIntensity,faceted:m,tone:h});i.push(g);let y,b;if(m){let t=e.fractureFor?.(s),n=u.clone().sub(o).normalize(),r=new D().crossVectors(n,new D(.6,.8,0)).normalize();b=ge({detail:t?.detail??2,jitter:e.look.jitter,seed:e.seed+c*7,normal:t?.normal??r,hinge:t?.hinge??new D(.6,.8,0),jag:.16,seamWidth:.011,shellMaterial:g}),b.cutUniforms.uGlow.value=s.crack??0,b.setOpen(.002,0),y=b.group,i.push(b)}else y=new x(r,g);y.position.copy(u),y.scale.setScalar(p),y.rotation.set(c*.37,c*1.13,0),b&&y.rotation.set(0,0,0),t.add(y);let S;if(e.discs){let t=G(e.ref,e.spec,s.r,l),r=new v(t*2.3,t*2.3),a=le(e.discs.map,e.discs.refVP,e.spec,new D(s.cx,s.cy,s.r)),o=new x(r,a);o.position.copy(u),o.quaternion.copy(e.ref.quaternion),o.renderOrder=100-Math.round(l/100),o.frustumCulled=!1,n.add(o),i.push(r,a),S={mesh:o,mat:a}}a.push({spec:s,rest:u,radius:p,object:y,fractured:b,disc:S,material:g,uniforms:_})}),{placed:a,group:t,discGroup:n,dispose:()=>i.forEach(e=>e.dispose())}}function ve(e,t,n){for(let r of e){let e=(r.spec.bob??0)*r.radius*2.2*n,i=r.spec.cx*.013+r.spec.cy*.007,a=e*Math.sin(t*.35*Math.PI*2+i);r.object.position.set(r.rest.x,r.rest.y+a,r.rest.z),r.disc&&(r.disc.mesh.position.set(r.rest.x,r.rest.y+a,r.rest.z),r.disc.mat.uniforms.uOffset.value.set(0,a,0))}}function ye(e,t){for(let n of e){let e=n.spec.kind===`faceted`;n.material.roughness=e?t.roughness*.8:t.roughness,n.material.envMapIntensity=t.envIntensity,n.uniforms.uRoughVar.value=e?t.roughnessVariation:t.roughnessVariation*.3,n.uniforms.uMicro.value=t.micro}}var be=.6,xe=.62,Q=new A().setRGB(1,.86,.66,_),$=new A().setRGB(.965,.953,.925,_),Se=class{id=`desert`;scene=new T;camera=new h(40,1,.5,8e4);ref=H(t);timeline=c(s);terrainMats=[];discMats=[];placed;portal;sun;hemi;stoneLight;coreLight;core;coreMat;haze;terrain;sphereGroup;discGroup;disposers=[];env;start;forward;portalCenter;crack;approachEnd;beyond;view;state;tmpA=new D;tmpB=new D;constructor(i,s,c){q(s,i),this.disposers.push(()=>s.dispose());let u=K(this.ref);this.env=ie(i,c,t),this.disposers.push(()=>this.env.dispose());let f=[n,...r],p=ce(s,u,t,{holes:f,holeMargin:1.12});this.terrainMats.push(p);let m=de(this.ref,t,{cols:220,rows:180,skyDistance:14e3,mountainDistance:6200,mountainTop:528,maxGround:6200,relief:(e,t)=>5*Math.sin(e*.0042+1.3)*Math.sin(t*.0061)+3*Math.sin((e+t)*.011)});this.terrain=new x(m,p),this.terrain.frustumCulled=!1,this.scene.add(this.terrain),this.disposers.push(()=>(m.dispose(),p.dispose()));let h=U(this.ref,t,a.x,a.y);this.sun=new j(new A().setRGB(1,.78,.52,_),l.desert.sunIntensity),this.sun.position.copy(this.ref.position).addScaledVector(h,5e3),this.sun.target.position.copy(this.ref.position).addScaledVector(h,600),this.scene.add(this.sun,this.sun.target),this.hemi=new te(new A().setRGB(.62,.7,.8,_),new A().setRGB(.78,.6,.42,_),l.desert.skyIntensity),this.scene.add(this.hemi),this.portalCenter=W(this.ref,t,n.cx,n.cy,n.depth),this.view=this.portalCenter.clone().sub(this.ref.position).normalize();let v=W(this.ref,t,e.a.x,e.a.y,n.depth),S=W(this.ref,t,e.b.x,e.b.y,n.depth).sub(v).normalize(),C=new D().crossVectors(this.view,S).normalize(),w=_e({ref:this.ref,spec:t,spheres:f,env:this.env,look:this.look(),depthScale:1,discs:{map:s,refVP:u},seed:11,fractureFor:e=>e.id===`portal`?{normal:C,hinge:S,detail:2}:null});this.placed=w.placed,this.portal=this.placed.find(e=>e.spec.id===`portal`),this.sphereGroup=w.group,this.discGroup=w.discGroup,this.scene.add(this.sphereGroup,this.discGroup);for(let e of this.placed)e.disc&&this.discMats.push(e.disc.mat);this.disposers.push(w.dispose);let T=this.portal.radius;this.stoneLight=new b(new A().setRGB(1,.6,.25,_),0,T*2.6,1.2),this.stoneLight.position.copy(this.portalCenter).addScaledVector(this.view,-T*1.18),this.coreLight=new b(new A().setRGB(1,.74,.42,_),0,T*4,1),this.coreLight.position.copy(this.portalCenter),this.scene.add(this.stoneLight,this.coreLight),this.coreMat=new g({transparent:!0,depthWrite:!1,side:2,uniforms:{uColor:{value:Q.clone()},uIntensity:{value:0},uInside:{value:0},uOpacity:{value:0}},vertexShader:`
        varying vec3 vN; varying vec3 vV;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
          vV = normalize(cameraPosition - w.xyz);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform vec3 uColor; uniform float uIntensity; uniform float uInside; uniform float uOpacity;
        varying vec3 vN; varying vec3 vV;
        void main() {
          // a body of light: denser and hotter toward its centre, soft at the rim
          float f = abs(dot(normalize(vN), normalize(vV)));
          float heat = mix(0.55 + 0.9 * pow(f, 2.2), 1.0, uInside);
          vec3 deep = mix(uColor * vec3(1.0, 0.62, 0.3), uColor, heat);
          float a = mix(smoothstep(0.0, 0.35, f), 1.0, uInside) * uOpacity;
          gl_FragColor = vec4(deep * uIntensity * heat, a);
        }`}),this.core=new x(new N(1,48,32),this.coreMat),this.core.position.copy(this.portalCenter),this.core.frustumCulled=!1,this.core.renderOrder=50,this.scene.add(this.core),this.disposers.push(()=>(this.core.geometry.dispose(),this.coreMat.dispose()));let E=this.ref.position.clone().lerp(this.portalCenter,.45);this.haze=ae({count:900,center:E,size:new D(700,220,900),color:new A().setRGB(1,.86,.66,_),pointSize:2.2,opacity:0,drift:new D(6,.6,2),seed:7}),this.scene.add(this.haze.points),this.disposers.push(this.haze.dispose),this.start=this.ref.position.clone(),this.forward=new D(0,0,-1).applyQuaternion(this.ref.quaternion);let O=new d(this.ref.position.clone(),U(this.ref,t,o.x,o.y));this.crack=O.intersectSphere(new y(this.portalCenter,T),new D)??this.portalCenter.clone().addScaledVector(this.view,-T),this.approachEnd=this.portalCenter.clone().addScaledVector(this.view,-T*1.3),this.beyond=this.portalCenter.clone().addScaledVector(this.view,T*.55),this.camera.position.copy(this.start),this.state=this.timeline(0)}look(){let e=l.desert;return{roughness:e.roughness,roughnessVariation:e.roughnessVariation,micro:e.microDetail,jitter:e.facetJitter,envIntensity:e.envIntensity}}update(e,r){let a=l.desert,o=l.layers,s=this.state=this.timeline(e),c=r.reduced,u=this.portal.radius,d=c?0:s.travel,f=c?0:s.cross,p=this.tmpA.lerpVectors(this.start,this.approachEnd,d);p.y=m.lerp(this.start.y,this.approachEnd.y,d**2.2),p.x+=-40*Math.sin(Math.PI*d),p.addScaledVector(this.tmpB.subVectors(this.beyond,this.approachEnd),f),this.camera.position.copy(p);let h=this.tmpB.copy(p).addScaledVector(this.forward,1e3),g=c?0:s.lookSphere,_=c?0:s.lookCrack;h.lerp(this.portalCenter,g).lerp(this.crack,_),f>0&&h.lerp(this.tmpA.copy(this.portalCenter).addScaledVector(this.view,u*4),i(0,.4,f)),this.camera.up.set(0,1,0),this.camera.lookAt(h);let v=m.lerp(1,xe,g)*m.lerp(1,1.55,i(.1,.7,f));fe(this.camera,t,r.w,r.h,m.lerp(be,.5,g),v),this.camera.updateMatrixWorld();let y=r.ambient&&!c?1-Math.min(1,s.travel*4):0;ve(this.placed,r.time,y),ye(this.placed,this.look());let b=l.layers.discs?1-s.volume:0;for(let e of this.placed)e.disc&&(e.disc.mat.uniforms.uAlpha.value=b,e.disc.mesh.visible=b>.002),e.fractured&&e!==this.portal&&(e.fractured.cutUniforms.uHeat.value=a.fractureEmission*.6,e.fractured.cutUniforms.uTime.value=r.time);this.sphereGroup.visible=o.spheres&&s.volume>.001,this.discGroup.visible=o.discs;let x=this.portal.fractured,S=Math.max(n.crack??1,0)*(.35+.65*s.crackGlow);x.cutUniforms.uGlow.value=o.fracture?S:0,x.cutUniforms.uHeat.value=a.fractureEmission*(1+1.5*s.open+2.5*s.lightBloom),x.cutUniforms.uTime.value=r.time;let C=.002+s.open*a.openWidth;x.setOpen(C,s.open*.32),this.stoneLight.intensity=o.fracture?a.stoneLight*30*s.stoneLight*(1-s.whiteFill):0,this.coreLight.intensity=o.fracture?a.coreLight*12*(s.open*.35+s.lightBloom):0;let w=u*m.lerp(.25+.67*i(0,.3,s.open),3.2,i(0,1,s.lightBloom));this.core.scale.setScalar(w);let T=+(this.camera.position.distanceTo(this.portalCenter)<w);this.coreMat.uniforms.uInside.value=T,this.coreMat.uniforms.uColor.value.copy(Q).lerp($,s.warmToNeutral),this.coreMat.uniforms.uIntensity.value=o.fracture?.42+.38*s.open+2.4*s.lightBloom*s.lightBloom:0,this.coreMat.uniforms.uOpacity.value=i(0,.12,s.open),this.core.visible=o.fracture&&s.open>.001,this.sun.intensity=a.sunIntensity,this.hemi.intensity=a.skyIntensity,this.haze.uniforms.uTime.value=r.time,this.haze.uniforms.uOpacity.value=o.particles?a.atmosphere*.5*i(.08,.3,e)*(1-s.lightBloom):0,this.haze.uniforms.uScale.value=r.h*.5/Math.tan(m.degToRad(this.camera.fov/2)),this.terrain.visible=o.terrain;let E=i(0,1,s.lightBloom)*.85;ue([...this.terrainMats,...this.discMats],{camPos:this.camera.position,fog:E,fogColor:this.tmpColor.copy(Q).lerp($,s.warmToNeutral),haze:0,hazeColor:Q,gain:1,debug:o.proxies});let D=l.render;return{exposure:D.exposure*(1+.25*s.lightBloom*s.lightBloom),bloomStrength:D.bloomStrength+a.bloomPortal*(.12*s.crackGlow+.18*s.open+.6*s.lightBloom),bloomRadius:D.bloomRadius,bloomThreshold:m.lerp(Math.max(D.bloomThreshold,1),.6,s.lightBloom),vignette:D.vignette*(1-s.lightBloom),alive:r.ambient&&!c&&(s.travel<.25||s.open>0)}}tmpColor=new A;info(){let e=this.state,t=this.camera;return{world:`desert`,travel:e.travel.toFixed(3),cross:e.cross.toFixed(3),volume:e.volume.toFixed(3),glow:e.crackGlow.toFixed(3),open:e.open.toFixed(3),light:e.lightBloom.toFixed(3),white:e.whiteFill.toFixed(3),cam:`${t.position.x.toFixed(0)}, ${t.position.y.toFixed(0)}, ${t.position.z.toFixed(0)}`,fov:t.fov.toFixed(1)}}dispose(){for(let e of this.disposers)e()}};export{Se as DesertWorld};