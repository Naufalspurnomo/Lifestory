// Satu meja, satu kamera. Beranda mengikuti scroll; halaman lain punya sudutnya sendiri di meja yang sama.
import {lensa,debu} from './efek.js';
export async function mulai(app){
const{THREE,S,cam,R,sun,isi,cl,io,mix,rad,calm,RX}=app,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],akar=document.documentElement;
const lilin=new THREE.PointLight('#ffb468',0,16,1.5),bantu=new THREE.PointLight('#ffd9a8',0,12,1.6);S.add(lilin,bantu);for(const l of[lilin,bantu,sun,isi])l.layers.enable(1);
const L=lensa(R),db=debu(S,app.PONSEL?90:190);let vw,vh,kunci=[],st=[],akhir=1e9,B={},dpr=Math.min(devicePixelRatio,app.PONSEL?1.5:1.75),hemat=0,k760=false;
const DASAR={m:0,cx:1.5,cy:.3,cz:0,h:7,w:7,az:10,el:60,x:0,sy:0,sun:5,isi:.5,env:1,api:0,naik:0,gen:0,pergi:0,foil:1,lx:1.2,sudut:.30,kaset:0,minggir:0,pena:0,tulis:0,kartu:0,tumbuh:0,latar:0,sela:0,kosong:0,foto1:0,tilt:.5,fy:.5,vig:.24};
const P=(at,...o)=>st.push(Object.assign({at},DASAR,...o));
const POSE=()=>{const k=(vw<=760||vw/vh<.95),p=!k&&vw/vh<1.5,kd=k&&vh<700;return{
 awal:k?{cx:1.55,h:kd?11.4:9.8,w:5.4,sy:kd?.27:.235,az:9,el:61,fy:.32}:{cx:1.75,cz:.05,h:7.3,w:p?10.4:7.6,x:p?.215:.19,sy:.02,az:11,el:58},
 tanya:k?{m:2.7,cx:1.35,h:kd?9.8:8.6,w:4.3,sy:kd?-.2:-.17,az:0,el:66,fy:.66}:{m:2.7,cx:.1,h:6.3,w:p?13.4:11.6,x:.17,az:-6,el:60},
 resep:k?{m:5.7,cx:1.35,cz:-.1,h:8.7,w:4.1,sy:-.17,az:-4,el:68,fy:.66}:{m:5.7,cx:.45,cz:-.1,h:6,w:p?13:11.4,x:.19,az:5,el:62},
 foto:k?{m:6.7,cx:-1.62,cz:-.2,h:8.2,w:3.9,sy:-.1,az:3,el:68}:{m:6.7,cx:-.9,cz:-.2,h:5.7,w:9.4,x:.1,az:0,el:65},
 pohon:k?{m:7.7,cx:.3,cy:.55,h:9,w:6.5,sy:-.15,az:-2,el:62,fy:.64,minggir:1}:{m:7.7,cx:-.05,cy:.55,h:6.9,w:p?13.4:11.8,x:-.16,az:8,el:50,minggir:1},
 nama:k?{cx:2.05,cy:.72,cz:-.6,h:6.4,w:3.9,az:-3,el:50,sy:-.12}:{cx:2.25,cy:.75,cz:-.25,h:3.7,w:p?6.6:6.1,az:-8,el:47,sy:-.075},
 rak:k?{cy:.35,h:8.2,w:3.9,az:0,el:64,sy:.015,lx:RX,sudut:.44}:{cy:.3,h:7.3,w:10.6,az:0,el:60,sy:.05,lx:RX,sudut:.44},
 galeri:k?{cy:1.0,h:kd?12.6:11.3,w:4.6,az:0,el:56,sy:kd?-.2:-.215,lx:RX,sudut:.44,fy:.62,tilt:.35,sela:1}:{cy:.85,h:5.9,w:9,az:-7,el:50,x:-.18,sy:.0,lx:RX,sudut:.44,tilt:.35,sela:1},
 tentang:k?{cx:3.4,cz:.4,h:kd?14:11,w:6.2,az:-8,el:64,sy:kd?.31:.2,m:0,fy:.3}:{cx:3.5,cz:-.2,h:8.4,w:p?13.6:11.8,x:p?.265:.245,az:-12,el:50,sy:.03,foto1:1},
 kontak:k?{cx:7.9,cz:-2.4,h:11,w:5.6,az:-12,el:58,sy:-.6,fy:.9,kosong:1}:{cx:7.6,cz:-2.2,h:6.6,w:10.6,x:-.14,az:-16,el:50,lx:6,kosong:1}}};
const kanvas=$('#gl'),TN=Math.tan(cam.fov*rad/2),jadiJarak=o=>{o.d=Math.max(o.h/(2*TN),o.w/(2*TN*vw/vh));delete o.h;delete o.w;return o};
const susunCerita=()=>{vw=akar.clientWidth;vh=kanvas.clientHeight||innerHeight;const k=k760=(vw<=760||vw/vh<.95);R.setPixelRatio(dpr);R.setSize(vw,vh,false);L.ukuran(Math.round(vw*dpr),Math.round(vh*dpr));cam.aspect=vw/vh;db.px.value=vh*dpr;st=[];
 if(app.tampilan!=='beranda'){const s=$('#v-'+app.tampilan+' .panggung');akhir=s?s.getBoundingClientRect().bottom+scrollY:0;return}
 const Q=POSE(),t=id=>{const r=$('#'+id).getBoundingClientRect();return[r.top+scrollY,r.bottom+scrollY,r.height-vh]},[a0,a1,ap]=t('tanyakan'),[b0,b1,bp]=t('hal47'),[c0,c1,cp]=t('foto'),[d0,d1,dp]=t('pohon'),[e0,e1,ep]=t('kali'),[f0,f1,fp]=t('sampul');akhir=f1;B={a0,ap,c0,cp,d0,dp,e0,ep,e1,f0,fp,f1};
 const A=Q.awal,T={...Q.tanya,kaset:1},D={...Q.resep,kaset:1},F={...Q.foto,kaset:1},E=Q.pohon,K=Q.nama,G={sun:.42,isi:.025,env:.08,minggir:1,latar:.85,tilt:0,vig:.4},Z={sun:0,isi:.045,env:.3,vig:.42,tilt:.35};
 P(0,A);P(vh*.08,A,{az:A.az-2});
 P(a0+vh*.02,T);P(a0+ap*.1,T,{pena:1});P(a0+ap*.72,T,{pena:1,tulis:1},k?{}:{az:1,cx:.35,w:10.8,x:.185});P(a0+ap*.84,T,{tulis:1},k?{}:{az:2,cx:.35,w:10.8,x:.185});P(a1-vh*1.05,T,{tulis:1},k?{}:{az:2.5,cx:.35,w:10.8,x:.185});
 P(b0-vh*.05,D,{tulis:1});P(b0+bp*.08,D);P(b0+bp*.34,D,{kartu:1,latar:.7,sun:3.4,vig:.34});P(b0+bp*.74,D,{kartu:1,latar:.7,sun:3.4,vig:.34},k?{}:{az:1});P(b0+bp*.95,D);P(b1-vh*.95,D);
 P(c0+vh*.0,F);P(c0+cp*.04,F);P(c0+cp*.2,F,G,{naik:1});P(c0+cp*.34,F,G,{naik:1});P(c0+cp*.47,F,G,{naik:1,gen:1});P(c0+cp*.62,F,G,{naik:1,gen:1});P(c0+cp*.75,F,G,{naik:1,gen:2});P(c0+cp*.95,F,G,{naik:1,gen:2});
 P(c1-vh*.42,F,{naik:1,gen:2,pergi:1,m:6.75,sun:3,isi:.3,env:.7,minggir:1,latar:.25});P(d0+vh*.02,E,{gen:2,pergi:1});P(d0+dp*.66,E,{tumbuh:1},k?{}:{az:0,el:47});P(d1-vh*1.02,E,{tumbuh:1},k?{}:{az:-5,el:46});
 P(d1-vh*.64,E,{tumbuh:0,sun:2,isi:.25,env:.6},k?{}:{az:-6});
 P(e0+vh*.12,K,Z,{api:1});P(e0+ep*.13,K,Z,{api:1});P(e0+ep*.25,K,Z,{api:.55,env:.2,az:K.az+3});P(e0+ep*.38,K,Z,{api:.28,env:.11,az:K.az+5});P(e0+ep*.46,K,Z,{api:.24,env:.1,az:K.az+6});P(e0+ep*.64,K,Z,{api:0,env:.07,foil:0,az:K.az+9});P(e0+ep*.70,K,Z,{api:0,env:.07,foil:0,az:K.az+10});
 P(e0+ep*.84,K,{sun:1.2,isi:.12,env:.42,api:1.15,foil:1,az:K.az+13,vig:.36});P(e0+ep*.96,K,{sun:2,isi:.2,env:.52,api:1,foil:1,az:K.az+14,vig:.34});
 const M=Q.rak,x0=RX-(k?5.1:2.5),x1=RX+(k?5.85:3.7);P(e1-vh*.55,M,{cx:mix(1.8,x0,.45),cz:.6,h:k?12:10.5,w:k?6.4:14,el:66,lx:mix(1.2,RX,.45),sudut:.4,latar:.12});P(f0+vh*.02,M,{cx:x0});P(f0+fp*.08,M,{cx:x0});P(f0+fp*.94,M,{cx:x1});P(f1,M,{cx:x1});rapikan()};
// kurva monoton (Fritsch-Carlson): kamera melewati tiap titik tanpa berhenti dan tanpa kelewatan
const rapikan=()=>{const n=st.length;for(const s of st)jadiJarak(s);for(let i=1;i<n;i++)if(st[i].at<=st[i-1].at)st[i].at=st[i-1].at+1;kunci=Object.keys(st[0]).filter(k=>k!=='at');for(const s of st)s.g={};for(const k of kunci){for(let i=0;i<n;i++){let g=0;if(i&&i<n-1){const h0=st[i].at-st[i-1].at,h1=st[i+1].at-st[i].at,a=(st[i][k]-st[i-1][k])/h0,b=(st[i+1][k]-st[i][k])/h1;if(a*b>0){const w0=2*h1+h0,w1=h1+2*h0;g=(w0+w1)/(w0/a+w1/b)}}st[i].g[k]=g}}};
const baca=y=>{let i=0;while(i<st.length-2&&y>st[i+1].at)i++;const a=st[i],b=st[i+1],h=b.at-a.at,r=cl((y-a.at)/h),o={};if(calm){const s=r>=.5?b:a;for(const k of kunci)o[k]=s[k];return o}const r2=r*r,r3=r2*r,A=2*r3-3*r2+1,Bb=(r3-2*r2+r)*h,Cc=3*r2-2*r3,D=(r3-r2)*h;for(const k of kunci)o[k]=A*a[k]+Bb*a.g[k]+Cc*b[k]+D*b.g[k];return o};
const tujuan=y=>{if(app.tampilan==='beranda')return baca(y);const Q=POSE(),v=app.tampilan;if(v==='galeri'){const u=app.rak[app.gi||0].userData;return jadiJarak({...DASAR,...Q.galeri,cx:u.x+(k760?0:.1)})}
 if(v==='pohon-keluarga')return jadiJarak({...DASAR,...Q.pohon,tumbuh:1,...(k760?vh<700?{sy:-.215,h:12}:{sy:-.2}:vw/vh<1.5?{w:15.4,x:-.19}:{})});if(v==='kontak')return jadiJarak({...DASAR,...Q.kontak,...(!k760&&vw/vh>1.8?{h:6.6*1.8/(vw/vh)}:{})});return jadiJarak({...DASAR,...Q.tentang})};
// pegas teredam kritis: berangkat dan berhenti halus, hasilnya sama di 60 maupun 120 Hz
const pegas=(o,q,w,dt)=>{if(calm){o[0]=q;o[1]=0;return q}const d=o[0]-q,s=(o[1]+w*d)*dt,e=Math.exp(-w*dt);o[1]=(o[1]-w*s)*e;o[0]=q+(d+s)*e;return o[0]},halus=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},RUMAH={pena:2.7,kartu:5.7,naik:6.7,tumbuh:7.7};
const cur={},pg={},v=new THREE.Vector3(),w3=new THREE.Vector3(),q0=new THREE.Quaternion(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),p0=new THREE.Vector3(),p1=new THREE.Vector3(),eu=new THREE.Euler(),ATAS=new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/2,0,0)),SY=new THREE.Vector3(0,1,0),SZ=new THREE.Vector3(0,0,1),ARAH=new THREE.Vector3(.62,.9,.42).normalize();
let mx=0,my=0,sx=0,sy=0,t0=null,tekan=[0,0],terbang=0,balik=0,yL=0,jauh=[1,1],ruang=[0,0],isiFoto=0,uLama=0,ayun=1,angkat=[0,0,0,0].map(()=>[0,0]),geser=[0,0,0,0].map((_,i)=>[Math.sign(i),0]);const px_=[0,0],py_=[0,0];
addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
const{P1,P2,P3,benda,lepas,kartu,pena,lilin3,pohon3,uFoil,uG,uTer,alas}=app,{kaset,cangkir,kaca}=benda.userData,kapt=$$('#sampul .kap'),gen=$$('#foto li'),matiEl=$$('#kali li'),tabir=$('#tabir'),tanda=$$('#foto .tanda');
const pudar=$$('.teks,.panggung .sisi,.buku,#awal .sisi,#sampul h2').map(e=>({e,bab:e.classList.contains('teks'),j:e.tagName==='H2',o:1})),atas=(e,bab)=>{const t=e.getBoundingClientRect().top;return bab&&k760?cl((t-vh*.24)/(vh*.18)):cl((t-14)/54)};
const tampil=(e,o)=>{if(e._o===o)return;e._o=o;e.style.opacity=o;e.style.visibility=o<.01?'hidden':'visible'};
const keDepan=(o,n,tinggi,px,py,tX=0,tY=0,tZ=0)=>{const jarak=6,hh=2*Math.tan(cam.fov*rad/2)*jarak;w3.set((px-cur.x)*hh*cam.aspect,(py+cur.sy)*hh,-jarak).applyMatrix4(cam.matrixWorld);q1.copy(cam.quaternion);eu.set((calm?0:-sy*.06)+tX,(calm?0:sx*.1)+tY,tZ);q1.multiply(q2.setFromEuler(eu));o.position.lerpVectors(p0,w3,n);o.position.y+=Math.sin(n*Math.PI)**2*.45;o.quaternion.slerpQuaternions(q0,q1,n);o.scale.setScalar(mix(1,hh*tinggi,n));};
function frame(now,dt){t0??=now-4000;const y=scrollY;if(y>akhir+vh*.1&&terbang<=0)return;const q=tujuan(y);
 if(cur.cx===undefined||calm){Object.assign(cur,q);for(const i in q)pg[i]=[q[i],0]}else{terbang=Math.max(0,terbang-dt/2.7*(app.tampilan==='beranda'&&y>vh*.12?2.4:1));balik=Math.max(0,balik-dt/3.6*(app.tampilan==='beranda'&&y>vh*.12?2.4:1));const w=mix(13.5,3.5,halus(0,.42,terbang)),wm=mix(13.5,2.7,halus(0,.3,balik));
  // benda pulang dulu ke halamannya sebelum halaman itu dibalik, dan baru keluar kalau halamannya sudah terbuka
  let tahan=null;for(const i in RUMAH){const r=RUMAH[i];if(cur[i]>.012&&(i!=='naik'||cur.pergi<.85)&&Math.abs(q.m-r)>.45&&Math.abs(cur.m-r)<.6)tahan=r;q[i]*=halus(.5,.16,Math.abs(cur.m-r))}if(tahan!==null)q.m=tahan;
  for(const i in q)cur[i]=pegas(pg[i]??=[q[i],0],q[i],(i in RUMAH)&&q[i]<cur[i]?Math.max(w,7.5):i==='m'?wm:w,dt);cur.m=Math.max(0,cur.m)}
 const c=cur,t=now/1000,buka=calm?1:cl((now-t0)/2600),masuk=1-Math.pow(1-buka,3);
 sx=calm?0:pegas(px_,mx,4.2,dt);sy=calm?0:pegas(py_,my,4.2,dt);
 app.susun(c.m,calm?1:1+2.8*halus(.4,6.5,Math.abs(pg.m[1])));const[GX,,tL,tR,O]=app.GXY,PP=c.m-.7,tk=pegas(tekan,0,9,dt);
 // cahaya
 if(c.sun>.05&&!calm)app.cahaya(t);
 sun.intensity=c.sun*mix(.02,1,masuk);sun.angle=c.sudut;sun.position.set(c.lx-13+(1-masuk)*-7,17-(1-masuk)*9,-9);sun.target.position.set(c.lx,0,0);isi.intensity=c.isi*mix(.12,1,masuk);S.environmentIntensity=c.env*mix(.12,1,masuk);
 const kedip=calm?1:1+.05*Math.sin(t*9.1)+.035*Math.sin(t*23.7+1.3)+.03*Math.sin(t*3.1),ap=c.api;lilin3.g.position.set(4.25,alas,-1.0);lilin.position.set(4.25+(calm?0:.03*Math.sin(t*5.2)),alas+2.0,-1.0);lilin.intensity=ap*9.5*kedip;bantu.position.set(1.0,2.6,-3.1);bantu.intensity=ap*5.5*kedip;
 lilin3.u.t.value=t;lilin3.u.k.value=ap*mix(.92,1,kedip-.0);lilin3.f.visible=ap>.02;lilin3.f.rotation.y=Math.atan2(cam.position.x-4.25,cam.position.z+1.0);lilin3.f.scale.setScalar(mix(.55,1,ap));lilin3.halo.material.opacity=ap*.26*kedip;lilin3.halo.visible=ap>.02;lilin3.w.emissiveIntensity=ap*.32;const asap=app.tampilan==='beranda'&&c.foil<.75&&c.sun<.4?cl((.2-ap)/.18)*cl((.75-c.foil)*3):0;lilin3.ua.k.value=asap;lilin3.as.visible=asap>.01;lilin3.as.rotation.y=lilin3.f.rotation.y;
 uFoil.value=Math.min(c.foil,calm?1:cl((now-t0-700)/1500)*1.02);
 db.t.value=t;db.k.value=cl(c.sun/5)*.5*masuk;db.x.value=c.cx-1.5;
 // benda
 const am=1-masuk;P1.position.set(mix(-.42,-4.75,O)-am*3,alas+.012,mix(-1.75,-2.35,O)-am*1.4);P1.rotation.z=(mix(15,22,O)+am*30)*rad;P2.position.set(mix(4.95,6.6,O)+am*3.4,alas+.012,mix(1.75,2.0,O)+am);P2.rotation.z=(mix(-8,-14,O)-am*35)*rad;P3.position.set(mix(6.55,7.0,O)+am*4,alas+.03,mix(-1.75,-1.6,O));P3.rotation.z=mix(-13,-18,O)*rad;
 cangkir.position.set(8.55,alas,-3.6);kaca.position.set(mix(2.9,4.1,O),alas+.05,mix(3.45,3.9,O));const ks=io(c.kaset);kaset.position.set(mix(-5.2,-1.9,ks),alas+.09,mix(5.8,3.25,ks));kaset.rotation.y=mix(1.3,.3,ks);
 if(c.minggir>.002){const g=c.minggir*c.minggir*(3-2*c.minggir);for(const b of[P2,P3,kaca,lilin3.g,cangkir])b.position.x+=g*7;P1.position.z-=g*6;kaset.position.z+=g*4}
 if(c.kosong>.002){const g=c.kosong*c.kosong*(3-2*c.kosong);P2.position.z+=g*9;kaca.position.z+=g*9;lilin3.g.position.z-=g*9;P3.position.x+=g*3.3;P3.position.z-=g*2.9}
 P1.position.z-=c.foto1*8;
 for(const f of app.rakFoto){f.visible=!k760&&f===app.rakFoto[2];f.position.z=f.userData.p.z+(f.userData.p.z<0?-6:6)*io(c.sela)}
 // kamera
 const bukit=Math.sin(Math.PI*cl((terbang-.2)/.8))**2*.26,d=c.d*(1+am*.16-tk+bukit),az=(c.az+sx*2.4-am*7)*rad,el=(c.el-sy*2+am*9)*rad;
 v.set(c.cx,c.cy,c.cz);cam.position.set(v.x+Math.sin(az)*Math.cos(el)*d,v.y+Math.sin(el)*d,v.z+Math.cos(az)*Math.cos(el)*d);cam.lookAt(v);cam.setViewOffset(vw,vh,-c.x*vw,-c.sy*vh,vw,vh);cam.near=Math.max(.3,Math.min(4,d-14));cam.far=d+70;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 // pena menulis pertanyaan
 const tl=c.tulis>.998?1.1:c.tulis;app.uPena.value=tl;pena.visible=c.pena>.004;
 if(pena.visible){const u=Math.min(.94,Math.max(0,c.tulis)),bi=app.barisPena.findIndex(b=>u<=b[4]+1e-4),b=app.barisPena[bi],b0=app.barisPena[bi-1],laju=Math.abs(u-uLama)*620;uLama=u;ayun+=(Math.exp(-laju*laju)-ayun)*(1-Math.exp(-dt*12));if(b){const pindah=b0&&u<b[3],f=pindah?halus(b0[4],b[3],u):cl((u-b[3])/(b[4]-b[3])),px=pindah?mix(b0[1],b[0],f):mix(b[0],b[1],f),py=(pindah?mix(b0[2],b[2],f):b[2])-14+(calm?0:Math.sin(u*620)*11*ayun),lompat=pindah?Math.sin(Math.PI*f)**2*.34:0,masukP=1-c.pena;app.profil(0,.045);const s=px/1000*36,i=Math.min(35,Math.floor(s)),fx=s-i,up=masukP*7.5+.012+lompat;pena.position.set(mix(app.X[i],app.X[i+1],fx),mix(app.Y[i],app.Y[i+1],fx)+up,-2.05+py/1000*3);pena.quaternion.setFromUnitVectors(SY,ARAH);pena.position.x+=masukP*4.2;pena.position.z-=masukP*1.4}}
 // kartu resep dan foto terangkat ke depan lensa
 const lapis=(o,n,bn,rg)=>{for(const[m]of o.userData.lapis){const a=m.material;a.color.setRGB(mix(bn,rg??1,n),mix(bn*.973,rg??1,n),mix(bn*.918,rg??1,n),'srgb');a.roughness=mix(.95,.7,n);a.envMapIntensity=mix(.55,.8,n)}};
 const adaK=c.kartu>.002;kartu.visible=adaK;app.uK47.value=adaK?halus(.012,.05,c.kartu):0;if(adaK){const n=cl(c.kartu),L=app.lengkung(kartu,false,1.506,-.22,3.4*rad,halus(0,.55,n));lapis(kartu,n,.863);eu.set(0,0,L.th);q0.setFromEuler(eu).multiply(ATAS).multiply(q2.setFromAxisAngle(SZ,3.4*rad));p0.set(L.x,L.y,L.z);keDepan(kartu,n,k760?.175:.262,k760?0:.2,k760?.15:0,(1-n)*-.2,-.12+(1-n)*.4,-.035)}
 const ada=c.naik>.002&&c.pergi<.985;lepas.visible=ada;if(ada)isiFoto=halus(.012,.05,c.naik);else if(c.pergi>.5)isiFoto=1;else if(PP<5.1||PP>6.95)isiFoto=0;app.uKFoto.value=isiFoto;
 if(ada){const n=cl(c.naik),L=app.lengkung(lepas,true,1.5015,-.379,1.2*rad,halus(0,.55,n),true);lapis(lepas,n,.863);eu.set(0,0,L.th);q0.setFromEuler(eu).multiply(ATAS).multiply(q2.setFromAxisAngle(SZ,1.2*rad));p0.set(L.x,L.y,L.z);keDepan(lepas,n,k760?.172:.29,k760?0:.168,(k760?.135:-.005)+c.pergi*1.2,0,(1-n)*.5,(1-n)*.25-c.pergi*.12);uG.m.value=c.gen;uTer.value=n*.78;lepas.userData.bingkai.emissiveIntensity=n*.62}
 // pohon keluarga
 const tb=c.tumbuh;pohon3.G.visible=tb>.003;if(pohon3.G.visible)for(const o of pohon3.ct){const s=cl(tb*1.75-o.i*.075),e=halus(0,.92,s),apung=calm?0:.03*Math.sin(t*1.1+o.i*1.7),zz=cl((s-.8)/.2),z=halus(0,1,zz)*(1+.16*Math.sin(Math.PI*zz)**2);o.uj.e.value=e*1.08;o.uj.a.value=apung;o.g.visible=z>.002;o.g.scale.setScalar(Math.max(.001,z));o.g.position.y=o.y+apung;o.g.quaternion.slerpQuaternions(ATAS,cam.quaternion,.86)}
 // buku di rak terangkat saat didekati
 const gl_=app.tampilan==='galeri',rg=pegas(ruang,+gl_,4,dt);app.rak.forEach((b,i)=>{const u=b.userData,gi=app.gi||0,tj=gl_?+(i===gi):app.tampilan==='beranda'?Math.exp(-(((c.cx-u.x)/(k760?1.5:1.75))**2))*.5*halus(12,13.5,c.cx):0,a=pegas(angkat[i],tj,5.2,dt),gs=pegas(geser[i],Math.sign(i-gi),4.2,dt);b.position.set(u.x-u.w/2+gs*9*halus(0,1,c.sela),u.y+a*1.0+(calm?0:.03*a*Math.sin(t*1.2+i)),.05-a*.1);b.rotation.set(a*.62,u.r*(1-a)+(sx*.16*a-a*.1)*rg,0,'YXZ')});
 // teks mengikuti adegan; yang naik ke arah menu memudar dulu
 for(const p of pudar){if(!p.e.offsetParent)continue;const o=+(p.j?Math.min(atas(p.e),cl((vh*.21-p.e.getBoundingClientRect().top)/(vh*.07))):atas(p.e,p.bab)).toFixed(2);if(o!==p.o){p.o=o;p.e.style.opacity=o;p.e.style.visibility=o<.01?'hidden':''}}
 if(app.tampilan==='beranda'){const f=cl((y-B.c0)/B.cp),A=[[.17,.36],[.44,.64],[.72,.985]];gen.forEach((e,i)=>tampil(e,+Math.min(cl((f-A[i][0])/.05),cl((A[i][1]+.04-f)/.04),i===2&&f>=1?atas(e,true):1).toFixed(3)));
  if(ada){const pt=[[.545,.452],[.772,.355],[.63,.512]],W=2.05,Hh=W*1.25;tanda.forEach((e,i)=>{const o=Math.min(cl((f-[.23,.51,.79][i])/.03),cl(([.345,.625,.94][i]-f)/.02));e.classList.toggle('on',o>.5);if(o<.01&&!e._d)return;e._d=o>.01;v.set((pt[i][0]-.5)*W,(.5-pt[i][1])*Hh,.01);lepas.updateMatrixWorld();v.applyMatrix4(lepas.matrixWorld).project(cam);const x=(v.x+1)/2*vw,yy=(1-v.y)/2*vh;v.set((pt[i][0]-.5)*W+.24,(.5-pt[i][1])*Hh,.01).applyMatrix4(lepas.matrixWorld).project(cam);e.style.transform=`translate(${x.toFixed(1)}px,${yy.toFixed(1)}px)`;e.style.setProperty('--r',((v.x+1)/2*vw-x).toFixed(1)+'px')})}else tanda.forEach(e=>e.classList.remove('on'));
  const g=cl((y-B.e0)/B.ep),M=[[.09,.215],[.26,.4],[.455,.68],[.79,.93]];matiEl.forEach((e,i)=>tampil(e,+Math.min(cl((g-M[i][0])/.035),cl((M[i][1]+.03-g)/.035)).toFixed(3)));tabir.style.opacity=Math.min(cl((g-.05)/.06),cl((.985-g)/.05));
  const s0=halus(-.35,-.12,(y-B.f0)/vh)*(1-halus(.0,.1,(y-B.f0-B.fp)/vh));kapt.forEach((e,i)=>{const b=app.rak[i],u=b.userData,o=s0*halus(.12,.4,angkat[i][0]);tampil(e,+o.toFixed(3));if(o<.01)return;v.set(u.x,alas,u.h/2+.42).project(cam);e.style.transform=`translate(${((v.x+1)/2*vw).toFixed(1)}px,${((1-v.y)/2*vh+(y<B.f0?y-B.f0:Math.max(0,y-B.f0-B.fp))).toFixed(1)}px)`});
  akar.classList.toggle('malam',c.naik>.5&&c.pergi<.5||y>B.e0-vh*.05&&y<B.e1-vh*.8&&c.cx<4)}else akar.classList.remove('malam');
 // lensa
 const U=L.u;U.t.value=t%10;U.fokus.value.set(c.fy,.17,Math.max(c.tilt*pegas(jauh,hemat>1?0:1,2,dt),0));U.vig.value=c.vig;U.cahaya.value=.55;U.terang.value=mix(.0,1,cl(buka*2.4));U.latar.value=c.latar;
 U.muncul.value=adaK?halus(.002,.012,c.kartu):ada?halus(.002,.012,c.naik):1;L.gambar(S,cam,adaK||ada)}
let rw=0,rh=0;addEventListener('resize',()=>{if(app.stop)return;const w=akar.clientWidth,h=kanvas.clientHeight;if(w===rw&&h===rh)return;rw=w;rh=h;susunCerita()});app.susunCerita=susunCerita;app.tinggi=()=>kanvas.clientHeight||innerHeight;
app.pindah=v=>{app.tampilan=v;susunCerita();terbang=balik=calm?0:1};
const lama=app.onNama;app.onNama=n=>{lama(n);tekan[1]=Math.min(.3,tekan[1]+.16)};
susunCerita();
// pemanasan: semua shader dan tekstur masuk GPU sebelum tirai dibuka
Object.assign(cur,tujuan(scrollY));for(const o of[pena,kartu,lepas,pohon3.G,lilin3.f,lilin3.as,lilin3.halo])o.visible=true;app.maju(.55);for(const x of app.semuaTekstur()){R.initTexture(x);await app.napas()}cam.position.set(1,9,9);cam.lookAt(1,0,0);cam.updateMatrixWorld();
// siapkan shader untuk sasaran gambar yang benar (lensa, bukan layar), supaya tidak dibuat dua kali
app.maju(.65);R.setRenderTarget(L.A);cam.layers.enable(1);try{await R.compileAsync(S,cam)}catch{}cam.layers.set(0);await L.siapkan(app.napas);R.setRenderTarget(null);await app.napas();
for(const o of[kartu,lepas]){for(const[m]of o.userData.lapis){const b=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:2}));b.castShadow=true;b.position.copy(o===m?new THREE.Vector3():m.position);o.add(b);m.castShadow=false;m.layers.set(1);if(o===lepas)break}}lepas.userData.lapis[1][0].layers.set(1);
await app.napas();L.gambar(S,cam,true);await app.napas();
// ukur kemampuan GPU di balik tirai, supaya ketajaman tidak turun di tengah cerita
{const gl=R.getContext(),b=new Uint8Array(4),ukur=async()=>{let m=1e9;for(let i=0;i<2;i++){await app.napas();const n=performance.now();L.gambar(S,cam);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);m=Math.min(m,performance.now()-n)}return m};await ukur();
 app.maju(.8);let sim=null;try{sim=JSON.parse(sessionStorage.getItem('ls-gpu'))}catch{}const kunciU=vw+'x'+vh;
 if(sim?.u===kunciU&&!window.__uji){if(sim.d!==dpr){dpr=sim.d;susunCerita()}if(sim.h){hemat=1;sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null}await app.napas();L.gambar(S,cam)}
 else{let ms=await ukur();if(!window.__uji){while(ms>11&&dpr>1){dpr=Math.max(1,dpr-(ms>22?.5:.25));susunCerita();ms=await ukur()}
 if(ms>20){hemat=1;sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null;await ukur();ms=await ukur()}
 // perangkat yang tetap tidak sanggup: lebih baik gambar diam yang lancar daripada 3D yang patah
 const simpan=v=>{try{sessionStorage.setItem('ls-gpu',v)}catch{}};if(ms>48&&!app.stop){simpan('lemah');app.gagal()}else simpan(JSON.stringify({u:kunciU,d:dpr,h:hemat}))}}}
const mundur=()=>{app.onNama=()=>{};for(const k of['onLang','pindah','susunCerita','tinggi','tiap'])app[k]=undefined;R.dispose();R.forceContextLoss()};if(app.stop){mundur();return}app.maju(.88);
let last=performance.now(),lambat=0,tA=1e15;const loop=now=>{if(app.stop)return;const dt=Math.min(.05,(now-last)/1000);last=now;app.lenis?.raf(now);const ys=scrollY;if(ys!==yL){yL=ys;app.spy()}frame(now,dt);app.tiap?.(now);
 if(scrollY<akhir&&now-tA>2500){lambat=lambat*.96+(dt>.0245?.04:0);if(lambat>(Math.abs(app.lenis?.velocity||0)<.2?.6:.9)){lambat=0;hemat++;if(dpr>1)dpr=Math.max(1,dpr-.35);susunCerita()}}requestAnimationFrame(loop)};
app.langkah=(t,dt)=>frame(t,dt);app.fast=n=>{let t=Math.max(performance.now(),t0||0)+4000;const r=L.gambar,r2=R.render;L.gambar=()=>{};R.render=()=>{};for(let i=0;i<n;i++)frame(t+=33,.033);L.gambar=r;R.render=r2;frame(t+33,.033)};app.cur=cur;
await app.sisa();if(app.stop){mundur();return}app.maju(1);app.ready=true;
// gambar pembuka memudar setelah beberapa frame pertama benar-benar tergambar
requestAnimationFrame(n=>{last=tA=n;loop(n);setTimeout(()=>{app.buka()},120)})}
