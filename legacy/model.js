// Pure, deterministic transition model. No DOM, network, random source, or wall clock.
export const nodes = [
  { id: 'home', label: 'Habitat', x: 130, y: 270, function: 'Rest / orient' },
  { id: 'grove', label: 'Grove', x: 320, y: 130, function: 'Explore / perceive' },
  { id: 'workshop', label: 'Workshop', x: 330, y: 405, function: 'Learn / construct' },
  { id: 'ridge', label: 'Ridge', x: 530, y: 200, function: 'Modify / connect' },
  { id: 'archive', label: 'Archive', x: 530, y: 440, function: 'Remember / compare' },
  { id: 'commons', label: 'Commons', x: 750, y: 270, function: 'Share / coordinate' },
  { id: 'observatory', label: 'Observatory', x: 880, y: 115, function: 'Observe / extend' }
];
export const baseEdges = [
  { id: 'home-grove', a: 'home', b: 'grove' },
  { id: 'home-workshop', a: 'home', b: 'workshop' },
  { id: 'workshop-archive', a: 'workshop', b: 'archive' },
  { id: 'grove-ridge', a: 'grove', b: 'ridge', hidden: true },
  { id: 'commons-observatory', a: 'commons', b: 'observatory' }
];
export const bridge = { id: 'ridge-commons', a: 'ridge', b: 'commons', created: true };
export const defaults = { materials: 2, bridgeCost: 2, constructionAllowed: true };
const clone = value => structuredClone(value);
export function initialState(config = {}) {
  const c = { ...defaults, ...config };
  if (!Number.isInteger(c.materials) || c.materials < 0 || c.materials > 9 || !Number.isInteger(c.bridgeCost) || c.bridgeCost < 1 || c.bridgeCost > 5 || typeof c.constructionAllowed !== 'boolean') throw new Error('Invalid experiment conditions.');
  return { config: c, tick: 0, bridgeBuilt: false, agents: [
    { id: 'A', position: 'home', goal: 'observatory', materials: c.materials, skills: [], known: baseEdges.filter(e => !e.hidden).map(e => e.id), memory: [] },
    { id: 'B', position: 'commons', goal: 'home', materials: 0, skills: [], known: baseEdges.filter(e => !e.hidden).map(e => e.id), memory: [] }
  ] };
}
export const edges = state => state.bridgeBuilt ? [...baseEdges, bridge] : baseEdges;
export function reachable(state, agentId = 'A', perceived = false) {
  const agent = state.agents.find(a => a.id === agentId);
  const graph = edges(state).filter(e => !perceived || agent.known.includes(e.id));
  const seen = new Set([agent.position]);
  const queue = [agent.position];
  for (let i = 0; i < queue.length; i++) for (const e of graph) {
    const next = e.a === queue[i] ? e.b : e.b === queue[i] ? e.a : null;
    if (next && !seen.has(next)) { seen.add(next); queue.push(next); }
  }
  return [...seen];
}
export function actions(state, agentId = 'A', perceived = true) {
  const a = state.agents.find(a => a.id === agentId);
  const result = edges(state).filter(e => (e.a === a.position || e.b === a.position) && (!perceived || a.known.includes(e.id))).map(e => ({ type: 'move', agent: agentId, to: e.a === a.position ? e.b : e.a, label: `Move to ${nodes.find(n => n.id === (e.a === a.position ? e.b : e.a)).label}` }));
  if (baseEdges.some(e => e.hidden && (e.a === a.position || e.b === a.position) && !a.known.includes(e.id))) result.push({ type: 'discover', agent: agentId, label: 'Explore the terrain' });
  if (a.position === 'workshop' && !a.skills.includes('construction')) result.push({ type: 'learn', agent: agentId, label: 'Learn construction' });
  if (a.position === 'ridge' && a.skills.includes('construction') && a.materials >= state.config.bridgeCost && state.config.constructionAllowed && !state.bridgeBuilt) result.push({ type: 'create', agent: agentId, label: `Build a shared bridge · ${state.config.bridgeCost} materials` });
  return result;
}
export function transition(state, action) {
  const next = clone(state);
  let detail;
  if (action.type === 'remove') {
    if (!state.bridgeBuilt) throw new Error('There is no bridge to remove.');
    next.bridgeBuilt = false;
    detail = 'Perturbation: the bridge is removed. Positions persist; movement reachability contracts.';
  } else {
    const legal = actions(state, action.agent).some(a => a.type === action.type && a.to === action.to);
    if (!legal) throw new Error('Action is not currently available to this agent.');
    const a = next.agents.find(a => a.id === action.agent);
    if (action.type === 'move') {
      a.position = action.to;
      detail = `${a.id} moves to ${nodes.find(n => n.id === a.position).label}. Existing topology is unchanged.`;
    } else if (action.type === 'discover') {
      const revealed = baseEdges.filter(e => e.hidden && (e.a === a.position || e.b === a.position));
      a.known = [...new Set([...a.known, ...revealed.map(e => e.id)])];
      detail = `${a.id} discovers the Grove–Ridge trail. It already existed; knowledge changes, topology does not.`;
    } else if (action.type === 'learn') {
      a.skills.push('construction');
      detail = `${a.id} learns construction. A capability changes; no bridge exists yet.`;
    } else if (action.type === 'create') {
      a.materials -= state.config.bridgeCost;
      next.bridgeBuilt = true;
      // Public infrastructure is assumed visible to both agents; hidden trail knowledge is not shared.
      for (const agent of next.agents) agent.known = [...new Set([...agent.known, bridge.id])];
      detail = `${a.id} creates Ridge–Commons, spending ${state.config.bridgeCost} materials. Both agents gain physical access to the other region.`;
    }
    a.memory.push({ tick: state.tick + 1, type: action.type, position: a.position });
  }
  next.tick++;
  return { state: next, event: { tick: next.tick, type: action.type, agent: action.agent ?? 'environment', detail, action: clone(action), duration: 1 } };
}
export function replay(config, actionList) {
  let state = initialState(config);
  const states = [state], events = [];
  for (const action of actionList) {
    const result = transition(state, action);
    state = result.state; states.push(state); events.push(result.event);
  }
  return { states, events };
}
export function parseExperiment(text) {
  if (text.length > 1_000_000) throw new Error('Experiment file exceeds 1 MB.');
  const data = JSON.parse(text);
  if (data.schema !== 'possibility-experiment/v1' || !Array.isArray(data.actions) || data.actions.length > 500) throw new Error('Unsupported experiment or more than 500 actions.');
  const config = initialState(data.config).config;
  const clean = data.actions.map(a => {
    if (!a || !['move','discover','learn','create','remove'].includes(a.type)) throw new Error('Invalid action.');
    return a.type === 'remove' ? { type: 'remove' } : { type: a.type, agent: a.agent, ...(a.type === 'move' ? { to: a.to } : {}) };
  });
  return { config, actionList: clean, ...replay(config, clean) };
}
export const guidedActions = [
  { type: 'move', agent: 'A', to: 'workshop' }, { type: 'learn', agent: 'A' },
  { type: 'move', agent: 'A', to: 'home' }, { type: 'move', agent: 'A', to: 'grove' },
  { type: 'discover', agent: 'A' }, { type: 'move', agent: 'A', to: 'ridge' },
  { type: 'create', agent: 'A' }, { type: 'move', agent: 'A', to: 'commons' },
  { type: 'move', agent: 'A', to: 'observatory' }
];