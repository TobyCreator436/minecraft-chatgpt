import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $ = id => document.getElementById(id);
const screens = ['mainMenu','worldMenu','settingsMenu'];
const blockTypes = [
  {id:'grass',name:'Grass Block',color:0x68a84b,top:0x83c95b},
  {id:'dirt',name:'Dirt',color:0x8b5a36},
  {id:'stone',name:'Stone',color:0x92999b},
  {id:'wood',name:'Oak Log',color:0x956638},
  {id:'leaves',name:'Leaves',color:0x3e8b4d},
  {id:'sand',name:'Sand',color:0xd9c27b},
  {id:'brick',name:'Brick',color:0xa95848},
  {id:'water',name:'Blue Glass',color:0x4a9ed1,transparent:true},
  {id:'crafting_table',name:'Crafting Table',color:0x9b7044},
  {id:'chest',name:'Chest',color:0xb77a35},
  {id:'planks',name:'Oak Planks',color:0xb88a52},
  {id:'cobblestone',name:'Cobblestone',color:0x737b7e},
  {id:'glass',name:'Glass',color:0x7dc7e8,transparent:true},
  {id:'iron_ore',name:'Iron Ore',color:0x8c817b},
  {id:'gold_ore',name:'Gold Ore',color:0xc9a43c},
  {id:'coal_ore',name:'Coal Ore',color:0x45484a},{id:'bedrock',name:'Bedrock',color:0x303437},{id:'farmland',name:'Farmland',color:0x765039},{id:'wheat',name:'Wheat Crop',color:0x91bd45},{id:'furnace',name:'Furnace',color:0x55595b},{id:'torch',name:'Torch',color:0xffc45b},{id:'obsidian',name:'Obsidian',color:0x302442},{id:'lava',name:'Lava',color:0xf06b24,transparent:true},{id:'enchanting_table',name:'Enchanting Table',color:0x49365f},{id:'brewing_stand',name:'Brewing Stand',color:0xb8a77c},{id:'redstone_lamp',name:'Redstone Lamp',color:0xb77b35},{id:'lever',name:'Lever',color:0x777777}
];

const itemDefs = {
  grass:{name:'Grass Block',kind:'block',color:0x68a84b,max:64},
  dirt:{name:'Dirt',kind:'block',color:0x8b5a36,max:64},
  stone:{name:'Stone',kind:'block',color:0x92999b,max:64},
  cobblestone:{name:'Cobblestone',kind:'block',color:0x737b7e,max:64},
  wood:{name:'Oak Log',kind:'block',color:0x956638,max:64},
  planks:{name:'Oak Planks',kind:'block',color:0xb88a52,max:64},
  sticks:{name:'Sticks',kind:'material',color:0xbca276,max:64},
  leaves:{name:'Leaves',kind:'block',color:0x3e8b4d,max:64},
  sand:{name:'Sand',kind:'block',color:0xd9c27b,max:64},
  glass:{name:'Glass',kind:'block',color:0x7dc7e8,max:64},
  brick:{name:'Brick',kind:'block',color:0xa95848,max:64},
  coal:{name:'Coal',kind:'material',color:0x282c2d,max:64},
  iron_ore:{name:'Iron Ore',kind:'block',color:0x8c817b,max:64},
  iron_ingot:{name:'Iron Ingot',kind:'material',color:0xd4c9bd,max:64},
  gold_ore:{name:'Gold Ore',kind:'block',color:0xc9a43c,max:64},
  gold_ingot:{name:'Gold Ingot',kind:'material',color:0xffd34d,max:64},
  coal_ore:{name:'Coal Ore',kind:'block',color:0x45484a,max:64},bedrock:{name:'Bedrock',kind:'block',color:0x303437,max:64},farmland:{name:'Farmland',kind:'block',color:0x765039,max:64},
  wheat:{name:'Wheat',kind:'food',color:0xd9b94e,max:64,food:2},seeds:{name:'Seeds',kind:'material',color:0x91bd45,max:64},bread:{name:'Bread',kind:'food',color:0xc9954f,max:64,food:5},apple:{name:'Apple',kind:'food',color:0xd94b3f,max:64,food:4},raw_meat:{name:'Raw Meat',kind:'food',color:0xc96b65,max:64,food:3},cooked_meat:{name:'Cooked Meat',kind:'food',color:0x9d573c,max:64,food:7},
  furnace:{name:'Furnace',kind:'block',color:0x55595b,max:64},torch:{name:'Torch',kind:'block',color:0xffc45b,max:64},obsidian:{name:'Obsidian',kind:'block',color:0x302442,max:64},lava:{name:'Lava',kind:'block',color:0xf06b24,max:64},
  lapis:{name:'Lapis Lazuli',kind:'material',color:0x3157c8,max:64},redstone:{name:'Redstone Dust',kind:'material',color:0xb52f2a,max:64},potion:{name:'Healing Potion',kind:'food',color:0xb747b5,max:16,food:0},enchanted_book:{name:'Enchanted Book',kind:'material',color:0x6a4eb5,max:16},
  enchanting_table:{name:'Enchanting Table',kind:'block',color:0x49365f,max:64},brewing_stand:{name:'Brewing Stand',kind:'block',color:0xb8a77c,max:64},redstone_lamp:{name:'Redstone Lamp',kind:'block',color:0xb77b35,max:64},lever:{name:'Lever',kind:'block',color:0x777777,max:64},
  diamond:{name:'Diamond',kind:'material',color:0x52e3d0,max:64},
  crafting_table:{name:'Crafting Table',kind:'block',color:0x9b7044,max:64},
  chest:{name:'Chest',kind:'block',color:0xb77a35,max:64},
  wooden_pickaxe:{name:'Wooden Pickaxe',kind:'tool',color:0xb88a52,max:1,durability:60,tool:'pickaxe',tier:1},
  stone_pickaxe:{name:'Stone Pickaxe',kind:'tool',color:0x858b8e,max:1,durability:132,tool:'pickaxe',tier:2},
  iron_pickaxe:{name:'Iron Pickaxe',kind:'tool',color:0xc9c9c9,max:1,durability:251,tool:'pickaxe',tier:3},
  wooden_axe:{name:'Wooden Axe',kind:'tool',color:0xb88a52,max:1,durability:60,tool:'axe',tier:1},
  stone_axe:{name:'Stone Axe',kind:'tool',color:0x858b8e,max:1,durability:132,tool:'axe',tier:2},
  wooden_shovel:{name:'Wooden Shovel',kind:'tool',color:0xb88a52,max:1,durability:60,tool:'shovel',tier:1},
  stone_shovel:{name:'Stone Shovel',kind:'tool',color:0x858b8e,max:1,durability:132,tool:'shovel',tier:2},
  wooden_sword:{name:'Wooden Sword',kind:'tool',color:0xb88a52,max:1,durability:60,tool:'sword',tier:1}
};
const recipes = [
  {in:{wood:1},out:{planks:4},name:'Planks'},
  {in:{planks:2},out:{sticks:4},name:'Sticks'},
  {in:{planks:4},out:{crafting_table:1},name:'Crafting Table'},
  {in:{planks:8},out:{chest:1},name:'Chest'},
  {in:{planks:3,sticks:2},out:{wooden_pickaxe:1},name:'Wooden Pickaxe'},
  {in:{planks:2,sticks:2},out:{wooden_axe:1},name:'Wooden Axe'},
  {in:{planks:1,sticks:2},out:{wooden_shovel:1},name:'Wooden Shovel'},
  {in:{planks:2,sticks:1},out:{wooden_sword:1},name:'Wooden Sword'},
  {in:{cobblestone:3,sticks:2},out:{stone_pickaxe:1},name:'Stone Pickaxe',table:true},
  {in:{cobblestone:2,sticks:2},out:{stone_axe:1},name:'Stone Axe',table:true},
  {in:{cobblestone:1,sticks:2},out:{stone_shovel:1},name:'Stone Shovel',table:true},
  {in:{iron_ingot:3,sticks:2},out:{iron_pickaxe:1},name:'Iron Pickaxe',table:true}, {in:{wheat:3},out:{bread:1},name:'Bread'}, {in:{cobblestone:8},out:{furnace:1},name:'Furnace',table:true}, {in:{coal:1,sticks:1},out:{torch:4},name:'Torches'},
  {in:{obsidian:4,diamond:2},out:{enchanting_table:1},name:'Enchanting Table',table:true}, {in:{cobblestone:3,iron_ingot:1},out:{brewing_stand:1},name:'Brewing Stand',table:true}, {in:{redstone:4},out:{redstone_lamp:1},name:'Redstone Lamp',table:true}
];
let inventory = Array.from({length:36},()=>null);
let craftSlots = Array.from({length:4},()=>null);
let selectedInventoryIndex = 0;
let activeCraftSize = 2;
let activeChestKey = null;
let chestContents = {};
let health=20,hunger=20,dayTime=0,weather='clear',mobs=[],crops={},dimension='overworld',lastSurvivalTick=0,worldSeed=1;
let miningProgress = 0;
let lastBreakTime = 0;

let scene,camera,renderer,raycaster,clock,worldGroup,player={x:0,y:4,z:7,yaw:0,pitch:0,vy:0};
let keys={},selected=0,worldData={},worldName='My Block World',gameMode='creative',paused=true,inventoryOpen=false,commandOpen=false;
let sensitivity=1,renderDistance=18,soundOn=true,audioCtx=null,blockMeshes=[],targetMesh=null,moveTouch={},mobileLook=null;
const blockGeo=new THREE.BoxGeometry(1,1,1), mats={};
const colorHex = n => '#'+n.toString(16).padStart(6,'0');

function showScreen(id){screens.forEach(s=>$(s).classList.toggle('hidden',s!==id));$('hud').classList.add('hidden');$('worldMenu').classList.toggle('hidden',id!=='worldMenu');$('settingsMenu').classList.toggle('hidden',id!=='settingsMenu');$('mainMenu').classList.toggle('hidden',id!=='mainMenu')}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),1900)}
function beep(freq=360,duration=.06){if(!soundOn)return;try{audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;o.type='square';g.gain.setValueAtTime(.035,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration)}catch{}}
function materialFor(b){if(!mats[b.id]){let c=b.color;mats[b.id]=new THREE.MeshLambertMaterial({color:c,transparent:!!b.transparent,opacity:b.transparent?.62:1})}return mats[b.id]}
function addBlock(x,y,z,type,save=true){if(y<0||y>35)return;const b=blockTypes.find(q=>q.id===type)||blockTypes[0];let mesh=new THREE.Mesh(blockGeo,materialFor(b));mesh.position.set(x,y,z);mesh.userData={x,y,z,type};worldGroup.add(mesh);blockMeshes.push(mesh);if(save)worldData[`${x},${y},${z}`]=type}
function removeBlock(mesh){let {x,y,z}=mesh.userData;worldGroup.remove(mesh);blockMeshes=blockMeshes.filter(m=>m!==mesh);delete worldData[`${x},${y},${z}`]}
function addItem(id,count=1){if(!itemDefs[id])return false;let def=itemDefs[id];for(let s of inventory){if(s&&s.id===id&&s.count<def.max){let n=Math.min(count,def.max-s.count);s.count+=n;count-=n;if(!count){renderHotbar();return true}}}for(let i=0;i<inventory.length&&count>0;i++){if(!inventory[i]){let n=Math.min(count,def.max);inventory[i]={id,count:n,durability:def.durability||0};count-=n}}renderHotbar();renderInventory();return count===0}
function selectedStack(){return inventory[selected]||null}
function consumeItem(id,n=1){for(let i=0;i<inventory.length&&n>0;i++){let s=inventory[i];if(s&&s.id===id){let take=Math.min(n,s.count);s.count-=take;n-=take;if(s.count<=0)inventory[i]=null}}renderHotbar();renderInventory();return n===0}
function dropSelected(){let s=inventory[selected];if(!s)return;toast('Dropped '+itemDefs[s.id].name);inventory[selected]=null;renderHotbar();renderInventory();saveWorld()}
function blockDrop(type){if(type==='coal_ore')return 'coal';if(type==='stone')return 'cobblestone';if(type==='iron_ore'||type==='gold_ore')return type;return itemDefs[type]?type:'dirt'}
function miningTime(type){let tool=selectedStack(),d=itemDefs[type]||{},held=tool&&itemDefs[tool.id];let base=type==='stone'||type==='iron_ore'||type==='gold_ore'?1.1:type==='wood'||type==='crafting_table'||type==='chest'?.7:type==='leaves'?.12:.35;if(held&&held.kind==='tool'){if((held.tool==='pickaxe'&&(type==='stone'||type==='iron_ore'||type==='gold_ore'))||(held.tool==='axe'&&(type==='wood'||type==='crafting_table'||type==='chest'))||(held.tool==='shovel'&&(type==='dirt'||type==='sand')))base/=held.tier===1?2:held.tier===2?3:4}return base}
function damageTool(){let s=inventory[selected];if(!s||!itemDefs[s.id]?.durability)return;s.durability=(s.durability||itemDefs[s.id].durability)-1;if(s.durability<=0){inventory[selected]=null;toast('Your tool broke')}renderHotbar();renderInventory()}


function updateSurvival(dt){if(gameMode!=='survival')return;if(performance.now()-lastSurvivalTick>12000){lastSurvivalTick=performance.now();if(hunger>0)hunger=Math.max(0,hunger-1);else health=Math.max(0,health-1);if(hunger>=18)health=Math.min(20,health+1)}if(health<=0){health=20;hunger=16;player.x=0;player.y=7;player.z=7;toast('You respawned at world spawn')}updateStatusHud()}
function updateStatusHud(){let el=$('statusHud');if(el)el.textContent='♥ '.repeat(Math.ceil(health/2))+'  🍗 '.repeat(Math.ceil(hunger/2));let info=$('worldInfo');if(info)info.textContent=((dayTime>=.25&&dayTime<.75)?'DAY':'NIGHT')+' / '+dimension.toUpperCase()+' / '+weather.toUpperCase()}
function spawnMobs(){mobs.forEach(m=>scene.remove(m.mesh));mobs=[];const types=['zombie','skeleton','spider','cow','pig','sheep','chicken'];for(let i=0;i<12;i++){let type=types[Math.floor(Math.random()*types.length)],x=(Math.random()-.5)*24,z=(Math.random()-.5)*24;let color={zombie:0x4c9a59,skeleton:0xd8d6c7,spider:0x333333,cow:0x72513c,pig:0xe99caa,sheep:0xe6e1d5,chicken:0xf0eee0}[type];let mesh=new THREE.Mesh(new THREE.BoxGeometry(type==='spider'?1.1:.7,type==='spider'?.35:1.2,type==='spider'?1.1:.7),new THREE.MeshLambertMaterial({color}));mesh.position.set(x,3,z);scene.add(mesh);mobs.push({type,mesh,hp:type==='zombie'||type==='skeleton'?8:5,hostile:['zombie','skeleton','spider'].includes(type),cool:0})}}
function updateMobs(dt){for(const m of mobs){m.cool-=dt;let dx=player.x-m.mesh.position.x,dz=player.z-m.mesh.position.z,d=Math.hypot(dx,dz);if(m.hostile&&gameMode==='survival'&&d<12){m.mesh.position.x+=dx/(d||1)*dt*.8;m.mesh.position.z+=dz/(d||1)*dt*.8;if(d<1.3&&m.cool<=0){health=Math.max(0,health-2);m.cool=1.2;updateStatusHud()}}else if(!m.hostile&&Math.random()<dt*.15){m.mesh.position.x+=(Math.random()-.5)*.8;m.mesh.position.z+=(Math.random()-.5)*.8}m.mesh.position.y=2.8+Math.sin(performance.now()*.003+m.mesh.position.x)*.04}}
function attackMob(){if(!mobs.length)return false;const hits=raycaster.intersectObjects(mobs.map(m=>m.mesh),false);if(!hits.length||hits[0].distance>4)return false;const mob=mobs.find(m=>m.mesh===hits[0].object);if(!mob)return false;mob.hp-=itemDefs[selectedStack()?.id]?.tool==='sword'?5:2;if(mob.hp<=0){scene.remove(mob.mesh);mobs=mobs.filter(m=>m!==mob);if(['cow','pig','chicken'].includes(mob.type))addItem('raw_meat',1);else addItem('coal',1);toast('Mob defeated')}else toast('Hit '+mob.type);saveWorld();return true}
function updateClock(dt=0){dayTime=(dayTime+dt*.0025)%1;const daylight=(Math.sin(dayTime*Math.PI*2-Math.PI/2)+1)/2;const c=new THREE.Color().lerpColors(new THREE.Color(0x101b36),new THREE.Color(0x91c8e8),daylight);scene.background.copy(c);scene.fog.color.copy(c);updateStatusHud()}
function plantCrop(){const hits=raycaster.intersectObjects(blockMeshes,false);if(!hits.length||hits[0].distance>6)return false;const mesh=hits[0].object;if(!['farmland','dirt','grass'].includes(mesh.userData.type)||selectedStack()?.id!=='seeds')return false;const {x,y,z}=mesh.userData,key=`${x},${y+1},${z}`;if(worldData[key])return false;addBlock(x,y+1,z,'wheat');crops[key]={age:0};consumeItem('seeds',1);toast('Seeds planted');saveWorld();return true}
function removeCropVisual(key){const mesh=blockMeshes.find(m=>`${m.userData.x},${m.userData.y},${m.userData.z}`===key);if(mesh)removeBlock(mesh)}
function growCrops(dt){for(const [key,c] of Object.entries(crops)){c.age=(c.age||0)+dt;if(c.age>45){removeCropVisual(key);addItem('wheat',2);addItem('seeds',1);delete crops[key]}}}
function interactFurnace(){const hits=raycaster.intersectObjects(blockMeshes,false);if(!hits.length||hits[0].distance>6||hits[0].object.userData.type!=='furnace')return false;const stack=selectedStack();if(stack?.id==='raw_meat'){consumeItem('raw_meat',1);addItem('cooked_meat',1);toast('Cooked meat')}else if(stack?.id==='iron_ore'){consumeItem('iron_ore',1);addItem('iron_ingot',1);toast('Smelted iron')}else if(stack?.id==='gold_ore'){consumeItem('gold_ore',1);addItem('gold_ingot',1);toast('Smelted gold')}else toast('Hold raw meat or ore, then right-click furnace');saveWorld();return true}
function switchDimension(target){dimension=target;worldData={};if(worldGroup)scene.remove(worldGroup);worldGroup=new THREE.Group();scene.add(worldGroup);blockMeshes=[];generateWorld(target==='nether'?'desert':target==='end'?'snow':$('worldStyle')?.value||'plains');if(target==='nether'){for(let i=0;i<35;i++)addBlock(Math.floor(Math.random()*18-9),1,Math.floor(Math.random()*18-9),'lava')}player.x=0;player.y=7;player.z=8;toast('Entered '+target.toUpperCase());saveWorld()}

function terrainHeight(x,z,style){let h=Math.floor(1.1+Math.sin(x*.31)*1.15+Math.cos(z*.27)*.9+Math.sin((x+z)*.16)*.6);return Math.max(1,Math.min(3,h))}
function generateWorld(style='plains'){worldData={};blockMeshes=[];worldGroup=new THREE.Group();scene.add(worldGroup);let size=renderDistance;for(let x=-size;x<=size;x++)for(let z=-size;z<=size;z++){addBlock(x,0,z,'bedrock');let h=terrainHeight(x,z,style);let top=style==='desert'?'sand':style==='snow'?'stone':'grass';for(let y=1;y<=h;y++){let t=y===h?top:(y===h-1?'dirt':'stone');if(y>0&&y<h&&Math.random()<.035)t=Math.random()<.55?'coal_ore':Math.random()<.7?'iron_ore':'gold_ore';addBlock(x,y,z,t)};if(style==='plains'&&Math.random()<.018&&Math.abs(x)+Math.abs(z)>4){for(let y=h+1;y<h+4;y++)addBlock(x,y,z,'wood');for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)for(let dy=2;dy<=4;dy++)if(Math.random()>.15)addBlock(x+dx,h+dy,z+dz,'leaves')}}}
function rebuildWorld(){if(worldGroup)scene.remove(worldGroup);blockMeshes=[];worldGroup=new THREE.Group();scene.add(worldGroup);blockMeshes=[];for(let [key,type] of Object.entries(worldData)){let [x,y,z]=key.split(',').map(Number);addBlock(x,y,z,type,false)}}
function saveWorld(){if(!worldData)return;localStorage.setItem('gptcraft-save',JSON.stringify({name:worldName,mode:gameMode,data:worldData,player,inventory,craftSlots,chestContents,style:$('worldStyle')?.value||'plains',health,hunger,dayTime,weather,crops,dimension,worldSeed}))}
function loadWorld(){try{let s=JSON.parse(localStorage.getItem('gptcraft-save'));if(s&&s.data){worldName=s.name||'My Block World';gameMode=s.mode||'creative';worldData=s.data;player=s.player||player;inventory=Array.isArray(s.inventory)?s.inventory:inventory;craftSlots=Array.isArray(s.craftSlots)?s.craftSlots:craftSlots;chestContents=s.chestContents||{};health=s.health??20;hunger=s.hunger??20;dayTime=s.dayTime||0;weather=s.weather||'clear';crops=s.crops||{};dimension=s.dimension||'overworld';worldSeed=s.worldSeed||1;rebuildWorld();return true}}catch{}return false}
function init3D(){scene=new THREE.Scene();scene.background=new THREE.Color(0x91c8e8);scene.fog=new THREE.Fog(0x91c8e8,20,renderDistance*1.35);camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.1,1000);camera.position.set(player.x,player.y,player.z);camera.rotation.order='YXZ';renderer=new THREE.WebGLRenderer({antialias:innerWidth>700});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;$('game').appendChild(renderer.domElement);scene.add(new THREE.HemisphereLight(0xd8efff,0x596347,2));let sun=new THREE.DirectionalLight(0xfff0d2,2.2);sun.position.set(-20,35,15);sun.castShadow=true;scene.add(sun);raycaster=new THREE.Raycaster();clock=new THREE.Clock();animate();window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)})}
function animate(){requestAnimationFrame(animate);if(!scene)return;let dt=Math.min(clock.getDelta(),.04);if(!paused&&!inventoryOpen&&!commandOpen){updatePlayer(dt);updateSurvival(dt);updateMobs(dt);growCrops(dt);updateClock(dt)}camera.position.set(player.x,player.y,player.z);camera.rotation.set(player.pitch,player.yaw,0,'YXZ');renderer.render(scene,camera);if(!paused&&!inventoryOpen&&!commandOpen)updateTarget()}
function updatePlayer(dt){let forward=Number(!!keys.KeyW||!!moveTouch.forward)-Number(!!keys.KeyS||!!moveTouch.back),side=Number(!!keys.KeyD||!!moveTouch.right)-Number(!!keys.KeyA||!!moveTouch.left);let len=Math.hypot(forward,side)||1;let speed=keys.ShiftLeft?10:6;let dx=(Math.sin(player.yaw)*forward+Math.cos(player.yaw)*side)*speed*dt/len;let dz=(-Math.cos(player.yaw)*forward+Math.sin(player.yaw)*side)*speed*dt/len;player.x+=dx;player.z+=dz;if(gameMode==='creative'){if(keys.Space||moveTouch.up)player.y+=speed*dt;if(keys.ControlLeft||keys.KeyC)player.y-=speed*dt;player.vy=0}else{player.vy-=18*dt;player.y+=player.vy*dt;if(player.y<2.8){player.y=2.8;player.vy=0}if(keys.Space&&player.y<=2.81)player.vy=7}player.y=Math.max(1.5,Math.min(32,player.y))}
function updateTarget(){raycaster.setFromCamera(new THREE.Vector2(0,0),camera);let hits=raycaster.intersectObjects(blockMeshes,false);targetMesh=hits.length&&hits[0].distance<7?hits[0].object:null}
function hitAction(place=false){
 if(paused||inventoryOpen||commandOpen)return;
 raycaster.setFromCamera(new THREE.Vector2(0,0),camera);
 if(!place&&attackMob())return;
 let hits=raycaster.intersectObjects(blockMeshes,false);
 if(!hits.length||hits[0].distance>7)return;
 let hit=hits[0],mesh=hit.object,type=mesh.userData.type;
 if(place){
   if(selectedStack()?.id==='potion'){consumeItem('potion',1);health=Math.min(20,health+8);hunger=Math.min(20,hunger+2);updateStatusHud();toast('Potion restored health');return}
   if(type==='enchanting_table'){if(selectedStack()?.id==='lapis'){consumeItem('lapis',1);toast('Item enchanted with a small bonus')}else{addItem('enchanted_book',1);toast('Use lapis to enchant')}return}
   if(type==='brewing_stand'){if(selectedStack()?.id==='apple'){consumeItem('apple',1);addItem('potion',1);toast('Brewed a simple healing potion')}else toast('Use an apple as a brewing ingredient');return}
   if(type==='redstone_lamp'){mesh.material.emissive.setHex(mesh.material.emissive.getHex()?0x000000:0xffa52b);toast('Lamp toggled');return}
   if(type==='furnace'&&interactFurnace())return;
   if(type==='crafting_table'){openInventory(true);return}
   if(type==='chest'){openChest(`${mesh.userData.x},${mesh.userData.y},${mesh.userData.z}`);return}
   let p=mesh.position.clone().add(hit.face.normal),x=Math.round(p.x),y=Math.round(p.y),z=Math.round(p.z);
   let stack=selectedStack(),id=stack?.id;
   if(!id||itemDefs[id]?.kind!=='block'){toast('Select a placeable block first');return}
   if(!worldData[`${x},${y},${z}`]){
     let blockId=id==='glass'?'water':id;
     if(!blockTypes.some(b=>b.id===blockId)){toast('This block cannot be placed yet');return}
     addBlock(x,y,z,blockId);consumeItem(id,1);beep(520);saveWorld();
   }
 }else{
   if(plantCrop())return;
   if(mesh.position.y<=0||type==='bedrock')return;
   let needed=miningTime(type),now=performance.now();
   if(now-lastBreakTime>900)miningProgress=0;
   miningProgress+=Math.max(.15,needed*.55);lastBreakTime=now;
   if(miningProgress<needed){toast('Mining…');return}
   miningProgress=0;removeBlock(mesh);
   let drop=blockDrop(type);
   if(type==='stone'&&!(selectedStack()&&itemDefs[selectedStack().id]?.tool==='pickaxe'))drop=null;
   if(type==='iron_ore'||type==='gold_ore'){let held=selectedStack();if(!held||itemDefs[held.id]?.tool!=='pickaxe'||itemDefs[held.id].tier<2)drop=null}
   if(drop)addItem(drop,1);
   damageTool();beep(190);saveWorld();
 }
}
function renderHotbar(){
 let bar=$('hotbar');bar.innerHTML='';
 for(let i=0;i<9;i++){
   let s=inventory[i],def=s&&itemDefs[s.id],el=document.createElement('button');
   el.className='slot'+(i===selected?' selected':'');
   el.innerHTML=s?`<span class="swatch" style="background:${colorHex(def?.color||0x999999)}"></span><small class="stack-count">${s.count>1?s.count:''}</small>`:`<small>${i+1}</small>`;
   el.title=s?`${def?.name||s.id}${s.count>1?' ×'+s.count:''}`:'Empty slot';
   el.onclick=()=>{selected=i;renderHotbar();};
   bar.appendChild(el);
 }
}
function slotMarkup(s,i,active=false){
 let d=s&&itemDefs[s.id];
 return `<button class="item-slot${active?' active':''}" data-slot="${i}" title="${d?.name||'Empty'}">${s?`<span class="item-icon" style="background:${colorHex(d?.color||0x999999)}"></span><small>${s.count>1?s.count:''}</small><span class="item-name">${d?.name||s.id}</span>`:''}</button>`;
}
function renderInventory(){
 let grid=$('blockGrid');if(!grid)return;grid.innerHTML='';
 inventory.forEach((s,i)=>grid.insertAdjacentHTML('beforeend',slotMarkup(s,i,i===selected)));
 grid.querySelectorAll('[data-slot]').forEach(btn=>{
   btn.onclick=()=>{let i=+btn.dataset.slot;if(i===selected)return;let tmp=inventory[selected];inventory[selected]=inventory[i];inventory[i]=tmp;renderHotbar();renderInventory();saveWorld()};
 });
 let cg=$('craftGrid');cg.innerHTML='';
 for(let i=0;i<activeCraftSize*activeCraftSize;i++)cg.insertAdjacentHTML('beforeend',slotMarkup(craftSlots[i],i));
 cg.querySelectorAll('[data-slot]').forEach(btn=>btn.onclick=()=>{let i=+btn.dataset.slot,held=inventory[selected];if(!held)return;if(!craftSlots[i]){craftSlots[i]={...held,count:1};held.count--;if(held.count<=0)inventory[selected]=null}else if(craftSlots[i].id===held.id&&craftSlots[i].count<64){craftSlots[i].count++;held.count--;if(held.count<=0)inventory[selected]=null}renderInventory();renderHotbar();updateCraftOutput()});
 $('inventorySummary').textContent='Occupied slots: '+inventory.filter(Boolean).length+'/36';
 updateCraftOutput();
}
function matchRecipe(){
 let counts={};craftSlots.slice(0,activeCraftSize*activeCraftSize).forEach(s=>{if(s)counts[s.id]=(counts[s.id]||0)+s.count});
 return recipes.find(r=>Object.keys(counts).length===Object.keys(r.in).length&&Object.entries(r.in).every(([id,n])=>counts[id]===n)&&(!r.table||activeCraftSize===3))||null;
}
function updateCraftOutput(){let r=matchRecipe(),out=$('craftOutput');if(!out)return;out.innerHTML=r?`<span class="item-icon" style="background:${colorHex(itemDefs[Object.keys(r.out)[0]].color)}"></span><small>${Object.values(r.out)[0]}</small>`:'—';out.title=r?r.name:'No matching recipe';$('craftBtn').disabled=!r}
function craftNow(){
 let r=matchRecipe();if(!r){toast('No matching recipe');return}
 for(let [id,n] of Object.entries(r.in)){let left=n;for(let i=0;i<craftSlots.length&&left>0;i++){let s=craftSlots[i];if(s&&s.id===id){let take=Math.min(left,s.count);s.count-=take;left-=take;if(!s.count)craftSlots[i]=null}}}
 for(let [id,n] of Object.entries(r.out))addItem(id,n);
 toast('Crafted '+r.name);renderInventory();saveWorld();beep(620);
}
function openInventory(table=false){
 inventoryOpen=true;
 activeCraftSize=table?3:2;
 if(craftSlots.length<(activeCraftSize*activeCraftSize))craftSlots=Array.from({length:activeCraftSize*activeCraftSize},(_,i)=>craftSlots[i]||null);
 $('craftTitle').textContent=table?'Crafting Table · 3 × 3':'Personal crafting · 2 × 2';
 $('craftGrid').classList.toggle('large',table);
 $('inventory').classList.remove('hidden');
 renderInventory();document.exitPointerLock?.()
}
function closeInventory(){inventoryOpen=false;$('inventory').classList.add('hidden')}
function openChest(key){
 activeChestKey=key;chestContents[key] ||= Array.from({length:27},()=>null);
 inventoryOpen=true;$('chestOverlay').classList.remove('hidden');renderChest();document.exitPointerLock?.();
}
function renderChest(){
 let chest=chestContents[activeChestKey]||[];
 let a=$('chestGrid'),b=$('chestPlayerGrid');a.innerHTML='';b.innerHTML='';
 chest.forEach((s,i)=>a.insertAdjacentHTML('beforeend',slotMarkup(s,i)));
 inventory.forEach((s,i)=>b.insertAdjacentHTML('beforeend',slotMarkup(s,i)));
 a.querySelectorAll('[data-slot]').forEach(btn=>btn.onclick=()=>{let i=+btn.dataset.slot;if(!chest[i])return;let item=chest[i];if(addItem(item.id,1)){item.count--;if(item.count<=0)chest[i]=null;renderChest();saveWorld()}else toast('Your inventory is full')});
 b.querySelectorAll('[data-slot]').forEach(btn=>btn.onclick=()=>{let i=+btn.dataset.slot,s=inventory[i];if(!s)return;let dest=chest.findIndex(x=>!x);if(dest<0){toast('Chest is full');return}chest[dest]={...s};inventory[i]=null;renderChest();renderHotbar();saveWorld()});
}
function closeChest(){ $('chestOverlay').classList.add('hidden');inventoryOpen=false;activeChestKey=null;saveWorld() }
function pauseGame(){if(paused)return;paused=true;$('pauseMenu').classList.remove('hidden');document.exitPointerLock?.();saveWorld()}
function resumeGame(){paused=false;$('pauseMenu').classList.add('hidden');if(innerWidth>700)renderer.domElement.requestPointerLock?.()}
function enterWorld(){if(!scene)init3D();$('mainMenu').classList.add('hidden');$('worldMenu').classList.add('hidden');$('settingsMenu').classList.add('hidden');$('hud').classList.remove('hidden');$('worldLabel').textContent=worldName;$('modeLabel').textContent=gameMode.toUpperCase();$('pauseMenu').classList.add('hidden');paused=false;if(!mobs.length)spawnMobs();updateStatusHud();renderHotbar();if(innerWidth>700)renderer.domElement.requestPointerLock?.();toast('Welcome to '+worldName);beep(440)}
function newWorld(){health=20;hunger=20;dayTime=.5;weather='clear';crops={};dimension='overworld';worldSeed=Math.floor(Math.random()*999999);worldName=$('worldName').value.trim()||'My Block World';gameMode=$('gameMode').value;player={x:0,y:6,z:8,yaw:0,pitch:0,vy:0};if(!scene)init3D();if(worldGroup)scene.remove(worldGroup);generateWorld($('worldStyle').value);inventory=Array.from({length:36},()=>null);craftSlots=Array.from({length:9},()=>null);chestContents={};addItem('wood',4);addItem('dirt',16);addItem('grass',16);addItem('planks',8);addItem('seeds',8);addItem('apple',3);addItem('furnace',1);spawnMobs();saveWorld();enterWorld()}
function command(raw){let args=raw.trim().toLowerCase().split(/\s+/);if(!args[0])return;let [cmd,arg]=args;if(cmd==='help'){toast('Commands: gamemode creative/survival, time day/night, dimension nether/end/overworld, weather rain/clear/storm, give item, heal, tp x y z, clear');return}if(cmd==='gamemode'&&(arg==='creative'||arg==='survival')){gameMode=arg;$('modeLabel').textContent=arg.toUpperCase();toast('Game mode: '+arg);saveWorld();return}if(cmd==='give'){if(itemDefs[arg]){addItem(arg,1);toast('Given '+itemDefs[arg].name);saveWorld();return}let b=blockTypes.find(x=>x.id===arg||x.name.toLowerCase().includes(arg));if(b){addItem(b.id,1);toast('Given '+b.name)}else toast('Unknown item');return}if(cmd==='time'&&arg==='day'){dayTime=.5;updateClock();toast('Time set to day');return}
 if(cmd==='time'&&arg==='night'){dayTime=0;updateClock();toast('Time set to night');return}
 if(cmd==='dimension'&&['nether','end','overworld'].includes(arg)){switchDimension(arg);return}
 if(cmd==='weather'&&['rain','clear','storm'].includes(arg)){weather=arg;updateStatusHud();toast('Weather: '+weather);return}
 if(cmd==='heal'){health=20;hunger=20;updateStatusHud();toast('Restored health and hunger');return}
 if(cmd==='give'&&itemDefs[arg]){addItem(arg,1);toast('Given '+itemDefs[arg].name);return}if(cmd==='tp'&&args.length>=4){player.x=+args[1]||0;player.y=+args[2]||6;player.z=+args[3]||0;toast('Teleported');return}if(cmd==='clear'){Object.keys(worldData).forEach(k=>{let [x,y,z]=k.split(',').map(Number);if(y>0)delete worldData[k]});rebuildWorld();saveWorld();toast('World cleared above bedrock');return}toast('Unknown command. Type help')}
function openCommand(){commandOpen=true;$('commandBox').classList.remove('hidden');$('commandInput').value='';$('commandInput').focus();document.exitPointerLock?.()}
function closeCommand(){commandOpen=false;$('commandBox').classList.add('hidden');if(!paused&&innerWidth>700)renderer.domElement.requestPointerLock?.()}
function settingsLoad(){let s=JSON.parse(localStorage.getItem('gptcraft-settings')||'{}');sensitivity=s.sensitivity||1;renderDistance=s.renderDistance||18;soundOn=s.soundOn!==false;$('sensitivity').value=sensitivity;$('renderDistance').value=renderDistance;$('soundToggle').checked=soundOn}
function settingsSave(){sensitivity=+$('sensitivity').value;renderDistance=+$('renderDistance').value;soundOn=$('soundToggle').checked;localStorage.setItem('gptcraft-settings',JSON.stringify({sensitivity,renderDistance,soundOn}));toast('Settings saved')}
$('playBtn').onclick=()=>{if(!scene)init3D();if(loadWorld()){worldName=JSON.parse(localStorage.getItem('gptcraft-save')).name||worldName;enterWorld()}else showScreen('worldMenu')};
$('createWorldBtn').onclick=newWorld;$('settingsBtn').onclick=()=>showScreen('settingsMenu');$('saveSettings').onclick=()=>{settingsSave();showScreen('mainMenu')};
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>showScreen(b.dataset.back));
$('resumeBtn').onclick=resumeGame;$('saveQuitBtn').onclick=()=>{saveWorld();paused=true;$('pauseMenu').classList.add('hidden');showScreen('mainMenu')};
$('restartBtn').onclick=()=>{if(confirm('Restart this world? Your current world will be replaced.'))newWorld()};
$('pauseSettingsBtn').onclick=()=>{$('pauseMenu').classList.add('hidden');$('settingsMenu').classList.remove('hidden');$('hud').classList.add('hidden');paused=true};
$('inventoryBtn').onclick=openInventory;$('closeInventory').onclick=closeInventory;
$('craftBtn').onclick=craftNow;
$('closeChest').onclick=closeChest;
$('dropItemBtn').onclick=dropSelected;
$('sortInventoryBtn').onclick=()=>{inventory.sort((a,b)=>!a?1:!b?-1:a.id.localeCompare(b.id));renderInventory();renderHotbar();saveWorld()};

$('commandInput').addEventListener('keydown',e=>{if(e.key==='Enter'){command(e.target.value);closeCommand()}if(e.key==='Escape')closeCommand()});
document.addEventListener('keydown',e=>{if(e.code==='Escape'){if(commandOpen){closeCommand();return}if(inventoryOpen){if(activeChestKey!==null)closeChest();else closeInventory();return}if(!$('hud').classList.contains('hidden')){paused?resumeGame():pauseGame()}}if(e.code==='KeyF'&&!paused&&!inventoryOpen){let food=selectedStack(),def=food&&itemDefs[food.id];if(def?.kind==='food'&&food.id!=='potion'){consumeItem(food.id,1);hunger=Math.min(20,hunger+(def.food||2));health=Math.min(20,health+1);updateStatusHud();toast('You ate '+def.name);saveWorld()}else toast('Select food first')}
 if(e.code==='KeyE'&&!paused&&!commandOpen){inventoryOpen?closeInventory():openInventory()}if(e.code==='Slash'&&!paused&&!inventoryOpen){e.preventDefault();openCommand()}if(/^Digit[1-9]$/.test(e.code)){selected=+e.code.slice(-1)-1;renderHotbar()}keys[e.code]=true});
document.addEventListener('keyup',e=>keys[e.code]=false);
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer?.domElement&&!paused){player.yaw-=e.movementX*.002*sensitivity;player.pitch-=e.movementY*.002*sensitivity;player.pitch=Math.max(-1.5,Math.min(1.5,player.pitch))}});
document.addEventListener('mousedown',e=>{if(document.pointerLockElement!==renderer?.domElement||paused)return;if(e.button===0)hitAction(false);if(e.button===2)hitAction(true)});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('wheel',e=>{if(paused||inventoryOpen)return;selected=(selected+(e.deltaY>0?1:8))%9;renderHotbar()},{passive:true});
$('mobileJump').onclick=()=>{if(gameMode==='creative')moveTouch.up=true;else keys.Space=true;setTimeout(()=>{moveTouch.up=false;keys.Space=false},400)};
$('mobileBreak').onclick=()=>hitAction(false);$('mobilePlace').onclick=()=>hitAction(true);
document.querySelectorAll('[data-move]').forEach(b=>{let k=b.dataset.move;b.addEventListener('touchstart',e=>{e.preventDefault();moveTouch[k]=true});['touchend','touchcancel'].forEach(ev=>b.addEventListener(ev,()=>moveTouch[k]=false))});
let touchX=null,touchY=null;rendererTouchSetup();
function rendererTouchSetup(){let el=$('game');el.addEventListener('touchstart',e=>{if(e.target.closest('button'))return;if(e.touches.length===1){touchX=e.touches[0].clientX;touchY=e.touches[0].clientY}},{passive:true});el.addEventListener('touchmove',e=>{if(touchX===null||paused||inventoryOpen)return;let t=e.touches[0],dx=t.clientX-touchX,dy=t.clientY-touchY;player.yaw-=dx*.006*sensitivity;player.pitch=Math.max(-1.5,Math.min(1.5,player.pitch-dy*.006*sensitivity));touchX=t.clientX;touchY=t.clientY},{passive:true});el.addEventListener('touchend',()=>{touchX=touchY=null})}
window.addEventListener('beforeunload',saveWorld);
settingsLoad();renderHotbar();showScreen('mainMenu');
const backupRow=document.createElement('div');backupRow.className='backup-row';backupRow.innerHTML='<button id="exportWorldBtn">Export World</button><button id="importWorldBtn">Import World</button><input id="importWorldFile" type="file" accept=".json,application/json" hidden>';document.querySelector('.menu-card')?.appendChild(backupRow);$('exportWorldBtn').onclick=exportWorld;$('importWorldBtn').onclick=()=>$('importWorldFile').click();$('importWorldFile').onchange=e=>{if(e.target.files[0])importWorldFile(e.target.files[0])};

function exportWorld(){const data=localStorage.getItem('gptcraft-save');if(!data){toast('No saved world yet');return}const blob=new Blob([data],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(worldName||'gptcraft-world').replace(/[^a-z0-9-_]/gi,'_')+'.json';a.click();URL.revokeObjectURL(url);toast('World backup exported')}
function importWorldFile(file){const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);if(!data.data||typeof data.data!=='object')throw new Error('Invalid save');localStorage.setItem('gptcraft-save',JSON.stringify(data));toast('World imported — reload to play it')}catch{toast('That file is not a valid GPTCRAFT world')}};reader.readAsText(file)}
