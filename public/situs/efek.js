// Lensa film: cahaya menyebar dari foil dan lilin, kedalaman bidang ala makro, butir halus, dan debu di sorot matahari.
import * as THREE from 'three';
export function lensa(R,ringan){
 const o={type:THREE.HalfFloatType,depthBuffer:false},A=new THREE.WebGLRenderTarget(2,2,{type:THREE.HalfFloatType,samples:4}),B=[0,1].map(()=>new THREE.WebGLRenderTarget(2,2,o)),C=[0,1].map(()=>new THREE.WebGLRenderTarget(2,2,o));
 const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),s=new THREE.Scene();q.frustumCulled=false;s.add(q);const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const kabur=new THREE.ShaderMaterial({uniforms:{a:{value:null},d:{value:new THREE.Vector2()},batas:{value:9}},vertexShader:vs,fragmentShader:'varying vec2 v;uniform sampler2D a;uniform vec2 d;uniform float batas;vec3 s(vec2 p){vec3 c=min(texture2D(a,p).rgb,vec3(batas));float T=max(c.r,max(c.g,c.b));return mix(c,T*vec3(1.,.8,.52),smoothstep(.7,2.4,T)*.95);}void main(){vec3 c=s(v)*.1964;c+=(s(v+d*1.4118)+s(v-d*1.4118))*.2969;c+=(s(v+d*3.2941)+s(v-d*3.2941))*.0945;c+=(s(v+d*5.1765)+s(v-d*5.1765))*.0104;gl_FragColor=vec4(c,1.);}',depthTest:false,depthWrite:false});
 const u={a:{value:A.texture},b:{value:B[0].texture},c:{value:C[0].texture},t:{value:0},fokus:{value:new THREE.Vector3(.5,.18,0)},cahaya:{value:.5},vig:{value:.2},asp:{value:1},terang:{value:1},latar:{value:0},muncul:{value:1},tx:{value:new THREE.Vector2()}};
 const akhir=new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,depthTest:false,depthWrite:false,fragmentShader:`varying vec2 v;uniform sampler2D a,b,c;uniform float t,cahaya,vig,asp,terang,latar,muncul;uniform vec3 fokus;uniform vec2 tx;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 vec3 grade(vec3 x){vec2 p=(v-.5)*vec2(min(asp,1.25),1.);float T=max(x.r,max(x.g,x.b));x=mix(x,T*vec3(1.,.80,.47),smoothstep(.8,3.5,T)*.9);x*=1.-vig*smoothstep(.28,1.0,length(p)*1.25);x*=terang;return x*(1.+(h(v*vec2(1531.,977.)+fract(t)*7.)-.5)*.045);}
 float lm(vec3 c){float y=dot(c,vec3(.3,.59,.11));return y/(1.+y);}
 vec4 tepi(vec2 p){vec4 M=texture2D(a,p),A=texture2D(a,p+vec2(-1.,-1.)*tx),B=texture2D(a,p+vec2(1.,-1.)*tx),C=texture2D(a,p+vec2(-1.,1.)*tx),D=texture2D(a,p+tx);float m=lm(M.rgb),l0=lm(A.rgb),l1=lm(B.rgb),l2=lm(C.rgb),l3=lm(D.rgb),lo=min(m,min(min(l0,l1),min(l2,l3))),hi=max(m,max(max(l0,l1),max(l2,l3)));if(hi-lo<.045)return M;
 vec2 d=vec2(-((l0+l1)-(l2+l3)),(l0+l2)-(l1+l3));d=clamp(d/(min(abs(d.x),abs(d.y))+max((l0+l1+l2+l3)*.03125,.0078)),-6.,6.)*tx;vec4 e=.5*(texture2D(a,p+d*-.1667)+texture2D(a,p+d*.1667)),f=e*.5+.25*(texture2D(a,p-d*.5)+texture2D(a,p+d*.5));float g=lm(f.rgb);return g<lo||g>hi?e:f;}
 void main(){
 #ifdef DEPAN
 vec4 d=tepi(v);if(d.a<.002)discard;gl_FragColor=vec4(grade(min(d.rgb/d.a,vec3(7.))),1.);
 #else
 vec3 s=min(tepi(v).rgb,vec3(7.)),m=texture2D(b,v).rgb,l=texture2D(c,v).rgb;float j=smoothstep(fokus.y,fokus.y+.42,abs(v.y-fokus.x))*fokus.z;j=max(j,latar);vec3 x=mix(s,m,smoothstep(0.,.55,j));x=mix(x,l,smoothstep(.5,1.,j)*.7);
 float Tm=max(m.r,max(m.g,m.b)),Tl=max(l.r,max(l.g,l.b));x+=m*max(1.-1./max(Tm,.001),0.)*cahaya*.35+l*max(1.-.72/max(Tl,.001),0.)*cahaya*.42;gl_FragColor=vec4(grade(x),1.);
 #endif
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #ifdef DEPAN
 gl_FragColor*=d.a*muncul;
 #endif
 }`});
 const depan=new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:akhir.fragmentShader,defines:{DEPAN:1},depthTest:false,depthWrite:false,transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor}),bening=new THREE.Color(0);
 const lukis=(m,t)=>{q.material=m;R.setRenderTarget(t);R.render(s,cam)};const blur=(dari,T,k)=>{const w=T[0].width,h=T[0].height;kabur.uniforms.a.value=dari;kabur.uniforms.d.value.set(k/w,0);lukis(kabur,T[1]);kabur.uniforms.a.value=T[1].texture;kabur.uniforms.d.value.set(0,k/h);lukis(kabur,T[0])};
 return{u,A,async siapkan(jeda){for(const[m,t]of[[kabur,B[0]],[akhir,null],[depan,null]]){q.material=m;R.setRenderTarget(t);try{await R.compileAsync(s,cam)}catch{}await jeda()}},ukuran(w,h){A.setSize(w,h);for(const x of B)x.setSize(Math.ceil(w/3),Math.ceil(h/3));for(const x of C)x.setSize(Math.ceil(w/8),Math.ceil(h/8));u.asp.value=w/h;u.tx.value.set(1/w,1/h)},
  gambar(S,c,adaDepan){R.shadowMap.autoUpdate=true;R.setRenderTarget(A);R.render(S,c);blur(A.texture,B,1);blur(B[0].texture,C,1.25);lukis(akhir,null);if(!adaDepan)return;
   // benda yang terangkat: digambar terpisah supaya tetap tajam, lalu lewat lensa yang sama
   const bg=S.background,al=R.getClearAlpha();S.background=null;R.setClearColor(bening,0);c.layers.set(1);R.shadowMap.autoUpdate=false;R.setRenderTarget(A);R.render(S,c);c.layers.set(0);S.background=bg;R.setClearColor(bening,al);R.autoClear=false;lukis(depan,null);R.autoClear=true;R.shadowMap.autoUpdate=true}}}
export function debu(S,n){const g=new THREE.BufferGeometry(),p=new Float32Array(n*3),r=new Float32Array(n*2);for(let i=0;i<n;i++){p.set([Math.random()*11-4,Math.random()*3.6+.3,Math.random()*8-4.5],i*3);r.set([Math.random()*6.28,.35+Math.random()*.9],i*2)}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('r',new THREE.BufferAttribute(r,2));
 const m=new THREE.ShaderMaterial({uniforms:{t:{value:0},k:{value:1},x:{value:0},px:{value:900}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'attribute vec2 r;uniform float t,x,px;varying float a;void main(){vec3 p=position;p.x+=sin(t*.11*r.y+r.x)*.7+x;p.y+=sin(t*.17*r.y+r.x*2.)*.4;p.z+=cos(t*.09*r.y+r.x*3.)*.6;vec4 e=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;gl_PointSize=clamp(px*.030*r.y/-e.z,2.5,10.);a=clamp(px*.030*r.y/-e.z/2.5,0.,1.)*(.35+.65*sin(t*.6*r.y+r.x*5.))*smoothstep(0.,.6,p.y);}',fragmentShader:'uniform float k;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.9,.72)*(1.-smoothstep(0.,.5,d))*max(a,0.)*k,1.);}'});
 const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=4;S.add(o);return m.uniforms}
