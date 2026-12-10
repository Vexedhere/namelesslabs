import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Activity, Atom, BookOpen, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Compass, Expand, FlaskConical, Globe2, GraduationCap, HeartPulse, Layers3, Lightbulb, Maximize2, Menu, Microscope, Moon, Pause, Play, RotateCcw, Search, Settings2, Sparkles, Sun, Volume2, X, ZoomIn, ZoomOut } from 'lucide-react';
import './styles.css';
import { boards, buildCurriculum } from './curriculum.js';

const subjects = [
  { id:'all', name:'Explore all', icon:Compass, color:'#8b7cff' },
  { id:'biology', name:'Biology', icon:HeartPulse, color:'#ff7895' },
  { id:'physics', name:'Physics', icon:Activity, color:'#66b9ff' },
  { id:'chemistry', name:'Chemistry', icon:Atom, color:'#c18bff' },
  { id:'mathematics', name:'Mathematics', icon:Layers3, color:'#ffbd69' },
  { id:'astronomy', name:'Space', icon:Globe2, color:'#8b9dff' },
  { id:'geography', name:'Geography', icon:Compass, color:'#63d6b0' },
  { id:'computer', name:'Computer science', icon:BookOpen, color:'#64d7e8' },
  { id:'environment', name:'Environment', icon:Sparkles, color:'#8bd77c' },
  { id:'engineering', name:'Engineering', icon:Settings2, color:'#f5a76c' },
  { id:'general', name:'Discoveries', icon:Lightbulb, color:'#f3d16f' }
];

const lessons = [
 {id:'anatomy',subject:'biology',title:'Human muscular anatomy',tag:'Real 3D anatomy',level:'Intermediate',time:'6 min',desc:'Inspect a detailed anatomical teaching figure with realistic surface textures.',kind:'anatomy',learn:['This is a static anatomical teaching model, not a diagnostic reference.','Rotate the figure to inspect its front, side and back.','Compare major muscle groups and their positions.'],steps:['Rotate the model slowly','Inspect the muscle groups','Compare front and back views']},
 {id:'heart',subject:'biology',title:'The human heart',tag:'Anatomy',level:'Intermediate',time:'5 min',desc:'Explore the four chambers and follow the path of blood through the heart.',kind:'heart',learn:['The heart has four chambers: two atria and two ventricles.','The right side sends oxygen-poor blood to the lungs.','The left side pumps oxygen-rich blood around the body.'],steps:['Find the four chambers','Follow the blue path to the lungs','Trace the red path back to the body']},
 {id:'cell',subject:'biology',title:'Inside an animal cell',tag:'Cell biology',level:'Beginner',time:'4 min',desc:'Dive inside a cell and discover the tiny structures that keep it alive.',kind:'cell',learn:['The nucleus stores genetic instructions.','Mitochondria release usable energy for the cell.','The cell membrane controls what enters and leaves.'],steps:['Locate the nucleus','Find the mitochondria','Inspect the cell membrane']},
 {id:'eye',subject:'biology',title:'How the human eye works',tag:'Human body',level:'Beginner',time:'4 min',desc:'See how light travels through the eye and reaches the retina.',kind:'eye',learn:['The cornea and lens focus incoming light.','The retina converts light into nerve signals.','The optic nerve carries signals to the brain.'],steps:['Inspect the cornea','Find the lens','Follow the optic nerve']},
 {id:'solar',subject:'astronomy',title:'Our solar system',tag:'Astronomy',level:'Beginner',time:'6 min',desc:'Watch planets orbit the Sun and compare their relative paths.',kind:'solar',learn:['Planets orbit the Sun because of gravity.','Inner planets are rocky; outer planets are mostly giant worlds.','One orbit around the Sun is a year.'],steps:['Start the orbits','Select a planet','Compare the orbital paths']},
 {id:'phases',subject:'astronomy',title:'Phases of the Moon',tag:'Space science',level:'Beginner',time:'3 min',desc:'Understand why the Moon appears to change shape during the month.',kind:'moon',learn:['The Moon does not make its own light.','We see different portions of its sunlit half.','A full cycle takes about 29.5 days.'],steps:['Rotate the Moon','Watch the illuminated side','Compare the phases']},
 {id:'molecule',subject:'chemistry',title:'Build a water molecule',tag:'Molecular models',level:'Beginner',time:'3 min',desc:'Explore how two hydrogen atoms bond with one oxygen atom.',kind:'molecule',learn:['Water is H₂O: two hydrogen atoms and one oxygen atom.','Atoms share electrons in covalent bonds.','The bent shape gives water many special properties.'],steps:['Identify oxygen','Find both hydrogen atoms','Inspect the bonds']},
 {id:'atom',subject:'chemistry',title:'Inside an atom',tag:'Atomic structure',level:'Intermediate',time:'4 min',desc:'Explore a simplified model of a nucleus and surrounding electrons.',kind:'atom',learn:['The nucleus contains protons and neutrons.','Electrons occupy regions around the nucleus.','Most of an atom is empty space.'],steps:['Find the nucleus','Inspect the electron paths','Compare particle charges']},
 {id:'geometry',subject:'mathematics',title:'3D geometric solids',tag:'Geometry',level:'Beginner',time:'4 min',desc:'Rotate and compare a cube, sphere, cone and pyramid.',kind:'geometry',learn:['A cube has 6 faces, 12 edges and 8 vertices.','A sphere has one continuous curved surface.','A cone has one circular base and one vertex.'],steps:['Rotate each solid','Count faces and edges','Compare curved and flat surfaces']},
 {id:'pendulum',subject:'physics',title:'The swinging pendulum',tag:'Motion',level:'Beginner',time:'4 min',desc:'Change the length and watch how the pendulum period changes.',kind:'pendulum',learn:['A longer pendulum swings more slowly.','Gravity pulls the bob toward its lowest point.','For small swings, mass does not change the period.'],steps:['Start the pendulum','Change its length','Compare swing speed']},
 {id:'circuit',subject:'physics',title:'Build an electric circuit',tag:'Electricity',level:'Intermediate',time:'5 min',desc:'See how a battery, wires and a bulb form a complete circuit.',kind:'circuit',learn:['Current flows in a closed conducting path.','A battery provides a potential difference.','An open switch breaks the circuit.'],steps:['Close the switch','Observe the glowing bulb','Open the switch']},
 {id:'waves',subject:'physics',title:'How waves travel',tag:'Waves',level:'Beginner',time:'3 min',desc:'Explore wavelength, amplitude and frequency with a live wave.',kind:'waves',learn:['Amplitude measures the maximum displacement.','Wavelength is the distance between matching points.','Frequency counts cycles per second.'],steps:['Play the wave','Change frequency','Compare wavelength']},
 {id:'volcano',subject:'geography',title:'Inside a volcano',tag:'Earth science',level:'Beginner',time:'4 min',desc:'Explore a cutaway volcano and see how magma reaches the surface.',kind:'volcano',learn:['Magma is molten rock below Earth’s surface.','Lava is magma that reaches the surface.','Volcanoes often form near tectonic plate boundaries.'],steps:['Inspect the magma chamber','Trace the vent','Explore the crater']},
 {id:'layers',subject:'geography',title:'Layers of the Earth',tag:'Planet Earth',level:'Beginner',time:'4 min',desc:'Peel back the crust to discover the mantle and core.',kind:'earth',learn:['Earth has a thin crust, a mantle and a core.','The outer core is liquid metal.','The inner core is solid due to immense pressure.'],steps:['Reveal each layer','Compare thickness','Inspect the core']},
 {id:'motor',subject:'engineering',title:'How an electric motor works',tag:'Machines',level:'Intermediate',time:'5 min',desc:'Watch magnetic forces turn a simple motor rotor.',kind:'motor',learn:['Electric current creates a magnetic field.','The interaction of magnetic fields produces torque.','A commutator reverses current to keep rotation going.'],steps:['Start the rotor','Inspect the magnetic poles','Pause and explore']},
 {id:'binary',subject:'computer',title:'How binary numbers work',tag:'Computing',level:'Beginner',time:'3 min',desc:'Flip bits and see how computers represent numbers using 0 and 1.',kind:'binary',learn:['Computers represent data using bits.','Each binary position is a power of two.','Eight bits make one byte.'],steps:['Toggle the bits','Read the binary value','Try a new number']},
 {id:'ecosystem',subject:'environment',title:'A living ecosystem',tag:'Ecology',level:'Beginner',time:'4 min',desc:'Explore how plants, herbivores and predators depend on one another.',kind:'ecosystem',learn:['Energy enters most ecosystems through sunlight.','Producers make food using photosynthesis.','Food webs connect many feeding relationships.'],steps:['Find the producers','Follow the food chain','Explore the web']}
];

function makeMaterial(color, roughness=.48, metalness=.08) { return new THREE.MeshStandardMaterial({color, roughness, metalness}); }
function addMesh(group, geometry, material, x=0,y=0,z=0) { const m=new THREE.Mesh(geometry,material); m.position.set(x,y,z); group.add(m); return m; }
function line(group, points, color=0xffffff, opacity=.6) { const g=new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(...p))); const m=new THREE.Line(g,new THREE.LineBasicMaterial({color,transparent:true,opacity})); group.add(m); return m; }
function sphere(group, color, radius, x,y,z, detail=24) { return addMesh(group,new THREE.SphereGeometry(radius,detail,detail),makeMaterial(color,.38,.12),x,y,z); }
function torus(group,color,r,tube,x=0,y=0,z=0) { return addMesh(group,new THREE.TorusGeometry(r,tube,12,80),makeMaterial(color,.4,.25),x,y,z); }

function buildModel(kind, root, state) {
 const g=new THREE.Group(); root.add(g); if(['heart','eye','anatomy'].includes(kind)) return g; const mats={blue:makeMaterial('#4da9ff'),red:makeMaterial('#ff657d'),gold:makeMaterial('#ffc56e'),purple:makeMaterial('#a98bff'),green:makeMaterial('#5bd6ad'),white:makeMaterial('#e8edf8'),dark:makeMaterial('#26334a')};
 if(kind==='solar'||kind==='moon'){
  sphere(g,'#ffbf59',kind==='moon'?.01:.66,0,0,0,32);
  if(kind==='solar'){ const colors=['#8b9bab','#d89a69','#5c9de8','#c76d54','#d6ad82','#e5c88f','#78c7d1','#557bd1']; const sizes=[.12,.17,.19,.14,.34,.28,.23,.22]; const ds=[1.1,1.55,2.05,2.65,3.45,4.25,5.05,5.85]; state.orbiters=[]; ds.forEach((d,i)=>{torus(g,'#8290aa',d,.006,0,0,0).rotation.x=Math.PI/2; const p=new THREE.Group();g.add(p);sphere(p,colors[i],sizes[i],d,0,0);state.orbiters.push({p,d,speed:.18/(i+1)});}); }
  else { sphere(g,'#b8c4d8',.45,1.65,0,0); torus(g,'#8290aa',1.65,.008).rotation.x=Math.PI/2; }
 } else if(kind==='molecule'){
  sphere(g,'#e85c5c',.48,0,0,0,32); sphere(g,'#f2f5ff',.28,-.67,.58,0); sphere(g,'#f2f5ff',.28,.67,.58,0);
  line(g,[[-.28,.25,0],[-.56,.43,0]],'#d9e2f5',1);line(g,[[.28,.25,0],[.56,.43,0]],'#d9e2f5',1);
 } else if(kind==='atom'){
  sphere(g,'#ffbb55',.28,0,0,0); for(let i=0;i<3;i++){const r=new THREE.Group();g.add(r);const ring=torus(r,'#7daeff',1.25,.012);ring.rotation.x=Math.PI/2;ring.rotation.y=i*Math.PI/3; sphere(r,'#83d9ff',.11,1.25,0,0);state.orbiters=(state.orbiters||[]);state.orbiters.push({p:r,speed:.55+i*.15});}
 } else if(kind==='geometry'){
  addMesh(g,new THREE.BoxGeometry(1,1,1),mats.blue,-1.35,0,0); sphere(g,'#ffb96c',.58,0,0,0); addMesh(g,new THREE.ConeGeometry(.58,1.2,48),mats.purple,1.35,0,0); addMesh(g,new THREE.ConeGeometry(.62,1.05,4),mats.green,2.65,0,0).rotation.y=Math.PI/4;
 } else if(kind==='pendulum'){
  const pivot=new THREE.Group();g.add(pivot);line(pivot,[[0,1.6,0],[0,-.95,0]],'#dce6f8',.9);sphere(pivot,'#ffbd69',.3,0,-1.05,0);sphere(pivot,'#dce6f8',.09,0,1.6,0);state.pivot=pivot;
 } else if(kind==='waves'){
  const pts=[];for(let i=0;i<100;i++){const x=(i/99-.5)*5;pts.push([x,Math.sin(i/99*Math.PI*8)*.55,0]);}const wave=line(g,pts,'#70c5ff',1);state.wave=wave;
  for(let i=0;i<5;i++)line(g,[[-2.5+i*.02,-.8,0],[-2.5+i*.02,.8,0]],'#33445f',.35);
 } else if(kind==='circuit'){
  const pts=[[-1.6,.65,0],[1.6,.65,0],[1.6,-.65,0],[-1.6,-.65,0],[-1.6,.65,0]];line(g,pts,'#67dcb2',1);
  addMesh(g,new THREE.BoxGeometry(.65,.35,.35),mats.gold,-1.6,0,0);sphere(g,'#fff2a8',.22,1.6,0,0);
  line(g,[[-.3,.65,0],[.3,.65,0]],'#ffffff',1);const sw=addMesh(g,new THREE.BoxGeometry(.65,.08,.08),mats.white,0,.65,0);sw.rotation.z=-.45;state.switch=sw;
 } else if(kind==='heart'){
  sphere(g,'#d84d68',.55,-.28,.12,0);sphere(g,'#e65e72',.55,.28,.12,0);sphere(g,'#b82f55',.42,0,-.32,0);
  const vessel=addMesh(g,new THREE.CylinderGeometry(.13,.18,.9,20),mats.blue,-.25,.88,0);vessel.rotation.z=-.2;
  const vessel2=addMesh(g,new THREE.CylinderGeometry(.13,.18,.9,20),mats.red,.32,.88,0);vessel2.rotation.z=.2;
  torus(g,'#ff9baa',.55,.07,0,-.35,0).rotation.x=Math.PI/2;
 } else if(kind==='cell'){
  const outer=addMesh(g,new THREE.SphereGeometry(1.35,40,28),new THREE.MeshPhysicalMaterial({color:'#72c9b4',transparent:true,opacity:.2,roughness:.2,side:THREE.DoubleSide}));outer.scale.set(1.25,.8,.85);
  sphere(g,'#a98bff',.43,-.2,.05,0); for(let i=0;i<8;i++){const a=i*Math.PI/4;sphere(g,'#ffb96c',.16,Math.cos(a)*.82,Math.sin(a)*.48,Math.sin(a*2)*.35);}
 } else if(kind==='eye'){
  sphere(g,'#74c9ff',.8,0,0,0);sphere(g,'#182b48',.38,0,0,.54);sphere(g,'#111827',.18,0,0,.83);torus(g,'#ff8d8d',.83,.055);
 } else if(kind==='volcano'){
  const cone=addMesh(g,new THREE.ConeGeometry(1.35,2.2,48),makeMaterial('#a96d55'),0,-.05,0);cone.rotation.z=Math.PI;
  sphere(g,'#ff6d43',.42,0,-.65,0);line(g,[[0,.8,0],[0,-.55,0]],'#ffb05e',1);
 } else if(kind==='earth'){
  sphere(g,'#4d9be5',1.25,0,0,0);sphere(g,'#e6a45e',.94,0,0,0);sphere(g,'#f1cf82',.58,0,0,0);sphere(g,'#ffedbd',.27,0,0,0);
 } else if(kind==='motor'){
  torus(g,'#ff727f',.85,.12);torus(g,'#6aaeff',.85,.12).rotation.y=Math.PI/2;const rotor=addMesh(g,new THREE.BoxGeometry(.18,1.35,.18),mats.gold);state.rotor=rotor;
 } else if(kind==='binary'){
  for(let i=0;i<8;i++){const b=addMesh(g,new THREE.BoxGeometry(.38,.55,.18),i%2?mats.blue:mats.green,(i-3.5)*.48,0,0);state.bits=(state.bits||[]);state.bits.push(b);}
 } else if(kind==='ecosystem'){
  addMesh(g,new THREE.CylinderGeometry(.08,.12,1.1,12),makeMaterial('#8b674a'),-.75,-.15,0);for(let i=0;i<5;i++)sphere(g,'#5fc58a',.35,-.75+Math.cos(i*1.3)*.35,.5+Math.sin(i*1.3)*.25,0);
  sphere(g,'#ffc96f',.28,.55,.25,0);sphere(g,'#e77c76',.35,1.25,-.15,0);
 }
 return g;
}

function ModelStage({lesson,playing,resetKey,zoom,setZoom,parameter,fullscreen,setFullscreen}) {
 const mount=useRef(null), sceneState=useRef({});
 useEffect(()=>{
  const el=mount.current;if(!el)return;
  const scene=new THREE.Scene();scene.background=new THREE.Color('#f3f5f9');
  const camera=new THREE.PerspectiveCamera(38,el.clientWidth/el.clientHeight,.1,100);camera.position.set(0,0,7.3);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.setSize(el.clientWidth,el.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;el.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight('#ffffff','#cbd3df',2.4));const key=new THREE.DirectionalLight('#ffffff',3.8);key.position.set(4,5,6);scene.add(key);const rim=new THREE.PointLight('#9aa8c0',8,14);rim.position.set(-4,1,3);scene.add(rim);
  const grid=new THREE.GridHelper(12,24,'#d6dce6','#e8ebf1');grid.position.y=-1.65;scene.add(grid);
  const root=new THREE.Group();scene.add(root);const state={};buildModel(lesson.kind,root,state);sceneState.current={root,state,scene,camera,renderer,parameter};
  const realModels={
   heart:'https://cdn.mint.gg/owned-artifacts/01c793026d3ffbf232cfe568c4e4cf75a2b1bb016ddf5130b6376fb3b194b441',
   eye:'https://cdn.mint.gg/owned-artifacts/b73fb12ed8b3bcd9817ca430bfd30ef80fc65a09293ab2f33a143c9448b9a98e',
   anatomy:'https://cdn.mint.gg/owned-artifacts/d4d8fcc1b4b23ef009d49ce44d6f3e1d6e05b5e3e33be3421f686c38a6518cbf'
  };
  if(realModels[lesson.id]){
   const loader=new GLTFLoader();
   loader.load(realModels[lesson.id],(gltf)=>{
    if(!el.isConnected)return;
    root.clear();
    const model=gltf.scene;const box=new THREE.Box3().setFromObject(model);const center=box.getCenter(new THREE.Vector3());const size=box.getSize(new THREE.Vector3());
    model.position.sub(center);const maxDim=Math.max(size.x,size.y,size.z)||1;model.scale.setScalar(3.1/maxDim);root.add(model);
   },undefined,(error)=>console.error('Could not load educational 3D model:',error));
  }
  let dragging=false,px=0,py=0;const down=e=>{dragging=true;px=e.clientX;py=e.clientY;};const up=()=>dragging=false;const move=e=>{if(!dragging)return;root.rotation.y+=(e.clientX-px)*.008;root.rotation.x+=(e.clientY-py)*.008;px=e.clientX;py=e.clientY;};el.addEventListener('pointerdown',down);window.addEventListener('pointerup',up);el.addEventListener('pointermove',move);
  const resize=()=>{if(!el.clientWidth||!el.clientHeight)return;camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);};const ro=new ResizeObserver(resize);ro.observe(el);
  let frame=0;const animate=()=>{frame=requestAnimationFrame(animate);if(playing){if(state.orbiters)state.orbiters.forEach(o=>o.p.rotation.y+=o.speed*.008*(sceneState.current.parameter||1));if(state.pivot){state.pivot.scale.y=sceneState.current.parameter||1;state.pivot.rotation.z=Math.sin(performance.now()*.001)*.42;}if(state.rotor)state.rotor.rotation.y+=.025;if(state.wave){const a=state.wave.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i);a.setY(i,Math.sin((i/a.count)*Math.PI*8+performance.now()*.003*(sceneState.current.parameter||1))*.55);}a.needsUpdate=true;}if(lesson.kind==='heart')root.scale.setScalar(1+Math.sin(performance.now()*.008)*.025); }renderer.render(scene,camera);};animate();
  return()=>{cancelAnimationFrame(frame);ro.disconnect();el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);renderer.dispose();el.innerHTML='';};
 },[lesson.id,resetKey,playing]);
 useEffect(()=>{const s=sceneState.current;if(s.camera){s.camera.position.z=7.3/zoom;}},[zoom]);
 useEffect(()=>{sceneState.current.parameter=parameter;},[parameter]);
 return <div className={'model-stage '+(fullscreen?'stage-full':'')} ref={mount}><div className="stage-hint"><span className="drag-dot"/> DRAG TO ROTATE <span>·</span> SCROLL TO EXPLORE</div><div className="stage-controls"><button onClick={()=>setZoom(Math.min(1.7,zoom+.12))} aria-label="Zoom in"><ZoomIn size={16}/></button><button onClick={()=>setZoom(Math.max(.7,zoom-.12))} aria-label="Zoom out"><ZoomOut size={16}/></button><button onClick={()=>setFullscreen(!fullscreen)} aria-label="Fullscreen"><Maximize2 size={16}/></button></div></div>;
}


function CurriculumHub(){
 const [classNumber,setClassNumber]=useState(6);
 const [board,setBoard]=useState('ICSE');
 const [subjectId,setSubjectId]=useState('science');
 const [topicIndex,setTopicIndex]=useState(0);
 const [answers,setAnswers]=useState({});
 const [submitted,setSubmitted]=useState(false);
 const [showQuiz,setShowQuiz]=useState(false);
 const curriculum=useMemo(()=>buildCurriculum(classNumber),[classNumber]);
 const subject=curriculum.find(s=>s.id===subjectId)||curriculum[0];
 const topic=subject.topics[Math.min(topicIndex,subject.topics.length-1)];
 const questions=topic.quiz;
 const score=questions.reduce((n,q,i)=>n+(answers[i]===q.c?1:0),0);
 const chooseSubject=id=>{setSubjectId(id);setTopicIndex(0);setAnswers({});setSubmitted(false);setShowQuiz(false);};
 const chooseClass=e=>{setClassNumber(Number(e.target.value));setTopicIndex(0);setAnswers({});setSubmitted(false);setShowQuiz(false);};
 const chooseTopic=i=>{setTopicIndex(i);setAnswers({});setSubmitted(false);setShowQuiz(false);};
 return <section className="curriculum-hub">
  <div className="curriculum-head"><div><span className="curriculum-kicker">CURRICULUM LIBRARY</span><h2>Study by class and subject</h2><p>Select your board and class. Topic lists are organised by learning level.</p></div>
   <div className="curriculum-selectors"><label>Board<select value={board} onChange={e=>setBoard(e.target.value)}>{boards.map(b=><option key={b}>{b}</option>)}</select></label><label>Class<select value={classNumber} onChange={chooseClass}>{Array.from({length:12},(_,i)=>i+1).map(n=><option value={n} key={n}>Class {n}</option>)}</select></label></div>
  </div>
  <div className="board-note"><b>{board} · Class {classNumber}</b><span>Use the board selector to organise your study. Chapter names and order may vary by textbook and academic year; check your school's prescribed syllabus.</span></div>
  <div className="curriculum-body">
   <nav className="curriculum-subjects" aria-label="Curriculum subjects">{curriculum.map(s=><button key={s.id} className={subjectId===s.id?'curriculum-subject active':'curriculum-subject'} onClick={()=>chooseSubject(s.id)}>{s.name}<span>{s.topics.length}</span></button>)}</nav>
   <div className="topic-list"><div className="topic-list-head"><h3>{subject.name}</h3><span>{subject.topics.length} topics</span></div>{subject.topics.map((t,i)=><button key={t.id} className={topicIndex===i?'topic-row chosen':'topic-row'} onClick={()=>chooseTopic(i)}><span className="topic-number">{String(i+1).padStart(2,'0')}</span><span>{t.title}</span><span className="topic-arrow">›</span></button>)}</div>
   <article className="topic-detail">
    <div className="topic-meta">CLASS {classNumber} · {subject.name.toUpperCase()}</div><h3>{topic.title}</h3><p className="topic-description">{topic.description}</p>
    <h4>Learning objectives</h4><ul className="objective-list">{topic.keyIdeas.map((idea,i)=><li key={i}>{idea}</li>)}</ul>
    <div className="classroom-activity"><b>Classroom activity</b><p>{topic.activity}</p></div>
    <div className="topic-actions"><button className="quiz-start" onClick={()=>{setShowQuiz(true);setSubmitted(false);setAnswers({});}}>Start topic quiz <span>({questions.length} questions)</span></button><span className="quiz-caption">Check your understanding</span></div>
    {showQuiz&&<div className="quiz-panel"><div className="quiz-heading"><div><span className="curriculum-kicker">PRACTICE CHECK</span><h4>{topic.title} quiz</h4></div><button className="quiz-reset" onClick={()=>{setAnswers({});setSubmitted(false);}}>Reset</button></div>
     {questions.map((q,i)=><div className="quiz-question" key={i}><b>{i+1}. {q.q}</b><div className="quiz-options">{q.a.map((option,j)=><label key={j} className={(submitted&&j===q.c?'correct-option ':'')+(submitted&&answers[i]===j&&j!==q.c?'wrong-option ':'')+(answers[i]===j?' selected-option':'')}><input type="radio" name={'q'+i} checked={answers[i]===j} disabled={submitted} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/><span>{option}</span></label>)}</div>{submitted&&<p className="answer-explanation">{answers[i]===q.c?'Correct. ':'Not quite. '}{q.why}</p>}</div>)}
     {!submitted?<button className="submit-quiz" disabled={Object.keys(answers).length!==questions.length} onClick={()=>setSubmitted(true)}>Submit answers</button>:<div className="quiz-result"><b>Score: {score} / {questions.length}</b><span>{score===questions.length?'Excellent work.':score>=3?'Good effort. Review the explanations and try again.':'Review the topic notes, then retake the quiz.'}</span><button onClick={()=>{setAnswers({});setSubmitted(false);}}>Try again</button></div>}
    </div>}
   </article>
  </div>
  <div className="curriculum-footnote">This is a broad study framework for CBSE, ICSE, NCERT-based and state-board learners. Compare it with the latest official syllabus issued by your board.</div>
 </section>;
}

function App(){
 const [activeSubject,setActiveSubject]=useState('all'),[selected,setSelected]=useState(lessons[0]),[query,setQuery]=useState(''),[playing,setPlaying]=useState(true),[zoom,setZoom]=useState(1),[parameter,setParameter]=useState(1),[resetKey,setResetKey]=useState(0),[tab,setTab]=useState('explore'),[showNotes,setShowNotes]=useState(false),[completed,setCompleted]=useState([]),[dark,setDark]=useState(false),[mobileMenu,setMobileMenu]=useState(false),[tip,setTip]=useState(0);
 const filtered=useMemo(()=>lessons.filter(l=>(activeSubject==='all'||l.subject===activeSubject)&&((l.title+' '+l.tag+' '+l.desc).toLowerCase().includes(query.toLowerCase()))),[activeSubject,query]);
 const subject=subjects.find(s=>s.id===selected.subject)||subjects[1];
 const done=completed.includes(selected.id);
 const selectLesson=l=>{setSelected(l);setPlaying(true);setZoom(1);setParameter(1);setResetKey(k=>k+1);setShowNotes(false);setTab('explore');setMobileMenu(false);};
 const markDone=()=>setCompleted(c=>c.includes(selected.id)?c:[...c,selected.id]);
 const tips=['Try dragging the model to inspect it from every angle.','Press play to see the model come alive.','Use the learning steps to guide your exploration.'];
 return <div className={dark?'app':'app light'}>
  <header className="topbar"><a className="brand" href="#"><span className="brand-mark"><Sparkles size={19}/></span><span>nameless<span className="brand-muted">labs</span></span><span className="brand-pill">ACADEMIC</span></a><div className="top-center"><span className="live-dot"/> INTERACTIVE LEARNING LAB</div><div className="top-actions"><button className="icon-btn theme-btn" onClick={()=>setDark(!dark)} title="Toggle theme">{dark?<Sun size={17}/>:<Moon size={17}/>}</button><a className="top-link" href="https://github.com/Vexedhere/namelesslabs" target="_blank" rel="noreferrer">Open source ↗</a><button className="mobile-menu" onClick={()=>setMobileMenu(!mobileMenu)}><Menu size={19}/></button></div></header>
  <div className="layout">
   <aside className={'sidebar '+(mobileMenu?'sidebar-open':'')}><div className="side-top"><div className="side-label">YOUR LAB</div><div className="side-intro"><div className="side-orb"><Atom size={22}/></div><div><strong>Explore & discover</strong><span>Curiosity starts here</span></div></div><div className="side-label subjects-label">SUBJECTS</div><nav>{subjects.map(s=>{const Icon=s.icon;return <button key={s.id} className={'nav-item '+(activeSubject===s.id?'nav-active':'')} onClick={()=>{setActiveSubject(s.id);setTab('explore');setMobileMenu(false);}}><Icon size={17} style={{color:s.color}}/><span>{s.name}</span><span className="nav-count">{s.id==='all'?lessons.length:lessons.filter(l=>l.subject===s.id).length}</span></button>})}</nav></div><div className="sidebar-bottom"><div className="free-card"><div className="free-icon"><Sparkles size={16}/></div><strong>Curiosity is free.</strong><p>Explore every model. No account, no paywall.</p><span className="free-tag">✦ FREE FOR EVERYONE</span></div><div className="side-footer"><span>MADE FOR THE CURIOUS</span><span>© NAMELESS LABS</span></div></div></aside>
   <main className="main"><div className="page-heading"><div><div className="eyebrow"><span>THE DIGITAL LAB</span><span className="eyebrow-line"/></div><h1>Learning <em>resources.</em></h1><p>Choose your class and curriculum to study topics, explore visual models and practise with quizzes.</p></div><div className="progress-chip"><div className="progress-ring"><span>{completed.length}</span></div><div><b>Discoveries made</b><small>Out of {lessons.length} explorations</small></div></div></div>
    <CurriculumHub/><div className="content-grid"><section className="library"><div className="section-head"><div><h2>Explore the library</h2><span>{filtered.length} interactive {filtered.length===1?'experience':'experiences'}</span></div><div className="search-box"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a model..."/>{query&&<button onClick={()=>setQuery('')}><X size={13}/></button>}</div></div>
     <div className="subject-chips">{subjects.slice(0,7).map(s=><button key={s.id} className={activeSubject===s.id?'chip selected-chip':'chip'} onClick={()=>setActiveSubject(s.id)}>{s.name}</button>)}<button className="chip more-chip" onClick={()=>setActiveSubject('all')}>All subjects <ChevronDown size={13}/></button></div>
     <div className="lesson-list">{filtered.map(l=>{const s=subjects.find(x=>x.id===l.subject);const Icon=s.icon;return <button key={l.id} className={'lesson-card '+(selected.id===l.id?'lesson-selected':'')} onClick={()=>selectLesson(l)}><span className="lesson-icon" style={{'--accent':s.color}}><Icon size={19}/></span><span className="lesson-copy"><b>{l.title}</b><small>{s.name} <i>·</i> {l.tag}</small></span><span className="lesson-time">{completed.includes(l.id)?'✓ DONE':l.time}</span><ChevronRight className="lesson-arrow" size={16}/></button>})}{!filtered.length&&<div className="empty-state"><Search size={24}/><b>No models found</b><span>Try another search or subject.</span></div>}</div>
    </section>
    <section className="workspace"><div className="workspace-top"><div className="crumb"><span>LIBRARY</span><ChevronRight size={13}/><span>{subject.name.toUpperCase()}</span></div><div className="model-status"><span className="live-dot"/> 3D MODEL READY</div></div><div className="model-title"><div><div className="model-tag" style={{color:subject.color}}>{selected.tag.toUpperCase()}</div><h2>{selected.title}</h2><p>{selected.desc}</p></div><button className="more-btn" onClick={()=>setShowNotes(!showNotes)} title="Learning guide"><CircleHelp size={18}/></button></div>
     <ModelStage lesson={selected} playing={playing} resetKey={resetKey} zoom={zoom} setZoom={setZoom} parameter={parameter} fullscreen={false} setFullscreen={()=>document.querySelector('.model-stage')?.classList.toggle('stage-expanded')}/>
     {(selected.kind==="pendulum"||selected.kind==="waves"||selected.kind==="solar")&&<div className="experiment-control"><div><b>{selected.kind==="pendulum"?"Pendulum length":selected.kind==="waves"?"Wave frequency":"Orbit speed"}</b><span>{parameter.toFixed(1)}×</span></div><input aria-label="Adjust simulation" type="range" min="0.5" max="2" step="0.1" value={parameter} onChange={e=>setParameter(Number(e.target.value))}/></div>}
     <div className="model-toolbar"><div className="toolbar-left"><button className="play-btn" onClick={()=>setPlaying(!playing)}>{playing?<Pause size={15} fill="currentColor"/>:<Play size={15} fill="currentColor"/>}<span>{playing?'Pause':'Play'} animation</span></button><button className="tool-btn" onClick={()=>{setResetKey(k=>k+1);setZoom(1);setParameter(1);setPlaying(true);}}><RotateCcw size={15}/><span>Reset view</span></button></div><div className="toolbar-right"><span className="drag-label">DRAG TO ROTATE</span><button className="tool-btn" onClick={()=>setShowNotes(!showNotes)}><BookOpen size={15}/><span>Guide</span></button></div></div>
     {showNotes&&<div className="guide-panel"><div className="guide-head"><div><span className="eyebrow-small">YOUR FIELD GUIDE</span><h3>What to look for</h3></div><button onClick={()=>setShowNotes(false)}><X size={17}/></button></div><div className="guide-grid"><div><b>Explore these ideas</b><ul>{selected.learn.map((x,i)=><li key={i}>{x}</li>)}</ul></div><div><b>Try this</b><ol>{selected.steps.map((x,i)=><li key={i}>{x}</li>)}</ol></div></div></div>}
     <div className="bottom-panels"><div className="learn-card"><div className="panel-icon"><Lightbulb size={17}/></div><div><b>Little tip, big discovery</b><p>{tips[tip%tips.length]}</p></div><button onClick={()=>setTip(t=>t+1)} aria-label="Next tip"><ChevronRight size={17}/></button></div><div className="complete-card"><div><span className="complete-kicker">YOUR PROGRESS</span><b>{done?'Exploration complete!':'Finished exploring?'}</b><small>{done?'Nice work. On to the next discovery.':'Mark this model as explored.'}</small></div><button className={done?'done-button':'complete-button'} onClick={markDone}>{done?'✓ Explored':'Mark explored'}</button></div></div>
    </section></div>
    <footer className="main-footer"><span>LEARN · UNDERSTAND · PRACTISE</span><span>NAMELESS LABS <i>·</i> OPEN LEARNING RESOURCES</span></footer>
   </main>
  </div>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);