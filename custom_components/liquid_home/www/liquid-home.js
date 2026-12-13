/* Liquid Home – Glas-Dashboard für Home Assistant (ohne Build-Schritt) */
const DEF={favorites:[],accent:'#7aa7ff',blur:28,radius:26,columns:0,clock24:true,seconds:false,orbs:true,
 alarmEntity:'',weatherEntity:'',ninaPattern:'nina',name:'',
 tabs:{home:true,rooms:true,heat:true,sec:true},chips:{heat:true,lights:true,alarm:true,open:true,locks:true}};
const TABS=[{k:'home',i:'mdi:home-variant',l:'Start'},{k:'rooms',i:'mdi:floor-plan',l:'Räume'},{k:'heat',i:'mdi:radiator',l:'Heizung'},{k:'sec',i:'mdi:shield-home',l:'Sicherheit'}];
const DI={light:'mdi:lightbulb',switch:'mdi:toggle-switch-variant',climate:'mdi:thermostat',cover:'mdi:window-shutter',lock:'mdi:lock',fan:'mdi:fan',camera:'mdi:cctv',media_player:'mdi:speaker',sensor:'mdi:eye',binary_sensor:'mdi:radiobox-blank',alarm_control_panel:'mdi:shield-home',weather:'mdi:weather-partly-cloudy',scene:'mdi:palette',script:'mdi:script-text',vacuum:'mdi:robot-vacuum',input_boolean:'mdi:toggle-switch-variant',button:'mdi:gesture-tap-button'};
const CI={temperature:'mdi:thermometer',humidity:'mdi:water-percent',door:'mdi:door-closed',window:'mdi:window-closed',garage_door:'mdi:garage',opening:'mdi:door-open',smoke:'mdi:smoke-detector-variant',gas:'mdi:gas-cylinder',carbon_monoxide:'mdi:molecule-co',moisture:'mdi:water-alert',motion:'mdi:motion-sensor',power:'mdi:flash',battery:'mdi:battery',illuminance:'mdi:brightness-5',co2:'mdi:molecule-co2',pressure:'mdi:gauge',tamper:'mdi:shield-alert',heat:'mdi:fire-alert',safety:'mdi:alert-circle'};
const WI={sunny:'mdi:weather-sunny','clear-night':'mdi:weather-night',cloudy:'mdi:weather-cloudy',partlycloudy:'mdi:weather-partly-cloudy',rainy:'mdi:weather-rainy',pouring:'mdi:weather-pouring',snowy:'mdi:weather-snowy',fog:'mdi:weather-fog',windy:'mdi:weather-windy',lightning:'mdi:weather-lightning','lightning-rainy':'mdi:weather-lightning-rainy',hail:'mdi:weather-hail'};
const WT={sunny:'Sonnig','clear-night':'Klar',cloudy:'Bewölkt',partlycloudy:'Teils bewölkt',rainy:'Regen',pouring:'Starkregen',snowy:'Schnee',fog:'Nebel',windy:'Windig',lightning:'Gewitter','lightning-rainy':'Gewitter mit Regen',hail:'Hagel'};
const AL={disarmed:'Unscharf',armed_home:'Intern scharf',armed_away:'Extern scharf',armed_night:'Nachtmodus',armed_vacation:'Urlaub',arming:'Wird scharf…',pending:'Wartet…',disarming:'Wird entschärft…',triggered:'ALARM',unavailable:'Nicht erreichbar'};
const OPEN_DC=['door','window','garage_door','opening'];
const SAFE_DC=['smoke','gas','carbon_monoxide','moisture','heat','safety','tamper'];
const RED_DC=['smoke','gas','carbon_monoxide','heat','safety'];
const ON_ST=['on','open','opening','playing','heat','cool','heat_cool','auto','unlocked','armed_home','armed_away','armed_night','triggered','cleaning'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dom=id=>id.split('.')[0];
const fmt=(n,d=1)=>Number(n).toLocaleString('de-DE',{maximumFractionDigits:d});
const ic=i=>`<ha-icon icon="${i}"></ha-icon>`;

const CSS=`
:host{display:block;height:100%;min-height:100vh;position:relative;overflow:hidden;color:#fff;--acc:#7aa7ff;--blur:28px;--r:26px;--cols:repeat(auto-fill,minmax(160px,1fr));
 font-family:-apple-system,"SF Pro Rounded","SF Pro Display",system-ui,"Inter",sans-serif;-webkit-font-smoothing:antialiased;background:#070b16}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;text-align:left;padding:0}
.bg{position:absolute;inset:0;overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#14203f,#070b16 70%)}
.bg i{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;animation:drift 38s ease-in-out infinite alternate}
.bg i:nth-child(1){width:46vmax;height:46vmax;left:-12vmax;top:-10vmax;background:var(--acc)}
.bg i:nth-child(2){width:38vmax;height:38vmax;right:-10vmax;top:18vh;background:#b36bff;animation-duration:46s}
.bg i:nth-child(3){width:34vmax;height:34vmax;left:20vw;bottom:-16vmax;background:#2fd1c5;animation-duration:52s}
.noorb .bg i{display:none}
@keyframes drift{to{transform:translate(8vmax,6vmax) scale(1.15)}}
main{position:absolute;inset:0;overflow-y:auto;padding:max(28px,env(safe-area-inset-top)) clamp(16px,3vw,40px) 140px;scrollbar-width:none}
main::-webkit-scrollbar{display:none}
.glass{position:relative;background:linear-gradient(135deg,rgba(255,255,255,.17),rgba(255,255,255,.05));
 backdrop-filter:blur(var(--blur)) saturate(190%) brightness(1.08);-webkit-backdrop-filter:blur(var(--blur)) saturate(190%) brightness(1.08);
 border:1px solid rgba(255,255,255,.18);border-radius:var(--r);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 1px rgba(255,255,255,.08),0 14px 40px rgba(0,0,0,.28)}
.glass::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(110% 70% at 0% 0%,rgba(255,255,255,.26),transparent 50%);mix-blend-mode:soft-light}
.press{transition:transform .35s cubic-bezier(.2,1.3,.4,1),background .3s}.press:active{transform:scale(.95)}
h1{font-size:15px;font-weight:600;margin:0;opacity:.75;letter-spacing:.01em}
h2{font-size:22px;font-weight:700;margin:30px 4px 14px;letter-spacing:-.01em}
.hero{display:grid;grid-template-columns:1fr auto;gap:20px;align-items:end;margin-bottom:22px}
.clock{font-size:clamp(76px,13vw,150px);font-weight:200;letter-spacing:-.04em;line-height:.95;font-variant-numeric:tabular-nums}
.date{font-size:20px;opacity:.8;margin-top:6px}
.wx{padding:18px 22px;display:flex;gap:16px;align-items:center;min-width:230px}
.wx ha-icon{--mdc-icon-size:54px;color:#ffe08a}.wx b{font-size:38px;font-weight:300;display:block;line-height:1}.wx span{opacity:.75;font-size:14px}
.chips{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:6px}
.chip{padding:14px 16px;display:flex;gap:12px;align-items:center;min-height:72px}
.chip ha-icon{--mdc-icon-size:28px;flex:none}.chip b{display:block;font-size:16px;font-weight:600}.chip span{font-size:13px;opacity:.75}
.chip.ok{background:linear-gradient(135deg,rgba(60,220,140,.35),rgba(255,255,255,.05))}
.chip.acc{background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 55%,transparent),rgba(255,255,255,.06))}
.chip.warn{background:linear-gradient(135deg,rgba(255,190,50,.45),rgba(255,255,255,.05))}
.chip.bad{background:linear-gradient(135deg,rgba(255,70,70,.55),rgba(255,255,255,.05));animation:pulse 1.6s infinite}
@keyframes pulse{50%{box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 0 0 6px rgba(255,70,70,.25),0 14px 40px rgba(0,0,0,.28)}}
.grid{display:grid;grid-template-columns:var(--cols);gap:12px}
.tile{padding:14px;min-height:112px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.tile>ha-icon{--mdc-icon-size:30px;opacity:.9}.tile b{font-size:15px;font-weight:600;display:block;margin-top:8px;line-height:1.2}.tile span{font-size:13px;opacity:.7}
.tile.on{background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 60%,transparent),rgba(255,255,255,.09))}.tile.on>ha-icon{color:#fff;filter:drop-shadow(0 0 10px var(--acc))}
.more{position:absolute;right:8px;top:8px;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;opacity:.6}
.empty{padding:26px;text-align:center;opacity:.85;grid-column:1/-1}
.dock{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:4px;padding:6px;border-radius:999px;z-index:5}
.dock button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 20px;border-radius:999px;font-size:11px;font-weight:600;opacity:.75;transition:all .4s cubic-bezier(.2,1.3,.4,1)}
.dock button ha-icon{--mdc-icon-size:24px}
.dock button.a{opacity:1;background:rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.5)}
.dock .gear{padding:9px 14px}
.pills{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.pill{padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.12);font-size:14px;font-weight:600;border:1px solid rgba(255,255,255,.14)}
.pill.a{background:var(--acc);color:#0a1020;border-color:transparent}
.layer{position:fixed;inset:0;z-index:20;display:none}.layer.show{display:block}
.back{position:absolute;inset:0;background:rgba(5,8,18,.5);backdrop-filter:blur(10px);animation:fade .3s}
.sheet{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:88vh;display:flex;flex-direction:column;animation:pop .45s cubic-bezier(.2,1.2,.35,1);--r:34px;background:linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,.07))}
.sheet.wide{width:min(900px,96vw)}
@keyframes pop{from{opacity:0;transform:translate(-50%,-46%) scale(.9)}}@keyframes fade{from{opacity:0}}
.sheet header{display:flex;align-items:center;gap:10px;padding:18px 18px 6px}.sheet header div{flex:1;min-width:0}
.sheet header b{font-size:20px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sheet header span{font-size:13px;opacity:.7}
.x{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.15);display:grid;place-items:center;flex:none}
.body{overflow-y:auto;padding:8px 18px 20px;scrollbar-width:none}
.big{font-size:64px;font-weight:200;text-align:center;margin:6px 0;letter-spacing:-.03em}
.row{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid rgba(255,255,255,.08)}.row:last-child{border:0}
.row>ha-icon{--mdc-icon-size:24px;opacity:.85;flex:none}.row div{flex:1;min-width:0}.row b{display:block;font-size:15px;font-weight:600}.row span{font-size:13px;opacity:.7}
.round{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center;flex:none}
.round.a{background:var(--acc);color:#0a1020}
.step{display:flex;align-items:center;justify-content:center;gap:22px;margin:6px 0 10px}.step .round{width:54px;height:54px}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:34px;border-radius:17px;background:rgba(255,255,255,.14);outline:0;margin:6px 0;overflow:hidden}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;border-radius:50%;background:#fff;box-shadow:-600px 0 0 590px color-mix(in srgb,var(--acc) 80%,transparent)}
.lab{display:flex;justify-content:space-between;font-size:13px;opacity:.75;margin-top:14px}
.sec{font-size:13px;font-weight:600;opacity:.65;margin:18px 4px 6px}
.cam{overflow:hidden;aspect-ratio:16/10;padding:0}.cam img{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit}
.cam span{position:absolute;left:12px;bottom:10px;font-size:13px;font-weight:600;text-shadow:0 1px 6px #000}
.camgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.alarm{padding:22px;display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center}
.alarm ha-icon{--mdc-icon-size:64px}.alarm b{font-size:30px;font-weight:600}
.alarm.ok{background:linear-gradient(135deg,rgba(60,220,140,.4),rgba(255,255,255,.05))}.alarm.acc{background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 55%,transparent),rgba(255,255,255,.05))}.alarm.bad{background:linear-gradient(135deg,rgba(255,60,60,.6),rgba(255,255,255,.05));animation:pulse 1.4s infinite}
.keys{display:grid;grid-template-columns:repeat(3,76px);gap:12px;justify-content:center;margin:10px 0}.keys .round{width:76px;height:76px;font-size:26px;font-weight:300}
.alwrap{position:fixed;inset:0;z-index:40;display:grid;place-items:center;background:rgba(0,0,0,.55);backdrop-filter:blur(16px);animation:fade .3s}
.alcard{width:min(680px,94vw);padding:34px;text-align:center;--r:40px}
.alcard.red{background:linear-gradient(135deg,rgba(255,50,50,.75),rgba(120,0,20,.55));animation:pulse 1.2s infinite}
.alcard.yellow{background:linear-gradient(135deg,rgba(255,200,40,.75),rgba(150,90,0,.5));color:#201400}
.alcard ha-icon{--mdc-icon-size:92px}.alcard h3{font-size:34px;margin:10px 0 6px;font-weight:700}.alcard p{font-size:18px;margin:6px 0 20px;opacity:.92}
.alcard .pill{background:rgba(255,255,255,.28);font-size:17px;padding:13px 26px;margin:4px}
.sw{position:relative;width:52px;height:32px;border-radius:16px;background:rgba(255,255,255,.2);flex:none;transition:.3s}
.sw::after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:.35s cubic-bezier(.2,1.3,.4,1)}
.sw.on{background:var(--acc)}.sw.on::after{left:23px}
input[type=text],select,input[type=search]{width:100%;padding:12px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.1);color:#fff;font:inherit;outline:0}
select option{color:#000}
.sws{display:flex;gap:10px;flex-wrap:wrap}.sws button{width:36px;height:36px;border-radius:50%;border:2px solid rgba(255,255,255,.5)}
@media(max-width:700px){.hero{grid-template-columns:1fr}.dock button{padding:9px 13px}.sheet{top:auto;bottom:10px;transform:translateX(-50%);animation:up .45s cubic-bezier(.2,1.1,.35,1)}@keyframes up{from{transform:translate(-50%,40px);opacity:0}}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

class LiquidHome extends HTMLElement{
 constructor(){super();this.sr=this.attachShadow({mode:'open'});this._tab='home';this._server={};this._local={};this._cfg={...DEF};
  this._stack=[];this._used=new Set();this._snap={};this._dismissed=new Set();this._scope='local';this._cams={};this._allT=21;this._fq='';this._ready=false}
 set hass(h){const first=!this._hass;this._hass=h;if(first)this._init();else this._tick()}
 set narrow(v){}set panel(v){}set route(v){}
 async _init(){
  try{this._local=JSON.parse(localStorage.getItem('lh_local')||'{}')}catch(e){}
  try{this._server=await this._hass.callWS({type:'liquid_home/get_config'})||{}}catch(e){}
  this._merge();
  this.sr.innerHTML=`<style>${CSS}</style><div class="bg"><i></i><i></i><i></i></div><main id="view"></main><nav class="dock glass" id="dock"></nav><div class="layer" id="layer"></div><div id="alerts"></div>`;
  const sr=this.sr;
  sr.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(t)this._act(t.dataset.act,t.dataset)});
  sr.addEventListener('change',e=>{const t=e.target;if(t.dataset.sl)this._slider(t);else if(t.dataset.set!==undefined)this._setFrom(t)});
  sr.addEventListener('input',e=>{const t=e.target;if(t.dataset.sl){const o=t.parentElement.querySelector('.val');if(o)o.textContent=t.value+(t.dataset.u||'')}else if(t.dataset.fs!==undefined){this._fq=t.value;this._fres()}});
  sr.addEventListener('pointerdown',e=>{if(e.target.matches('input[type=range]'))this._busy=true});
  addEventListener('pointerup',()=>{if(this._busy){this._busy=false;this._render()}});
  this._ready=true;this._render();
  setInterval(()=>this._clock(),1000);
 }
 _merge(){const m={...DEF,...this._server,...this._local};m.tabs={...DEF.tabs,...this._server.tabs,...this._local.tabs};m.chips={...DEF.chips,...this._server.chips,...this._local.chips};this._cfg=m;
  this.style.setProperty('--acc',m.accent);this.style.setProperty('--blur',m.blur+'px');this.style.setProperty('--r',m.radius+'px');
  this.style.setProperty('--cols',m.columns?`repeat(${m.columns},1fr)`:'repeat(auto-fill,minmax(160px,1fr))');
  this.classList.toggle('noorb',!m.orbs)}
 _tick(){if(!this._ready||this._busy)return;let ch=false;for(const id of this._used){if(this._hass.states[id]!==this._snap[id]){ch=true;break}}
  if(!ch&&this._alertSig!==this._alertKey())ch=true;
  if(ch&&!this._tm)this._tm=setTimeout(()=>{this._tm=null;this._render()},350)}
 /* ---------- helpers ---------- */
 _s(id){this._used.add(id);return this._hass.states[id]}
 _ids(d){return this._idx[d]||[]}
 _n(s){return s.attributes.friendly_name||s.entity_id}
 _dc(s){return s.attributes.device_class}
 _icon(s){const a=s.attributes;if(a.icon)return a.icon;const d=dom(s.entity_id),c=a.device_class;
  if(d==='binary_sensor'||d==='sensor'){if(c==='door')return s.state==='on'?'mdi:door-open':'mdi:door-closed';if(c==='window')return s.state==='on'?'mdi:window-open':'mdi:window-closed';if(CI[c])return CI[c]}
  if(d==='lock')return s.state==='locked'?'mdi:lock':'mdi:lock-open';if(d==='light'&&s.state==='off')return 'mdi:lightbulb-outline';return DI[d]||'mdi:circle-outline'}
 _on(s){return dom(s.entity_id)!=='sensor'&&ON_ST.includes(s.state)}
 _txt(s){const a=s.attributes,d=dom(s.entity_id);if(['unavailable','unknown'].includes(s.state))return 'Nicht verfügbar';
  if(d==='climate')return `${a.current_temperature!=null?fmt(a.current_temperature)+'°':'–'}${s.state!=='off'&&a.temperature!=null?' → '+fmt(a.temperature)+'°':' · Aus'}`;
  if(d==='light')return s.state==='on'?(a.brightness!=null?Math.round(a.brightness/2.55)+' %':'An'):'Aus';
  if(d==='cover')return a.current_position!=null?a.current_position+' %':({open:'Offen',closed:'Zu'}[s.state]||s.state);
  if(d==='alarm_control_panel')return AL[s.state]||s.state;
  if(d==='sensor')return `${s.state}${a.unit_of_measurement?' '+a.unit_of_measurement:''}`;
  if(d==='binary_sensor'){const c=a.device_class,on=s.state==='on';if(OPEN_DC.includes(c))return on?'Offen':'Geschlossen';if(c==='motion')return on?'Bewegung':'Ruhig';return on?'Aktiv':'OK'}
  if(d==='lock')return s.state==='locked'?'Verriegelt':'Offen';
  if(this._hass.formatEntityState){try{return this._hass.formatEntityState(s)}catch(e){}}
  return s.state==='on'?'An':s.state==='off'?'Aus':s.state}
 _call(d,s,data){this._hass.callService(d,s,data)}
 _fav(id){return this._cfg.favorites.includes(id)}
 _alarmId(){const c=this._cfg.alarmEntity;if(c&&this._hass.states[c])return c;const l=this._lupus().find(i=>dom(i)==='alarm_control_panel');return l||this._ids('alarm_control_panel')[0]}
 _lupus(){const E=this._hass.entities||{};return Object.keys(this._hass.states).filter(i=>(E[i]&&E[i].platform==='lupusec')||i.includes('lupus'))}
 _weatherId(){const c=this._cfg.weatherEntity;return c&&this._hass.states[c]?c:this._ids('weather')[0]}
 _roomMap(){if(this._rm)return this._rm;const H=this._hass,m={};for(const id in (H.entities||{})){const e=H.entities[id];if(e.hidden||e.entity_category)continue;const a=e.area_id||(H.devices&&H.devices[e.device_id]||{}).area_id;if(a&&H.states[id])(m[a]=m[a]||[]).push(id)}return this._rm=m}
 /* ---------- Rendering ---------- */
 _render(){if(!this._ready)return;const H=this._hass;this._used=new Set();this._rm=null;this._idx={};
  for(const id in H.states){(this._idx[dom(id)]=this._idx[dom(id)]||[]).push(id)}
  const avail=TABS.filter(t=>this._cfg.tabs[t.k]);if(!avail.find(t=>t.k===this._tab))this._tab=(avail[0]||TABS[0]).k;
  const v=this.sr.getElementById('view'),top=v.scrollTop;v.innerHTML=this['_v_'+this._tab]();v.scrollTop=top;
  if(this._tab!=='sec'){for(const k in this._cams)this._cams[k].src='';}
  v.querySelectorAll('img[data-cam]').forEach(n=>{const o=this._cams[n.dataset.cam];if(o&&o.getAttribute('src')===n.getAttribute('src'))n.replaceWith(o);else this._cams[n.dataset.cam]=n});
  this.sr.getElementById('dock').innerHTML=avail.map(t=>`<button class="press ${t.k===this._tab?'a':''}" data-act="tab" data-v="${t.k}">${ic(t.i)}${t.l}</button>`).join('')+`<button class="gear press" data-act="open_settings">${ic('mdi:tune-variant')}</button>`;
  this._renderLayer();this._renderAlerts();this._clock();
  this._snap={};for(const id of this._used)this._snap[id]=H.states[id]}
 _clock(){const el=this.sr.getElementById('clk');if(!el)return;const d=new Date(),c=this._cfg;
  el.textContent=d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit',second:c.seconds?'2-digit':undefined,hour12:!c.clock24});
  const dt=this.sr.getElementById('dt');if(dt)dt.textContent=d.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}
 _tile(id){const s=this._s(id);if(!s)return '';const d=dom(id),act=['sensor','binary_sensor','camera','alarm_control_panel','climate','weather'].includes(d)?'open':'toggle';
  return `<div class="tile glass press ${this._on(s)?'on':''}" data-act="${act}" data-e="${id}">${ic(this._icon(s))}<div><b>${esc(this._n(s))}</b><span>${esc(this._txt(s))}</span></div><button class="more" data-act="open" data-e="${id}">${ic('mdi:dots-horizontal')}</button></div>`}
 _chip(cls,icon,t,sub,act){return `<button class="chip glass press ${cls}" ${act}>${ic(icon)}<div><b>${esc(t)}</b><span>${esc(sub)}</span></div></button>`}
 _openings(){return this._ids('binary_sensor').map(i=>this._s(i)).filter(s=>OPEN_DC.includes(this._dc(s)))}
 _v_home(){const c=this._cfg,H=this._hass,w=this._weatherId(),ws=w&&this._s(w);
  const hr=new Date().getHours(),g=hr<5?'Gute Nacht':hr<11?'Guten Morgen':hr<17?'Guten Tag':'Guten Abend';
  const cl=this._ids('climate').map(i=>this._s(i)),heating=cl.filter(s=>s.attributes.hvac_action==='heating').length;
  const temps=cl.map(s=>s.attributes.current_temperature).filter(x=>x!=null),avg=temps.length?temps.reduce((a,b)=>a+b,0)/temps.length:null;
  const lon=this._ids('light').filter(i=>this._s(i).state==='on').length;
  const op=this._openings().filter(s=>s.state==='on'),lk=this._ids('lock').filter(i=>this._s(i).state!=='locked').length;
  const al=this._alarmId(),as=al&&this._s(al);let chips='';
  if(c.chips.alarm&&as){const st=as.state;chips+=this._chip(st==='triggered'?'bad':st==='disarmed'?'ok':'acc',st==='disarmed'?'mdi:shield-off':'mdi:shield-lock','Alarmanlage',AL[st]||st,`data-act="open" data-e="${al}"`)}
  if(c.chips.heat&&cl.length)chips+=this._chip(heating?'warn':'',heating?'mdi:radiator':'mdi:radiator-disabled','Heizung',`${heating} heizen${avg!=null?' · Ø '+fmt(avg)+'°':''}`,'data-act="list" data-v="heat"');
  if(c.chips.lights)chips+=this._chip(lon?'acc':'','mdi:lightbulb-group','Lichter',lon?`${lon} an`:'Alle aus','data-act="list" data-v="lights"');
  if(c.chips.open)chips+=this._chip(op.length?'warn':'ok','mdi:door-open','Fenster & Türen',op.length?`${op.length} offen`:'Alles geschlossen','data-act="list" data-v="open"');
  if(c.chips.locks&&this._ids('lock').length)chips+=this._chip(lk?'warn':'ok','mdi:lock','Schlösser',lk?`${lk} offen`:'Alle verriegelt','data-act="list" data-v="locks"');
  const favs=c.favorites.filter(i=>H.states[i]).map(i=>this._tile(i)).join('');
  return `<div class="hero"><div><h1>${g}${(c.name||H.user?.name)?', '+esc(c.name||H.user.name):''}</h1><div class="clock" id="clk"></div><div class="date" id="dt"></div></div>
  ${ws?`<div class="wx glass press" data-act="open" data-e="${w}">${ic(WI[ws.state]||'mdi:weather-cloudy')}<div><b>${ws.attributes.temperature!=null?fmt(ws.attributes.temperature)+'°':'–'}</b><span>${WT[ws.state]||ws.state}${ws.attributes.humidity!=null?' · '+Math.round(ws.attributes.humidity)+' %':''}</span></div></div>`:''}</div>
  <div class="chips">${chips}</div><h2>Favoriten</h2>
  <div class="grid">${favs||`<div class="empty glass">Noch keine Favoriten.<br><br><button class="pill a" data-act="open_settings">Favoriten wählen</button></div>`}</div>`}
 _v_rooms(){const H=this._hass,rm=this._roomMap(),hid=this._cfg.hiddenAreas||[];
  const areas=Object.values(H.areas||{}).filter(a=>rm[a.area_id]&&!hid.includes(a.area_id)).sort((a,b)=>a.name.localeCompare(b.name));
  const cards=areas.map(a=>{const ids=rm[a.area_id].map(i=>this._s(i)),t=ids.find(s=>dom(s.entity_id)==='sensor'&&this._dc(s)==='temperature'),h=ids.find(s=>dom(s.entity_id)==='sensor'&&this._dc(s)==='humidity'),l=ids.filter(s=>dom(s.entity_id)==='light'&&s.state==='on').length;
   return `<div class="tile glass press ${l?'on':''}" data-act="room" data-v="${a.area_id}" style="min-height:140px">${ic(a.icon||'mdi:door')}<div><b>${esc(a.name)}</b><span>${t?fmt(t.state)+'°':''}${t&&h?' · ':''}${h?Math.round(h.state)+' %':''}${!t&&!h?ids.length+' Geräte':''}${l?' · '+l+' Licht':''}</span></div></div>`}).join('');
  return `<h2 style="margin-top:6px">Räume</h2><div class="grid">${cards||'<div class="empty glass">Keine Räume mit Geräten gefunden. Weise deinen Geräten in Home Assistant Bereiche zu.</div>'}</div>`}
 _climCard(id){const s=this._s(id),a=s.attributes,st=a.target_temp_step||0.5;
  return `<div class="glass" style="padding:16px"><div class="row" style="border:0;padding:0 0 6px">${ic('mdi:radiator')}<div><b>${esc(this._n(s))}</b><span>${a.current_temperature!=null?'Ist '+fmt(a.current_temperature)+'°':''} · ${a.hvac_action==='heating'?'heizt':s.state==='off'?'aus':'bereit'}</span></div>
  ${a.temperature!=null?`<button class="round press" data-act="tstep" data-e="${id}" data-d="${-st}">${ic('mdi:minus')}</button><b style="font-size:24px;font-weight:300;min-width:56px;text-align:center">${fmt(a.temperature)}°</b><button class="round press" data-act="tstep" data-e="${id}" data-d="${st}">${ic('mdi:plus')}</button>`:''}</div>
  <div class="pills">${(a.hvac_modes||[]).map(m=>`<button class="pill press ${s.state===m?'a':''}" data-act="hv" data-e="${id}" data-v="${m}">${this._mode(m)}</button>`).join('')}</div>
  ${a.preset_modes&&a.preset_modes.length?`<div class="pills">${a.preset_modes.map(m=>`<button class="pill press ${a.preset_mode===m?'a':''}" data-act="pre" data-e="${id}" data-v="${m}">${esc(m)}</button>`).join('')}</div>`:''}</div>`}
 _mode(m){return {heat:'Heizen',off:'Aus',auto:'Auto',cool:'Kühlen',heat_cool:'Heizen/Kühlen',dry:'Trocknen',fan_only:'Lüfter'}[m]||m}
 _v_heat(){const ids=this._ids('climate'),ss=ids.map(i=>this._s(i)),modes=[...new Set(ss.flatMap(s=>s.attributes.hvac_modes||[]))],pre=[...new Set(ss.flatMap(s=>s.attributes.preset_modes||[]))];
  return `<h2 style="margin-top:6px">Heizung</h2><div class="glass" style="padding:18px;margin-bottom:14px"><div class="row" style="border:0;padding:0">${ic('mdi:home-thermometer')}<div><b>Alle Heizungen</b><span>${ids.length} Geräte</span></div>
  <button class="round press" data-act="allt" data-d="-0.5">${ic('mdi:minus')}</button><b style="font-size:26px;font-weight:300;min-width:60px;text-align:center">${fmt(this._allT)}°</b><button class="round press" data-act="allt" data-d="0.5">${ic('mdi:plus')}</button><button class="pill a press" data-act="allapply">Setzen</button></div>
  <div class="pills">${modes.map(m=>`<button class="pill press" data-act="allmode" data-v="${m}">Alle: ${this._mode(m)}</button>`).join('')}</div>
  ${pre.length?`<div class="pills">${pre.map(m=>`<button class="pill press" data-act="allpre" data-v="${esc(m)}">Alle: ${esc(m)}</button>`).join('')}</div>`:''}</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(310px,1fr))">${ids.map(i=>this._climCard(i)).join('')||'<div class="empty glass">Keine Heizungen gefunden.</div>'}</div>`}
 _v_sec(){const H=this._hass,al=this._alarmId(),as=al&&this._s(al),lup=this._lupus();
  const bs=this._ids('binary_sensor').map(i=>this._s(i)),op=bs.filter(s=>OPEN_DC.includes(this._dc(s))),sf=bs.filter(s=>SAFE_DC.includes(this._dc(s)));
  const known=new Set([al,...op.map(s=>s.entity_id),...sf.map(s=>s.entity_id)]);
  const rest=lup.filter(i=>!known.has(i)&&dom(i)!=='camera'&&!['update','button'].includes(dom(i)));
  const cams=this._ids('camera');let hero='';
  if(as){const st=as.state,f=as.attributes.supported_features||0,cls=st==='triggered'?'bad':st==='disarmed'?'ok':'acc';
   const b=(m,l,on)=>`<button class="pill press ${on?'a':''}" data-act="arm" data-e="${al}" data-m="${m}">${l}</button>`;
   hero=`<div class="alarm glass ${cls}">${ic(st==='disarmed'?'mdi:shield-off':st==='triggered'?'mdi:shield-alert':'mdi:shield-lock')}<b>${AL[st]||st}</b><div class="pills" style="justify-content:center">${b('alarm_disarm','Unscharf',st==='disarmed')}${f&1?b('alarm_arm_home','Intern',st==='armed_home'):''}${f&2?b('alarm_arm_away','Extern',st==='armed_away'):''}${f&4?b('alarm_arm_night','Nacht',st==='armed_night'):''}</div></div>`}
  const opn=op.filter(s=>s.state==='on').length;
  return `<h2 style="margin-top:6px">Sicherheit</h2>${hero||'<div class="empty glass">Keine Alarmanlage gefunden. Wähle sie in den Einstellungen aus.</div>'}
  <h2>Fenster & Türen <span style="opacity:.6;font-weight:500;font-size:16px">${opn?opn+' offen':'alles zu'}</span></h2><div class="grid">${op.map(s=>this._tile(s.entity_id)).join('')||'<div class="empty glass">Keine Tür-/Fenstersensoren.</div>'}</div>
  ${sf.length?`<h2>Melder</h2><div class="grid">${sf.map(s=>this._tile(s.entity_id)).join('')}</div>`:''}
  ${rest.length?`<h2>Weitere Lupus-Geräte</h2><div class="grid">${rest.map(i=>this._tile(i)).join('')}</div>`:''}
  ${cams.length?`<h2>Kameras</h2><div class="camgrid">${cams.map(i=>this._cam(i)).join('')}</div>`:''}`}
 _cam(id,big){const s=this._s(id);if(!s)return '';const t=s.attributes.access_token;return `<div class="cam glass press" ${big?'':`data-act="open" data-e="${id}"`}><img data-cam="${big?'x'+id:id}" src="/api/camera_proxy_stream/${id}?token=${t}"><span>${esc(this._n(s))}</span></div>`}
 /* ---------- Alerts ---------- */
 _alertList(){const out=[],H=this._hass,pat=(this._cfg.ninaPattern||'').toLowerCase();
  for(const id in H.states){const d=dom(id);if(d!=='binary_sensor'&&d!=='alarm_control_panel')continue;const s=H.states[id],a=s.attributes,c=a.device_class,isN=pat&&d==='binary_sensor'&&id.toLowerCase().includes(pat)&&a.headline!==undefined;
   if(!(isN||SAFE_DC.includes(c)||d==='alarm_control_panel'))continue;this._used.add(id);
   if(d==='alarm_control_panel'){if(s.state==='triggered')out.push({id,lvl:'red',icon:'mdi:shield-alert',t:'ALARM ausgelöst',m:a.friendly_name||'Alarmanlage',k:id+s.last_changed});continue}
   if(s.state!=='on')continue;
   if(isN){const sv=String(a.severity||'').toLowerCase(),r=['extreme','severe'].includes(sv);out.push({id,lvl:r?'red':'yellow',icon:'mdi:alert-octagon',t:a.headline||'NINA-Warnung',m:(a.description||a.sender||'').toString().slice(0,320),x:a.recommended_actions,k:id+s.last_changed});continue}
   out.push({id,lvl:RED_DC.includes(c)?'red':'yellow',icon:CI[c]||'mdi:alert',t:({smoke:'Rauch erkannt',gas:'Gas erkannt',carbon_monoxide:'Kohlenmonoxid erkannt',moisture:'Wasser erkannt',heat:'Hitze erkannt',safety:'Gefahr erkannt',tamper:'Sabotage erkannt'})[c]||'Warnung',m:a.friendly_name||id,k:id+s.last_changed})}
  return out.filter(a=>!this._dismissed.has(a.k)).sort((a,b)=>(a.lvl==='red'?0:1)-(b.lvl==='red'?0:1))}
 _alertKey(){return this._alertList().map(a=>a.k).join('|')}
 _renderAlerts(){const l=this._alertList();this._alertSig=l.map(a=>a.k).join('|');const el=this.sr.getElementById('alerts');if(!l.length){el.innerHTML='';return}
  const a=l[0];el.innerHTML=`<div class="alwrap"><div class="alcard glass ${a.lvl}">${ic(a.icon)}<h3>${esc(a.t)}</h3><p>${esc(a.m)}</p>${a.x?`<p><b>${esc(a.x)}</b></p>`:''}${l.length>1?`<p>+ ${l.length-1} weitere Warnung${l.length>2?'en':''}</p>`:''}<button class="pill press" data-act="dismiss" data-k="${esc(a.k)}">Verstanden</button></div></div>`}
 /* ---------- Dialoge ---------- */
 _renderLayer(){const L=this.sr.getElementById('layer'),t=this._stack[this._stack.length-1];if(!t){L.classList.remove('show');L.innerHTML='';return}
  const old=L.querySelector('.body'),sc=old?old.scrollTop:0,same=old&&this._lk===JSON.stringify({t:t.t,id:t.id,v:t.v});
  const h=this['_d_'+t.t](t);L.classList.add('show');
  if(same){L.querySelector('.body').innerHTML=h.body;L.querySelector('.body').scrollTop=sc;return}
  this._lk=JSON.stringify({t:t.t,id:t.id,v:t.v});
  L.innerHTML=`<div class="back" data-act="close"></div><div class="sheet glass ${h.wide?'wide':''}"><header>${this._stack.length>1?`<button class="x" data-act="pop">${ic('mdi:chevron-left')}</button>`:''}<div><b>${esc(h.title)}</b><span>${esc(h.sub||'')}</span></div>${h.fav?`<button class="x" data-act="fav" data-e="${h.fav}">${ic(this._fav(h.fav)?'mdi:star':'mdi:star-outline')}</button>`:''}<button class="x" data-act="close">${ic('mdi:close')}</button></header><div class="body">${h.body}</div></div>`}
 _push(t){this._stack.push(t);this._force=true;this._render()}
 _row(id){const s=this._s(id);if(!s)return '';const d=dom(id),tg=['light','switch','fan','cover','lock','input_boolean','climate'].includes(d);
  return `<div class="row">${ic(this._icon(s))}<div data-act="open" data-e="${id}" style="cursor:pointer"><b>${esc(this._n(s))}</b><span>${esc(this._txt(s))}</span></div>${tg?`<button class="sw ${this._on(s)?'on':''}" data-act="toggle" data-e="${id}"></button>`:''}</div>`}
 _d_list(t){const v=t.v;let ids=[],title='',head='';
  if(v==='heat'){ids=this._ids('climate');title='Heizungen';head=`<div class="pills"><button class="pill press" data-act="allmode" data-v="off">Alle aus</button><button class="pill a press" data-act="allmode" data-v="heat">Alle heizen</button></div>`}
  if(v==='lights'){ids=this._ids('light').filter(i=>this._s(i).state==='on');title='Lichter an';head=ids.length?`<div class="pills"><button class="pill a press" data-act="lightsoff">Alle ausschalten</button></div>`:'<div class="empty">Alle Lichter sind aus.</div>'}
  if(v==='open'){ids=this._openings().filter(s=>s.state==='on').map(s=>s.entity_id);title='Offene Fenster & Türen';head=ids.length?'':'<div class="empty">Alles geschlossen.</div>'}
  if(v==='locks'){ids=this._ids('lock').filter(i=>this._s(i).state!=='locked');title='Offene Schlösser';head=ids.length?'':'<div class="empty">Alles verriegelt.</div>'}
  return {title,sub:ids.length+' Einträge',body:head+ids.map(i=>this._row(i)).join('')}}
 _d_room(t){const a=this._hass.areas[t.id],ids=(this._roomMap()[t.id]||[]),by={};ids.forEach(i=>{const d=dom(i);(by[d]=by[d]||[]).push(i)});
  const ORD=[['light','Licht'],['switch','Schalter'],['cover','Rollläden'],['climate','Heizung'],['media_player','Medien'],['lock','Schlösser'],['fan','Lüfter'],['camera','Kameras'],['alarm_control_panel','Alarm']];
  let b='';const used=new Set();
  const sens=[...(by.sensor||[]),...(by.binary_sensor||[])].sort((x,y)=>(this._dc(this._s(y))==='temperature')-(this._dc(this._s(x))==='temperature')||(this._dc(this._s(y))==='humidity')-(this._dc(this._s(x))==='humidity'));
  if(sens.length)b+=`<div class="sec">Messwerte & Sensoren</div><div class="glass" style="padding:4px 14px;--r:22px">${sens.map(i=>this._row(i)).join('')}</div>`;
  ORD.forEach(([d,l])=>{if(by[d]){used.add(d);b+=`<div class="sec">${l}</div><div class="glass" style="padding:4px 14px;--r:22px">${by[d].map(i=>this._row(i)).join('')}</div>`}});
  const oth=Object.keys(by).filter(d=>!used.has(d)&&d!=='sensor'&&d!=='binary_sensor').flatMap(d=>by[d]);
  if(oth.length)b+=`<div class="sec">Weitere</div><div class="glass" style="padding:4px 14px;--r:22px">${oth.map(i=>this._row(i)).join('')}</div>`;
  return {title:a?a.name:'Raum',sub:ids.length+' Geräte',body:b||'<div class="empty">Keine Geräte.</div>',wide:true}}
 _d_e(t){const id=t.id,s=this._s(id);if(!s)return {title:id,body:'<div class="empty">Nicht gefunden.</div>'};const d=dom(id),a=s.attributes;let b='';
  const sw=`<div class="row"><div><b>${esc(this._txt(s))}</b></div><button class="sw ${this._on(s)?'on':''}" data-act="toggle" data-e="${id}"></button></div>`;
  if(d==='light'){const m=a.supported_color_modes||[],br=!m.includes('onoff')||m.length>1;
   b+=sw+(br&&s.state==='on'?`<div class="lab"><span>Helligkeit</span><span class="val">${Math.round((a.brightness||0)/2.55)} %</span></div><input type="range" min="1" max="100" value="${Math.round((a.brightness||0)/2.55)}" data-sl="bri" data-e="${id}" data-u=" %">`:'')
   +(s.state==='on'&&a.min_color_temp_kelvin&&(m.includes('color_temp'))?`<div class="lab"><span>Farbtemperatur</span><span class="val">${a.color_temp_kelvin||''} K</span></div><input type="range" min="${a.min_color_temp_kelvin}" max="${a.max_color_temp_kelvin}" value="${a.color_temp_kelvin||a.min_color_temp_kelvin}" data-sl="kel" data-e="${id}" data-u=" K">`:'')}
  else if(d==='climate'){const st=a.target_temp_step||.5;b+=`<div class="big">${a.current_temperature!=null?fmt(a.current_temperature)+'°':'–'}</div><div style="text-align:center;opacity:.7">Aktuell</div>
   ${a.temperature!=null?`<div class="step"><button class="round press" data-act="tstep" data-e="${id}" data-d="${-st}">${ic('mdi:minus')}</button><b style="font-size:40px;font-weight:300">${fmt(a.temperature)}°</b><button class="round press" data-act="tstep" data-e="${id}" data-d="${st}">${ic('mdi:plus')}</button></div>`:''}
   <div class="pills" style="justify-content:center">${(a.hvac_modes||[]).map(m=>`<button class="pill press ${s.state===m?'a':''}" data-act="hv" data-e="${id}" data-v="${m}">${this._mode(m)}</button>`).join('')}</div>
   ${(a.preset_modes||[]).length?`<div class="sec">Modus</div><div class="pills">${a.preset_modes.map(m=>`<button class="pill press ${a.preset_mode===m?'a':''}" data-act="pre" data-e="${id}" data-v="${m}">${esc(m)}</button>`).join('')}</div>`:''}`}
  else if(d==='cover'){b+=`<div class="pills" style="justify-content:center"><button class="pill press" data-act="cov" data-e="${id}" data-v="open_cover">Öffnen</button><button class="pill press" data-act="cov" data-e="${id}" data-v="stop_cover">Stopp</button><button class="pill press" data-act="cov" data-e="${id}" data-v="close_cover">Schließen</button></div>`+(a.current_position!=null?`<div class="lab"><span>Position</span><span class="val">${a.current_position} %</span></div><input type="range" min="0" max="100" value="${a.current_position}" data-sl="pos" data-e="${id}" data-u=" %">`:'')}
  else if(d==='alarm_control_panel'){b+=`<div class="big" style="font-size:40px">${AL[s.state]||s.state}</div>`+this._armBtns(id,s)}
  else if(d==='camera'){b+=this._cam(id,true)}
  else if(d==='media_player'){b+=`<div class="big" style="font-size:28px">${esc(a.media_title||s.state)}</div><div class="step"><button class="round press" data-act="mp" data-e="${id}" data-v="media_previous_track">${ic('mdi:skip-previous')}</button><button class="round a press" data-act="mp" data-e="${id}" data-v="media_play_pause">${ic('mdi:play-pause')}</button><button class="round press" data-act="mp" data-e="${id}" data-v="media_next_track">${ic('mdi:skip-next')}</button></div>`}
  else if(d==='weather'){b+=`<div class="big">${a.temperature!=null?fmt(a.temperature)+'°':'–'}</div><div style="text-align:center;opacity:.8">${WT[s.state]||s.state}</div>`+[['Luftfeuchte',a.humidity!=null?Math.round(a.humidity)+' %':null],['Wind',a.wind_speed!=null?fmt(a.wind_speed)+' '+(a.wind_speed_unit||''):null],['Luftdruck',a.pressure!=null?fmt(a.pressure,0)+' '+(a.pressure_unit||''):null]].filter(x=>x[1]).map(x=>`<div class="row"><div><b>${x[0]}</b></div><span>${x[1]}</span></div>`).join('')}
  else if(['switch','fan','lock','input_boolean'].includes(d)){b+=sw}
  else if(['scene','script','button'].includes(d)){b+=`<div class="pills"><button class="pill a press" data-act="toggle" data-e="${id}">Ausführen</button></div>`}
  else{b+=`<div class="big" style="font-size:48px">${esc(this._txt(s))}</div>`}
  const area=(this._hass.entities[id]||{}).area_id;
  return {title:this._n(s),sub:(area&&this._hass.areas[area]?this._hass.areas[area].name+' · ':'')+id,body:b,fav:id}}
 _armBtns(id,s){const f=s.attributes.supported_features||0,st=s.state,b=(m,l,on)=>`<button class="pill press ${on?'a':''}" data-act="arm" data-e="${id}" data-m="${m}">${l}</button>`;
  return `<div class="pills" style="justify-content:center">${b('alarm_disarm','Unscharf',st==='disarmed')}${f&1?b('alarm_arm_home','Intern',st==='armed_home'):''}${f&2?b('alarm_arm_away','Extern',st==='armed_away'):''}${f&4?b('alarm_arm_night','Nacht',st==='armed_night'):''}</div>`}
 _d_code(t){const k=[1,2,3,4,5,6,7,8,9,'⌫',0,'OK'].map(n=>`<button class="round press ${n==='OK'?'a':''}" data-act="kp" data-v="${n}">${n}</button>`).join('');
  return {title:'Code eingeben',sub:'Alarmanlage',body:`<div class="big" style="letter-spacing:.3em;min-height:76px">${'•'.repeat(t.val.length)}</div><div class="keys">${k}</div>`}}
 _d_settings(){const c=this._cfg,loc=this._scope==='local',sw=(p,l,v)=>`<div class="row"><div><b>${l}</b></div><label><input type="checkbox" data-set="${p}" ${v?'checked':''} style="display:none"><span class="sw ${v?'on':''}" style="display:block"></span></label></div>`;
  const sel=(k,dm)=>`<select data-set="${k}"><option value="">Automatisch</option>${this._ids(dm).map(i=>`<option value="${i}" ${c[k]===i?'selected':''}>${esc(this._n(this._hass.states[i]))}</option>`).join('')}</select>`;
  const rg=(k,l,mn,mx,u)=>`<div class="lab"><span>${l}</span><span class="val">${c[k]}${u}</span></div><input type="range" min="${mn}" max="${mx}" value="${c[k]}" data-set="${k}" data-sl2="1" data-u="${u}">`;
  const favs=c.favorites.map((i,n)=>{const s=this._hass.states[i];return `<div class="row"><div><b>${esc(s?this._n(s):i)}</b><span>${i}</span></div>${n?`<button class="round press" data-act="fup" data-e="${i}">${ic('mdi:arrow-up')}</button>`:''}<button class="round press" data-act="frem" data-e="${i}">${ic('mdi:close')}</button></div>`}).join('');
  return {title:'Einstellungen',sub:'Liquid Home',wide:true,body:`<div class="pills"><button class="pill press ${loc?'a':''}" data-act="scope" data-v="local">Nur dieses Display</button><button class="pill press ${loc?'':'a'}" data-act="scope" data-v="server">Alle Displays</button></div>
  <div class="sec">Darstellung</div><div class="sws">${['#7aa7ff','#ff7ab6','#5ee0a0','#ffb347','#b88aff','#4fd8e8'].map(x=>`<button data-act="acc" data-v="${x}" style="background:${x}"></button>`).join('')}</div>
  ${rg('blur','Glas-Unschärfe',0,60,' px')}${rg('radius','Eckenradius',8,44,' px')}${rg('columns','Spalten (0 = automatisch)',0,8,'')}
  ${sw('orbs','Animierter Hintergrund',c.orbs)}${sw('clock24','24-Stunden-Uhr',c.clock24)}${sw('seconds','Sekunden anzeigen',c.seconds)}
  <div class="sec">Tabs</div>${TABS.map(t=>sw('tabs.'+t.k,t.l,c.tabs[t.k])).join('')}
  <div class="sec">Schnellzugriffe auf Start</div>${[['alarm','Alarmanlage'],['heat','Heizung'],['lights','Lichter'],['open','Fenster & Türen'],['locks','Schlösser']].map(([k,l])=>sw('chips.'+k,l,c.chips[k])).join('')}
  <div class="sec">Geräte</div><div class="lab"><span>Alarmanlage (Lupus)</span></div>${sel('alarmEntity','alarm_control_panel')}<div class="lab"><span>Wetter</span></div>${sel('weatherEntity','weather')}
  <div class="lab"><span>NINA-Filter (Teil der Entity-ID)</span></div><input type="text" data-set="ninaPattern" value="${esc(c.ninaPattern)}"><div class="lab"><span>Anzeigename</span></div><input type="text" data-set="name" value="${esc(c.name)}">
  <div class="sec">Favoriten</div>${favs||'<div class="empty">Noch keine.</div>'}<div class="lab"><span>Gerät hinzufügen</span></div><input type="search" data-fs placeholder="Suchen…" value="${esc(this._fq)}"><div id="fres">${this._fresHTML()}</div>
  ${loc?`<div class="pills" style="margin-top:20px"><button class="pill press" data-act="resetlocal">Lokale Anpassungen zurücksetzen</button></div>`:''}`}}
 _fresHTML(){const q=this._fq.toLowerCase().trim();if(!q)return '';const H=this._hass;
  return Object.keys(H.states).filter(i=>!this._cfg.favorites.includes(i)&&(i.includes(q)||(H.states[i].attributes.friendly_name||'').toLowerCase().includes(q))).slice(0,10).map(i=>`<div class="row" data-act="fadd" data-e="${i}" style="cursor:pointer">${ic('mdi:plus-circle')}<div><b>${esc(this._n(H.states[i]))}</b><span>${i}</span></div></div>`).join('')}
 _fres(){const r=this.sr.getElementById('fres');if(r)r.innerHTML=this._fresHTML()}
 /* ---------- Aktionen ---------- */
 _setCfg(path,val){const tgt=this._scope==='local'?this._local:this._server,[k,sub]=path.split('.');
  if(sub){tgt[k]={...this._cfg[k],...(tgt[k]||{}),[sub]:val}}else tgt[k]=val;this._persist()}
 _persist(){try{localStorage.setItem('lh_local',JSON.stringify(this._local))}catch(e){}
  this._hass.callWS({type:'liquid_home/set_config',config:this._server}).catch(()=>{});this._merge();this._force=true;this._render()}
 _setFrom(t){let v=t.type==='checkbox'?t.checked:t.type==='range'?Number(t.value):t.value;this._setCfg(t.dataset.set,v)}
 _slider(t){const id=t.dataset.e,v=Number(t.value),k=t.dataset.sl;
  if(k==='bri')this._call('light','turn_on',{entity_id:id,brightness_pct:v});if(k==='kel')this._call('light','turn_on',{entity_id:id,color_temp_kelvin:v});if(k==='pos')this._call('cover','set_cover_position',{entity_id:id,position:v});
  this._busy=false}
 _toggle(id){const s=this._hass.states[id];if(!s)return;const d=dom(id);
  if(d==='cover')return this._call('cover','toggle',{entity_id:id});
  if(d==='lock')return this._call('lock',s.state==='locked'?'unlock':'lock',{entity_id:id});
  if(d==='climate'){const m=s.attributes.hvac_modes||[];return this._call('climate','set_hvac_mode',{entity_id:id,hvac_mode:s.state==='off'?(m.includes('heat')?'heat':m.find(x=>x!=='off')):'off'})}
  if(['scene','script'].includes(d))return this._call(d,'turn_on',{entity_id:id});
  if(d==='button')return this._call('button','press',{entity_id:id});
  if(d==='media_player')return this._call(d,'media_play_pause',{entity_id:id});
  if(['alarm_control_panel','sensor','binary_sensor','camera','weather'].includes(d))return this._push({t:'e',id});
  this._call('homeassistant','toggle',{entity_id:id})}
 _arm(id,m){const s=this._hass.states[id];if(s.attributes.code_format&&(m==='alarm_disarm'||s.attributes.code_arm_required!==false))return this._push({t:'code',id,m,val:''});this._call('alarm_control_panel',m,{entity_id:id})}
 _all(fn){this._ids('climate').forEach(i=>fn(i,this._hass.states[i]))}
 _act(a,d){const e=d.e,v=d.v;
  switch(a){
   case 'tab':this._tab=v;this._render();this.sr.getElementById('view').scrollTop=0;break;
   case 'toggle':this._toggle(e);break;
   case 'open':this._push({t:'e',id:e});break;
   case 'list':this._push({t:'list',v});break;
   case 'room':this._push({t:'room',id:v});break;
   case 'open_settings':this._push({t:'settings'});break;
   case 'pop':this._stack.pop();this._force=true;this._render();break;
   case 'close':this._stack=[];this._force=true;this._render();break;
   case 'fav':{const f=[...this._cfg.favorites];const i=f.indexOf(e);i>=0?f.splice(i,1):f.push(e);this._setCfg('favorites',f);break}
   case 'fadd':this._setCfg('favorites',[...this._cfg.favorites,e]);this._fq='';break;
   case 'frem':this._setCfg('favorites',this._cfg.favorites.filter(x=>x!==e));break;
   case 'fup':{const f=[...this._cfg.favorites],i=f.indexOf(e);if(i>0){[f[i-1],f[i]]=[f[i],f[i-1]];this._setCfg('favorites',f)}break}
   case 'scope':this._scope=v;this._force=true;this._render();break;
   case 'acc':this._setCfg('accent',v);break;
   case 'resetlocal':this._local={};this._persist();break;
   case 'dismiss':this._dismissed.add(d.k);this._render();break;
   case 'tstep':{const s=this._hass.states[e],t=(s.attributes.temperature||20)+Number(d.d);this._call('climate','set_temperature',{entity_id:e,temperature:Math.round(t*10)/10});break}
   case 'hv':this._call('climate','set_hvac_mode',{entity_id:e,hvac_mode:v});break;
   case 'pre':this._call('climate','set_preset_mode',{entity_id:e,preset_mode:v});break;
   case 'allt':this._allT=Math.round((this._allT+Number(d.d))*10)/10;this._render();break;
   case 'allapply':this._all((i,s)=>{if(s.attributes.temperature!=null)this._call('climate','set_temperature',{entity_id:i,temperature:this._allT})});break;
   case 'allmode':this._all((i,s)=>{if((s.attributes.hvac_modes||[]).includes(v))this._call('climate','set_hvac_mode',{entity_id:i,hvac_mode:v})});break;
   case 'allpre':this._all((i,s)=>{if((s.attributes.preset_modes||[]).includes(v))this._call('climate','set_preset_mode',{entity_id:i,preset_mode:v})});break;
   case 'lightsoff':this._call('light','turn_off',{entity_id:this._ids('light').filter(i=>this._hass.states[i].state==='on')});break;
   case 'cov':this._call('cover',v,{entity_id:e});break;
   case 'mp':this._call('media_player',v,{entity_id:e});break;
   case 'arm':this._arm(e,d.m);break;
   case 'kp':{const t=this._stack[this._stack.length-1];if(v==='⌫')t.val=t.val.slice(0,-1);else if(v==='OK'){this._call('alarm_control_panel',t.m,{entity_id:t.id,code:t.val});this._stack.pop();this._force=true}else t.val+=v;this._render();break}
  }}
}
customElements.define('liquid-home-panel',LiquidHome);
