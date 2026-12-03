import{R as z,r,e as S,u as y,M as p,C as x,a as g,_,V as I,b as k,c as L,S as O,j as o,d as V,E as G,F as T}from"./index-dDFepLgN.js";const B=()=>parseInt(z.replace(/\D+/g,"")),H=B();class D extends O{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${H>=154?"colorspace_fragment":"encodings_fragment"}>
        }
      `})}get time(){return this.uniforms.time.value}set time(t){this.uniforms.time.value=t}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(t){this.uniforms.pixelRatio.value=t}}const v=e=>e&&e.constructor===Float32Array,N=e=>[e.r,e.g,e.b],F=e=>e instanceof I||e instanceof k||e instanceof L,b=e=>Array.isArray(e)?e:F(e)?e.toArray():[e,e,e];function m(e,t,s){return r.useMemo(()=>{if(t!==void 0){if(v(t))return t;if(t instanceof x){const i=Array.from({length:e*3},()=>N(t)).flat();return Float32Array.from(i)}else if(F(t)||Array.isArray(t)){const i=Array.from({length:e*3},()=>b(t)).flat();return Float32Array.from(i)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},s)},[t])}const Y=r.forwardRef(({noise:e=1,count:t=100,speed:s=1,opacity:i=1,scale:n=1,size:l,color:a,children:c,...f},E)=>{r.useMemo(()=>S({SparklesImplMaterial:D}),[]);const u=r.useRef(null),M=y(d=>d.viewport.dpr),h=b(n),j=r.useMemo(()=>Float32Array.from(Array.from({length:t},()=>h.map(p.randFloatSpread)).flat()),[t,...h]),A=m(t,l,Math.random),w=m(t,i),P=m(t,s),R=m(t*3,e),C=m(a===void 0?t*3:t,v(a)?a:new x(a),()=>1);return g(d=>{u.current&&u.current.material&&(u.current.material.time=d.clock.elapsedTime)}),r.useImperativeHandle(E,()=>u.current,[]),r.createElement("points",_({key:`particle-${t}-${JSON.stringify(n)}`},f,{ref:u}),r.createElement("bufferGeometry",null,r.createElement("bufferAttribute",{attach:"attributes-position",args:[j,3]}),r.createElement("bufferAttribute",{attach:"attributes-size",args:[A,1]}),r.createElement("bufferAttribute",{attach:"attributes-opacity",args:[w,1]}),r.createElement("bufferAttribute",{attach:"attributes-speed",args:[P,1]}),r.createElement("bufferAttribute",{attach:"attributes-color",args:[C,3]}),r.createElement("bufferAttribute",{attach:"attributes-noise",args:[R,3]})),c||r.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:M,depthWrite:!1}))}),$=({mouse:e})=>{const{camera:t}=y(),s=r.useRef(0);return r.useEffect(()=>{const i=()=>{const n=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);s.current=window.scrollY/n};return window.addEventListener("scroll",i,{passive:!0}),i(),()=>window.removeEventListener("scroll",i)},[]),g((i,n)=>{const l=s.current,a=e.current.x*.65+Math.sin(l*Math.PI*2)*.9,c=-l*14+e.current.y*.45,f=9-Math.sin(l*Math.PI)*1.8;t.position.x=p.lerp(t.position.x,a,Math.min(1,n*3.5)),t.position.y=p.lerp(t.position.y,c,Math.min(1,n*3.5)),t.position.z=p.lerp(t.position.z,f,Math.min(1,n*3.5)),t.lookAt(e.current.x*.25,c-.3,0)}),null},U=()=>{const e=r.useRef(null),t=r.useMemo(()=>[{pos:[-5.2,1.8,-3.5],scale:.55,type:"torus"},{pos:[5.4,-2.5,-4],scale:.48,type:"octa"},{pos:[-4.8,-6.2,-3],scale:.62,type:"torus"},{pos:[4.9,-9.8,-3.8],scale:.52,type:"octa"},{pos:[-5,-13.5,-3.2],scale:.58,type:"torus"},{pos:[5.1,-17,-4.2],scale:.45,type:"octa"}],[]);return g(s=>{e.current&&(e.current.rotation.y=Math.sin(s.clock.elapsedTime*.12)*.05)}),o.jsx("group",{ref:e,children:t.map((s,i)=>o.jsx(T,{speed:1.2+i*.15,rotationIntensity:.6,floatIntensity:.9,position:s.pos,children:s.type==="torus"?o.jsxs("mesh",{scale:s.scale,children:[o.jsx("torusGeometry",{args:[1,.22,24,64]}),o.jsx("meshStandardMaterial",{color:"#DFB5BE",metalness:.85,roughness:.22})]}):o.jsxs("mesh",{scale:s.scale,children:[o.jsx("octahedronGeometry",{args:[1,0]}),o.jsx("meshPhysicalMaterial",{color:"#FCEBF0",transmission:.75,opacity:.85,transparent:!0,roughness:.12,ior:1.45,thickness:.6})]})},i))})},X=()=>{const e=r.useRef({x:0,y:0});return r.useEffect(()=>{const t=s=>{e.current.x=s.clientX/window.innerWidth*2-1,e.current.y=-(s.clientY/window.innerHeight)*2+1};return window.addEventListener("mousemove",t,{passive:!0}),()=>window.removeEventListener("mousemove",t)},[]),o.jsx("div",{className:"fixed inset-0 -z-10 pointer-events-none",children:o.jsxs(V,{dpr:[1,1.75],camera:{position:[0,0,9],fov:45},gl:{antialias:!0,alpha:!0},children:[o.jsx("color",{attach:"background",args:["#FFF9F6"]}),o.jsx("fog",{attach:"fog",args:["#FFF9F6",10,26]}),o.jsx("ambientLight",{intensity:1.1,color:"#FCEBF0"}),o.jsx("directionalLight",{position:[6,8,6],intensity:1.6,color:"#FFF9F6"}),o.jsx("pointLight",{position:[-6,-4,4],intensity:1.2,color:"#F4C8D5"}),o.jsx("pointLight",{position:[5,2,-2],intensity:.9,color:"#C9919E"}),o.jsx(G,{preset:"studio"}),o.jsx($,{mouse:e}),o.jsx(U,{}),o.jsx(Y,{count:80,scale:[16,26,10],position:[0,-7,-2],size:2.2,speed:.35,opacity:.55,color:"#C9919E"})]})})};export{X as GlobalUniverse};
