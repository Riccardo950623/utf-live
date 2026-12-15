// Caricamento: logo estruso in vetro nero che ruota su nero (three.js r159, incluso nella pagina).
(()=>{
const D="M218.02 151.58 L257.28 158.53 C261.17 159.22 264.08 157.84 262.94 155.85 L257.29 146.00 C256.62 144.83 254.67 143.77 252.37 143.34 L243.76 141.71 C241.47 141.28 239.51 140.22 238.84 139.05 L208.03 85.43 C205.62 81.06 199.10 69.94 195.47 63.59 C194.34 61.60 197.25 60.22 201.13 60.91 C213.91 63.19 238.98 67.64 252.76 70.04 C255.13 70.45 257.15 71.54 257.84 72.74 L298.74 144.91 C299.44 146.14 301.53 147.24 303.94 147.63 C307.78 148.27 310.59 146.89 309.45 144.93 L291.32 113.57 L287.93 107.70 L267.91 73.10 C267.22 71.90 268.00 70.83 269.87 70.41 C294.84 64.85 310.95 61.35 321.87 58.95 C324.98 58.27 329.49 59.67 330.61 61.66 L362.72 118.84 C376.41 142.55 344.24 159.66 342.79 159.07 C330.12 156.84 292.75 150.39 276.29 147.55 C272.42 146.88 269.55 148.26 270.69 150.24 L276.39 160.11 C277.08 161.32 279.12 162.39 281.47 162.80 C292.57 164.73 303.28 166.58 314.85 168.59 C316.42 168.86 317.95 168.80 319.07 168.43 C331.59 164.24 406.45 138.26 395.60 119.46 L386.39 102.75 C385.53 101.19 387.19 99.93 390.12 99.93 L453.27 99.93 L451.81 97.39 C450.90 95.81 447.76 94.53 444.81 94.53 L386.86 94.53 C383.92 94.53 380.80 93.26 379.87 91.69 L357.19 53.15 C356.48 51.94 357.24 50.84 359.15 50.44 C391.07 43.82 454.51 60.38 491.39 92.70 C508.54 107.74 521.59 132.02 518.46 145.19 C518.11 146.69 520.52 148.43 523.71 149.00 L524.50 149.14 C527.06 149.59 529.39 149.16 530.16 148.08 C535.99 139.95 556.05 105.98 509.69 76.30 C476.93 55.34 430.34 37.53 388.88 42.89 C370.05 45.32 316.99 58.56 305.27 60.85 C290.07 63.82 259.75 56.96 259.75 56.96 C259.75 56.96 197.88 43.84 178.13 55.52 C177.00 56.19 175.08 56.40 173.03 56.03 L160.93 53.82 C157.02 53.10 154.06 54.48 155.21 56.48 L181.67 102.69 L207.36 147.27 C208.20 148.73 206.85 149.96 204.22 150.11 L175.49 151.80 C138.33 154.42 80.86 133.83 60.70 98.94 C51.63 83.24 52.31 60.14 63.37 49.17 C64.62 47.93 63.12 46.05 60.12 45.06 L59.38 44.82 C56.97 44.03 54.27 44.05 52.83 44.87 C41.93 51.03 0.87 77.45 31.87 110.37 C53.76 133.63 92.00 156.27 138.56 158.00 C159.69 158.78 197.06 154.14 218.02 151.58 Z";
const app=document.getElementById('app')||document.body;
const box=document.createElement('div'); box.id='loader';
box.style.cssText='position:absolute;inset:0;background:#000;z-index:60;transition:opacity .6s ease;';
app.appendChild(box);
const T0=performance.now(), MIN=2600;
let done=false, raf=0;
function finish(){ if(done) return; done=true; const wait=Math.max(0,MIN-(performance.now()-T0));
  setTimeout(()=>{ box.style.opacity='0'; setTimeout(()=>{ cancelAnimationFrame(raf); try{ renderer&&renderer.dispose(); }catch(e){} box.remove(); },650); },wait); }
window.UTF_LOADER_DONE=finish;
addEventListener('load',()=>setTimeout(()=>{ if(!window.UTF_LOADER_HOLD) finish(); },200));
setTimeout(()=>{ if(!window.UTF_LOADER_HOLD) finish(); },9000);                       // mai bloccare l'app
if(!window.THREE){ return; }
let renderer;
try{ renderer=new THREE.WebGLRenderer({antialias:true,alpha:false}); }catch(e){ return; }
const cv=renderer.domElement; cv.style.cssText='width:100%;height:100%;display:block;'; box.appendChild(cv);
renderer.setPixelRatio(Math.min(2,devicePixelRatio||1)); renderer.setClearColor(0x000000,1);
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(30,1,1,5000); cam.position.set(0,0,900);
// ambiente per i riflessi del vetro: stanza nera con pannelli luminosi
const env=new THREE.Scene();
env.add(new THREE.Mesh(new THREE.BoxGeometry(100,100,100),new THREE.MeshBasicMaterial({color:0x020202,side:THREE.BackSide})));
const panel=(w,h,x,y,z,ry,rx,v)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(v,v,v),side:THREE.DoubleSide})); m.position.set(x,y,z); m.rotation.y=ry; m.rotation.x=rx; env.add(m); };
panel(70,10,0,45,0,0,Math.PI/2,14);       // striscia in alto
panel(12,80,-48,0,12,Math.PI/2,0,10);     // lama a sinistra
panel(12,80,48,0,-12,-Math.PI/2,0,6);     // lama a destra
panel(70,50,0,0,49,Math.PI,0,0.35);       // fondo appena grigio dietro la camera: il nero resta nero
panel(5,70,14,0,48,Math.PI,0.0,9);        // striscia stretta dietro la camera: la luce scorre sulla faccia mentre ruota
panel(3,70,-20,0,48,Math.PI,0.0,4);       // seconda striscia più debole
panel(50,6,0,-45,15,0,-Math.PI/2,2.5);    // riflesso dal basso
const pm=new THREE.PMREMGenerator(renderer); scene.environment=pm.fromScene(env,0.02).texture;
// logo: tracciato SVG del PDF → forme → estrusione
const sp=new THREE.ShapePath(); const tk=D.match(/[MLCZ]|-?[\d.]+/g); let i=0,cmd='';
const n=()=>parseFloat(tk[i++]);
while(i<tk.length){ const t=tk[i]; if(/[MLCZ]/.test(t)){ cmd=t; i++; if(cmd==='Z') continue; }
  if(cmd==='M'){ sp.moveTo(n(),-n()); cmd='L'; } else if(cmd==='L'){ sp.lineTo(n(),-n()); } else if(cmd==='C'){ const a=n(),b=-n(),c=n(),d=-n(),e=n(),f=-n(); sp.bezierCurveTo(a,b,c,d,e,f); } else i++; }
const shapes=sp.toShapes(false);
const geo=new THREE.ExtrudeGeometry(shapes,{depth:26,bevelEnabled:true,bevelThickness:4,bevelSize:2.2,bevelSegments:6,curveSegments:28});
geo.center();
const glass=new THREE.MeshPhysicalMaterial({color:0x050505,metalness:0,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,ior:1.5,reflectivity:0.6,envMapIntensity:1.0});
const logo=new THREE.Mesh(geo,glass); const pivot=new THREE.Group(); pivot.add(logo); scene.add(pivot);
const key=new THREE.DirectionalLight(0xffffff,0.6); key.position.set(300,400,500); scene.add(key);
function size(){ const r=box.getBoundingClientRect(); const w=Math.max(1,r.width),h=Math.max(1,r.height); renderer.setSize(w,h,false); cam.aspect=w/h;
  const fit=640/Math.min(1,cam.aspect*1.25); cam.position.z=fit/(2*Math.tan(cam.fov*Math.PI/360))*1.15; cam.updateProjectionMatrix(); }
size(); addEventListener('resize',size);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function loop(t){ const s=(window.UTF_LOADER_T!=null?window.UTF_LOADER_T:(t-T0)/1000); pivot.rotation.y=still?0.5:s*1.25; pivot.rotation.x=0.18+Math.sin(s*0.8)*0.1; renderer.render(scene,cam); raf=requestAnimationFrame(loop); }
raf=requestAnimationFrame(loop);
})();
