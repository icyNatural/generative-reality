import { nodes, baseEdges, edges, defaults, initialState, reachable, actions, transition, replay, parseExperiment, guidedActions } from './model.js';
import { sources, claims } from './research.js';

const $ = selector => document.querySelector(selector);
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const STORAGE_KEY = 'possibility-framework.experiment.v1';
let config = { ...defaults }, actionList = [], states = [initialState()], events = [], selectedAgent = 'A', view = 'observer', historyIndex = 0;
let saveMessage = 'Stored in this browser when available. Export a file for a portable research record.';
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) ({ config, actionList, states, events } = parseExperiment(saved));
} catch { saveMessage = 'Local storage unavailable or saved experiment invalid. A fresh experiment is running; file export remains available.'; }
const current = () => states.at(-1);
const serialize = () => JSON.stringify({ schema: 'possibility-experiment/v1', config, actions: actionList }, null, 2);
function persist() {
  try { localStorage.setItem(STORAGE_KEY, serialize()); saveMessage = 'Experiment saved locally. No account, telemetry, or remote data service.'; }
  catch { saveMessage = 'Browser storage unavailable. Export this experiment to preserve it.'; }
}
function execute(action) {
  try {
    if (actionList.length >= 500) throw new Error('This experiment reached the 500-action portability limit. Export it, then restart for a new run.');
    const result = transition(current(), action);
    actionList.push(action); states.push(result.state); events.push(result.event); historyIndex = states.length - 1;
    persist(); render();
  } catch (error) { $('#event-detail').textContent = error.message; }
}
const node = id => nodes.find(n => n.id === id);
const kindNames = { move:'Movement', discover:'Discovery', learn:'Learning', create:'Creation', remove:'Perturbation' };
function renderField(state, agent) {
  const actual = reachable(state, agent.id), perceived = reachable(state, agent.id, true);
  const visibleEdges = edges(state).filter(e => view === 'observer' || agent.known.includes(e.id));
  const visibleNodes = nodes.filter(n => view === 'observer' || perceived.includes(n.id));
  const halos = (view === 'observer' ? actual : perceived).map(id => { const n = node(id); return `<circle class="region-halo" cx="${n.x}" cy="${n.y}" r="64"/>`; }).join('');
  const links = visibleEdges.map(e => {
    const a = node(e.a), b = node(e.b);
    return `<path class="graph-edge ${e.created ? 'created' : !agent.known.includes(e.id) ? 'unseen' : ''}" d="M${a.x},${a.y} L${b.x},${b.y}"/>${e.hidden ? '<text class="edge-label" x="385" y="143">HIDDEN TRAIL</text>' : ''}${e.created ? '<text class="edge-label" x="595" y="215">SHARED BRIDGE</text>' : ''}`;
  }).join('');
  const legalMoves = actions(state, agent.id).filter(a => a.type === 'move').map(a => a.to);
  const points = visibleNodes.map(n => {
    const occupants = state.agents.filter(a => a.position === n.id && (view === 'observer' || perceived.includes(n.id)));
    const labelY = n.y + 38;
    const marker = occupants.map((a, i) => `<g transform="translate(${n.x + (occupants.length > 1 ? (i ? 12 : -12) : 0)},${n.y})"><circle class="node-agent" r="17"/><text class="agent-letter" y="4">${a.id}</text></g>`).join('');
    return `<g class="graph-node" data-node="${n.id}" role="button" tabindex="0" aria-label="${esc(n.label)}${legalMoves.includes(n.id) ? ', move here' : ', inspect'}"><title>${esc(n.function)}${legalMoves.includes(n.id) ? ' — click to move' : ''}</title>${n.id === agent.goal ? `<circle class="goal-ring" cx="${n.x}" cy="${n.y}" r="28"/>` : ''}<circle class="node-circle ${actual.includes(n.id) ? 'visited' : ''}" cx="${n.x}" cy="${n.y}" r="8"/>${marker}<text x="${n.x}" y="${labelY}" text-anchor="middle">${esc(n.label)}</text><text class="node-sub" x="${n.x}" y="${labelY + 15}" text-anchor="middle">${n.id === agent.goal ? 'GOAL' : esc(n.function.toUpperCase())}</text></g>`;
  }).join('');
  $('#field').innerHTML = `<svg viewBox="0 0 1000 530" role="group" aria-labelledby="field-title field-desc"><title id="field-title">Agent–environment possibility graph</title><desc id="field-desc">${view === 'observer' ? 'Observer sees all existing paths, including unperceived paths.' : 'Only paths and regions known to the selected agent are shown.'} ${actual.length} physically reachable locations, ${perceived.length} known reachable locations. Solid paths are perceived; dashed paths are hidden. Shaded circles indicate movement reachability under the frozen graph.</desc>${halos}${view === 'observer' && !state.bridgeBuilt ? '<path class="potential-edge" d="M530,200 L750,270"/><text class="edge-label" x="590" y="215">NO CONNECTION</text>' : ''}${links}${points}</svg>`;
  $('#field').querySelectorAll('[data-node]').forEach(el => {
    const activate = () => {
      const id = el.dataset.node;
      if (legalMoves.includes(id)) execute({ type:'move', agent:agent.id, to:id });
      else $('#event-detail').textContent = `${node(id).label}: ${node(id).function}. ${id === agent.position ? 'The agent is here.' : 'No currently perceived immediate movement from this position.'}`;
    };
    el.addEventListener('click', activate); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
  });
}
function guidance(state) {
  if (selectedAgent !== 'A') return { text: 'Agent B begins across the gap. After A constructs the bridge, B can cross it. B does not inherit A’s hidden-trail knowledge.' };
  if (actionList.every((a,i) => JSON.stringify(a) === JSON.stringify(guidedActions[i])) && actionList.length < guidedActions.length) {
    const action = guidedActions[actionList.length];
    if (actions(state).some(a => a.type === action.type && a.to === action.to)) {
      const text = { move: `Move to ${node(action.to ?? 'home').label}. Position changes; the graph does not.`, learn: 'Learn construction at the workshop. This changes capacity, not topology.', discover: 'Explore: reveal the existing trail. Watch perceived reachability expand.', create: 'Now build the bridge. Watch both agents’ physical reachability expand.' }[action.type];
      return { text, action };
    }
  }
  const a = state.agents[0];
  if (!state.config.constructionAllowed) return { text: 'Construction is disabled. Discovery can reveal paths but cannot connect the two regions. Change conditions and restart to compare.' };
  if (a.materials < state.config.bridgeCost && !state.bridgeBuilt) return { text: 'Materials are below the bridge cost. Reachability is constrained even if construction is learned. Change conditions and restart.' };
  if (a.position === a.goal) return { text: 'The explorer reached its goal through a created path. Switch to B, remove the bridge, or inspect the functional history.' };
  const available = actions(state);
  const special = available.find(a => ['learn','discover','create'].includes(a.type));
  if (special) return { text: special.label + '. Observe which state variables change.', action: { type:special.type, agent:'A' } };
  // Route through perceived topology to the next meaningful location.
  const target = !a.skills.includes('construction') ? 'workshop' : !a.known.includes('grove-ridge') ? 'grove' : !state.bridgeBuilt ? 'ridge' : 'observatory';
  const queue = [[a.position]], seen = new Set([a.position]);
  for (let i=0; i<queue.length; i++) {
    const path = queue[i];
    if (path.at(-1) === target && path.length > 1) return { text: `Continue toward ${node(target).label} through an existing perceived path.`, action: { type:'move', agent:'A', to:path[1] } };
    for (const edge of edges(state).filter(e => a.known.includes(e.id))) {
      const end = path.at(-1), next = edge.a === end ? edge.b : edge.b === end ? edge.a : null;
      if (next && !seen.has(next)) { seen.add(next); queue.push([...path,next]); }
    }
  }
  return { text: 'The goal is disconnected under current conditions. Inspect the graph, change agent, or restart with another resource budget.' };
}
function render() {
  const state = current(), agent = state.agents.find(a => a.id === selectedAgent), location = node(agent.position);
  renderField(state, agent);
  $('#field-caption').textContent = `AGENT ${agent.id} / ${location.label.toUpperCase()}${view === 'agent' ? ' / PERCEIVED FIELD' : ' / OBSERVER FIELD'}`;
  $('#tick-label').textContent = `t = ${String(state.tick).padStart(2,'0')}`;
  $('#agent-location').textContent = location.label; $('#agent-function').textContent = location.function;
  $('.agent-symbol').textContent = agent.id;
  $('#agent-data').innerHTML = [['Goal',node(agent.goal).label],['Materials',`${agent.materials} units`],['Capabilities',agent.skills.length ? 'Move · construct' : 'Move · explore'],['Memory',`${agent.memory.length} experiences`]].map(([k,v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
  const list = actions(state, agent.id), actualActions = actions(state, agent.id, false);
  $('#action-count').textContent = String(list.length).padStart(2,'0');
  $('#actions').innerHTML = list.map((a,i) => `<button data-action="${i}" data-kind="${a.type}"><span>${esc(a.label)}</span><span aria-hidden="true">${a.type === 'create' ? '+' : '↗'}</span></button>`).join('');
  $('#actions').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const { type, agent, to } = list[Number(b.dataset.action)]; execute({ type, agent, ...(to ? {to} : {}) });
  }));
  $('#action-hint').textContent = agent.position === 'ridge' && !state.bridgeBuilt ? `Bridge requires construction, ${state.config.bridgeCost} materials, and permission. ${!agent.skills.includes('construction') ? 'Learn at the workshop.' : agent.materials < state.config.bridgeCost ? 'Insufficient materials.' : !state.config.constructionAllowed ? 'Construction is disabled.' : 'All prerequisites met.'}` : 'Click a connected location in the field, or choose an action here.';
  const metrics = [ [actualActions.length,'ACTUAL ACTIONS','Immediate, rules-permitted'],[list.length,'PERCEIVED ACTIONS','Recognized & feasible'],[reachable(state,agent.id).length,'REACHABLE LOCATIONS','Physical · frozen graph'],[reachable(state,agent.id,true).length,'KNOWN REACHABLE','Perceived · frozen graph'] ];
  $('#readout').innerHTML = metrics.map(([value,label,note]) => `<div class="metric"><strong>${value}<small> / ${label.includes('LOCATIONS') || label.includes('REACHABLE') ? '7' : 'now'}</small></strong><span>${label}</span><small>${note}</small></div>`).join('');
  const latest = events.at(-1);
  $('#event-type').textContent = latest ? kindNames[latest.type].toUpperCase() : 'INITIAL STATE';
  $('#event-detail').textContent = latest?.detail ?? 'Two disconnected regions. One hidden trail. No bridge. What will change first?';
  $('#remove-bridge').disabled = !state.bridgeBuilt;
  $('#storage-status').textContent = saveMessage;
  const guide = guidance(state); $('#guide-text').textContent = guide.text;
  $('#guide-next').disabled = !guide.action; $('#guide-next').onclick = () => guide.action && execute(guide.action);
  renderHistory();
}
function renderHistory() {
  historyIndex = Math.min(historyIndex, states.length-1);
  const state = states[historyIndex], a = state.agents[0];
  $('#history-slider').max = states.length-1; $('#history-slider').value = historyIndex;
  $('#history-position').textContent = `t = ${historyIndex} / ${states.length-1}`;
  $('#history-snapshot').textContent = `A @ ${node(a.position).label} · ${a.skills.join(', ') || 'no construction skill'} · ${a.materials} materials · bridge ${state.bridgeBuilt ? 'present' : 'absent'} · physical reach ${reachable(state).length}/7 · known reach ${reachable(state,'A',true).length}/7`;
  $('#chronology').innerHTML = [{ tick:0, type:'initial', detail:'Initial conditions: agents at Habitat and Commons.' },...events].map(e => `<div class="history-entry ${historyIndex === e.tick ? 'active' : ''}"><span>t = ${String(e.tick).padStart(2,'0')} · ${e.tick ? 'DURATION 1 MODEL TICK' : 'INITIALIZATION'}</span><button data-history="${e.tick}">${e.tick ? esc(kindNames[e.type]) : 'Initial state'}</button><p>${esc(e.detail)}</p></div>`).join('');
  $('#functional-history').innerHTML = `<div class="history-entry"><span>STATE S₀</span><p>Disconnected topology / partial knowledge / no construction capability.</p></div>` + events.map(e => {
    const before = states[e.tick-1], after = states[e.tick];
    const change = { move:'POSITION CHANGES · TOPOLOGY PRESERVED', discover:'KNOWLEDGE EXPANDS · TOPOLOGY PRESERVED', learn:'CAPABILITY ACQUIRED · TOPOLOGY PRESERVED', create:'TOPOLOGY EXPANDS · MATERIALS DECREASE', remove:'TOPOLOGY CONTRACTS · POSITIONS PRESERVED' }[e.type];
    return `<div class="history-entry ${historyIndex === e.tick ? 'active' : ''}"><span>S${e.tick-1} → ${esc(change)} → S${e.tick}</span><button data-history="${e.tick}">${esc(kindNames[e.type])} / ${esc(e.agent)}</button><p>A: physical reach ${reachable(before).length} → ${reachable(after).length}; known reach ${reachable(before,'A',true).length} → ${reachable(after,'A',true).length}. B: physical reach ${reachable(before,'B').length} → ${reachable(after,'B').length}.</p></div>`;
  }).join('');
  document.querySelectorAll('[data-history]').forEach(b => b.onclick = () => { historyIndex = +b.dataset.history; renderHistory(); });
}
$('#agent-select').onchange = e => { selectedAgent=e.target.value; render(); };
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { view=b.dataset.view; document.querySelectorAll('[data-view]').forEach(x => x.setAttribute('aria-pressed',String(x===b))); render(); });
function syncConditions() { $('#materials').value=config.materials; $('#bridge-cost').value=config.bridgeCost; $('#construction').checked=config.constructionAllowed; }
$('#reset').onclick = () => {
  try {
    const next = initialState({ materials:Number($('#materials').value), bridgeCost:Number($('#bridge-cost').value), constructionAllowed:$('#construction').checked });
    config=next.config; states=[next]; actionList=[]; events=[]; historyIndex=0; selectedAgent='A'; $('#agent-select').value='A'; persist(); render();
  } catch(e) { $('#storage-status').textContent=e.message; }
};
$('#remove-bridge').onclick = () => execute({ type:'remove' });
$('#export').onclick = () => {
  const url=URL.createObjectURL(new Blob([serialize()],{type:'application/json'})); const a=document.createElement('a'); a.href=url; a.download='possibility-experiment.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
};
$('#import').onchange = async e => {
  const file=e.target.files[0]; if(!file)return;
  try {
    if(file.size>1_000_000) throw new Error('Experiment file exceeds 1 MB.');
    const result=parseExperiment(await file.text()); ({config,actionList,states,events}=result); historyIndex=states.length-1; syncConditions(); persist(); render();
  } catch(error) { $('#storage-status').textContent=`Import rejected: ${error.message} Current experiment preserved.`; }
  e.target.value='';
};
$('#history-slider').oninput = e => { historyIndex=+e.target.value; renderHistory(); };
$('#history-start').onclick = () => { historyIndex=0; renderHistory(); };
$('#history-live').onclick = () => { historyIndex=states.length-1; renderHistory(); };

const lenses = [
  ['Description','What exists?','An inventory is a starting description, not an explanation of agency.','Seven locations, five initial connections, two agents, finite materials.','Description constrains function; observation revises description.'],
  ['Function','What capacities are operating?','A functional account asks what a system does in a particular context.','Moving, exploring, learning, building, and maintaining shared access.','Function depends on state and agent–environment relations.'],
  ['State','What is the current configuration?','A state includes the agent and environment, not just a position on the map.','Position + knowledge + skills + materials + graph topology.','Identical positions can support different future actions.'],
  ['Affordance','What can this agent do here?','In this model, affordances are operationalized as immediately executable actions under declared rules.','Building requires the ridge, a construction skill, permission, and enough material.','Do not conflate an action with a distant reachable location.'],
  ['Perception','Which possibilities are recognized?','Knowledge can be incomplete. This first model excludes false-positive beliefs.','The Grove–Ridge trail exists before A discovers it.','Discovery changes known reachability without changing physical topology.'],
  ['Selection','Which possibility is chosen?','The user selects actions. This is not an autonomous learned policy or active-inference implementation.','Choose a detour to the workshop rather than moving directly toward the ridge.','Goals orient selection; constraints can prevent a preferred action.'],
  ['Transition','What does action change?','A transition updates state using deterministic, inspectable rules.','Movement changes position; learning adds a skill; construction spends material and adds an edge.','Chronological ticks order transitions but do not explain them.'],
  ['Transformation','How does the possibility structure change?','Physical topology, recognized topology, and capabilities are distinct transformation targets.','A bridge connects two previously disconnected components. Its removal contracts access.','Expanded access need not mean more resources or more immediate choices.'],
  ['Generativity','What new possibilities can be produced?','Here, generativity is limited to a predefined bridge action. Open-ended invention is not implemented.','A creates a public edge that B can also traverse, despite different knowledge.','Shared infrastructure is not by itself collective cognition.'],
  ['Recursion','How do changes affect what generates possibilities next?','Past modifications can alter later feasible actions and perceptions. Recursive self-modification is a research question, not a demonstrated result.','The bridge changes later routes; materials spent creating it constrain reconstruction.','State → action → environment → future action. This is feedback, not a universal hierarchy.']
];
function selectLens(index) {
  const [title,question,description,example,feedback]=lenses[index];
  $('#atlas-detail').innerHTML=`<span class="eyebrow">LENS ${String(index+1).padStart(2,'0')} / CANDIDATE ARCHITECTURE</span><h2>${title}</h2><p><strong>${question}</strong></p><p>${description}</p><div class="example">IN THE EXPERIMENT<br>${example}</div><p class="muted">↳ ${feedback}</p><a href="#experiment">Return to the working model ↗</a>`;
  document.querySelectorAll('[data-lens]').forEach(b => { b.classList.toggle('active',+b.dataset.lens===index); b.setAttribute('aria-pressed',String(+b.dataset.lens===index)); });
}
$('#atlas-nodes').innerHTML=lenses.map((l,i)=>`<button data-lens="${i}"><span>${String(i+1).padStart(2,'0')}</span>${l[0]}<span>${i===9?'↺':'↓'}</span></button>`).join('');
document.querySelectorAll('[data-lens]').forEach(b=>b.onclick=()=>selectLens(+b.dataset.lens)); selectLens(0);
const statuses=['All','Established','Supported','Candidate','Speculative','Rejected','Unknown'];
const allClaims=[...claims,{status:'Speculative',claim:'Agents may create reusable mechanisms that generate further mechanisms, beyond predefined construction rules.',test:'Specify a novelty reference class, mechanism grammar, transfer task, and resource budget. This demonstration cannot test open-ended generativity.',sourceIds:['innovation','emergence']}];
function renderClaims(filter='All') {
  $('#evidence-filters').innerHTML=statuses.map(s=>`<button class="${s===filter?'active':''}" aria-pressed="${s===filter}" data-filter="${s}">${s}</button>`).join('');
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>renderClaims(b.dataset.filter));
  $('#claims').innerHTML=allClaims.filter(c=>filter==='All'||c.status===filter).map(c=>`<article class="claim"><span class="status">${c.status.toUpperCase()}</span><div><h3>${esc(c.claim)}</h3><p><strong>Test / challenge:</strong> ${esc(c.test)}</p>${c.sourceIds.map(id=>`<a href="#source-${id}" data-source-link="${id}">[${esc(id)}]</a>`).join('')}</div></article>`).join('');
  document.querySelectorAll('[data-source-link]').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(`source-${a.dataset.sourceLink}`).scrollIntoView({block:'start'});});
}
renderClaims();
$('#sources').innerHTML=sources.map(s=>`<article class="source" id="source-${s.id}"><span class="source-meta">${esc(s.author)} / ${s.year}</span><h3>${esc(s.title)}</h3><p>${esc(s.connection)}</p><p class="caution"><strong>Scope & limits:</strong> ${esc(s.caution)}</p><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Primary source ↗</a></article>`).join('');

// Render local Markdown as text-first paragraphs. No raw HTML execution or remote dependencies.
async function loadPaper() {
  try {
    const response=await fetch('docs/paper.md'); if(!response.ok)throw new Error('Local paper not found.');
    const text=await response.text();
    $('#paper-content').innerHTML=text.split(/\r?\n\s*\r?\n/).map(block=>{
      const match=block.match(/^(#{1,3})\s+([^\n]+)$/); if(match)return `<h${match[1].length}>${esc(match[2])}</h${match[1].length}>`;
      if(block.startsWith('```'))return `<pre>${esc(block.replace(/^```[^\n]*\n?|```$/g,''))}</pre>`;
      return `<p>${esc(block).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')}</p>`;
    }).join('');
  } catch { $('#paper-content').innerHTML='<p>Serve this project with npm start to read the local paper here, or use the download above.</p>'; }
}
loadPaper();
const slides=[
  ['THE ORGANIZING QUESTION','Can an agent change more than its position?','Under what conditions can it transform the structure of the state space accessible to itself and others?','POSITION ≠ POSSIBILITY STRUCTURE'],
  ['THE PROBLEM','A date tells us when. Not what became possible.','Chronological time remains essential metadata. Functional history foregrounds configurations, perturbations, and adaptations.','STATE A → PERTURBATION → STATE B → ADAPTATION'],
  ['THE PROPOSED ARCHITECTURE','Agency is relational. And recursive.','Description, function, state, affordance, perception, selection, transition, transformation, generativity, recursion: ten analytical lenses, not a universal ladder.','AGENT ↔ ENVIRONMENT → FUTURE AFFORDANCES'],
  ['THREE DIFFERENT CHANGES','Choose. Discover. Create.','Movement traverses an existing perceived path. Discovery reveals one that already exists. Construction adds a connection absent from the current physical graph.','Δ POSITION / Δ KNOWLEDGE / Δ TOPOLOGY'],
  ['LIVE DEMONSTRATION','Build the connection. Watch the future change.','Run the guided experiment. Learn at the workshop, discover the hidden trail, construct the bridge, and switch to agent B. Remove the bridge to test contraction.','TWO COMPONENTS → SHARED BRIDGE → SHARED ACCESS'],
  ['THE SCIENTIFIC BOUNDARY','A working model is not evidence of a universal theory.','Affordances, learning, environmental modification, and extended cognition have substantial intellectual lineages. This candidate synthesis needs comparative tests.','MODEL ASSUMPTIONS ≠ EMPIRICAL OBSERVATIONS'],
  ['THE NEXT TEST','Does this representation help anyone reason better?','Compare chronology-only and functional-history interfaces with identical information. Measure distinction accuracy, intervention predictions, and planning performance. Report null results.','PREREGISTER → COMPARE → CHALLENGE → REVISE']
];
let slideIndex=0;
function renderSlide(){const [label,title,text,diagram]=slides[slideIndex];$('#slide').innerHTML=`<span class="eyebrow">${label}</span><h2>${title}</h2><p>${text}</p><div class="slide-diagram">${diagram}</div>${slideIndex===4?'<button id="slide-demo">Open the live experiment ↗</button>':''}`;$('#slide-number').textContent=`${slideIndex+1} / ${slides.length}`;$('#slide-prev').disabled=slideIndex===0;$('#slide-next').disabled=slideIndex===slides.length-1;if($('#slide-demo'))$('#slide-demo').onclick=()=>{$('#presentation').close();location.hash='experiment';};}
$('#presentation-open').onclick=()=>{renderSlide();$('#presentation').showModal();};$('#presentation-close').onclick=()=>$('#presentation').close();
$('#slide-prev').onclick=()=>{if(slideIndex>0){slideIndex--;renderSlide();}};$('#slide-next').onclick=()=>{if(slideIndex<slides.length-1){slideIndex++;renderSlide();}};
$('#presentation').addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('#slide-next').click();if(e.key==='ArrowLeft')$('#slide-prev').click();});
function route(){let id=location.hash.slice(1)||'experiment';if(!['experiment','atlas','history','research','paper'].includes(id))id='experiment';document.querySelectorAll('.page').forEach(p=>p.hidden=p.id!==id);document.querySelectorAll('[data-tab]').forEach(a=>{a.classList.toggle('active',a.dataset.tab===id);if(a.dataset.tab===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
window.addEventListener('hashchange',route);syncConditions();historyIndex=states.length-1;render();route();