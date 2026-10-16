// Research date: 2026-10-16. No simulation or human-study results are asserted.
// Established = formal consequence within stated assumptions, not universal consensus.
// Supported = directly motivated by cited literature, with stated scope limits.
// Candidate = falsifiable proposal; Speculative = extrapolation not yet operationally supported.
// Rejected = inference not warranted; Unknown = currently unmeasured.
export const sources = [
  {
    id: 'gibson',
    title: 'The Ecological Approach to Visual Perception',
    author: 'James J. Gibson',
    year: 1979,
    url: 'https://www.routledge.com/The-Ecological-Approach-to-Visual-Perception-Classic-Edition/Gibson/p/book/9781848725782',
    connection: 'Ecological perception and affordances motivate opportunities relative to agent capabilities and environment.',
    caution: 'Publisher description and contents verified; linked edition is 2015 and confirms first publication in 1979. A symbolic internal graph is our abstraction, not Gibson\'s mechanism of direct perception.'
  },
  {
    id: 'extended',
    title: 'The Extended Mind',
    author: 'Andy Clark and David J. Chalmers',
    year: 1998,
    url: 'https://consc.net/papers/extended.html',
    connection: 'Active externalism motivates studying integrated agent-artifact cognitive systems.',
    caution: 'Author full text verified. This philosophical argument does not make every external aid or bridge a cognitive constituent.'
  },
  {
    id: 'emergence',
    title: 'Large Language Models and Emergence: A Complex Systems Perspective',
    author: 'David C. Krakauer, John W. Krakauer, and Melanie Mitchell',
    year: 2025,
    url: 'https://arxiv.org/abs/2506.11135',
    connection: 'Sections 3-6 discuss compressed effective descriptions, causal sufficiency, and the distinction between emergent capability and intelligence.',
    caution: 'Abstract record and HTML full text checked. The text says causally sufficient reduced description, not a universal theorem named dynamical sufficiency. Submission record is 2025; rendered HTML has an inconsistent 2026 internal date. A theoretical framework, not consensus or validation of this simulation.'
  },
  {
    id: 'dynamics',
    title: 'Flocks, Herds, and Schools: A Distributed Behavioral Model',
    author: 'Craig W. Reynolds',
    year: 1987,
    url: 'https://www.red3d.com/cwr/boids/',
    connection: 'Local separation, alignment, and cohesion illustrate distributed nonlinear dynamics producing organized group motion.',
    caution: 'Author account and original-paper link verified. The simulation originated in 1986; paper published in 1987. Flocking does not validate claims about learning, graph construction, or general intelligence.'
  },
  {
    id: 'inference',
    title: 'The free-energy principle: a unified brain theory?',
    author: 'Karl Friston',
    year: 2010,
    url: 'https://www.nature.com/articles/nrn2787',
    connection: 'Proposes a free-energy account connecting action, perception, and learning; motivates comparison of information acquisition with world-changing action.',
    caution: 'Publisher abstract and key points verified, not full-text review. This is a theoretical synthesis; the graph demonstration does not implement active inference or test universal free-energy claims.'
  },
  {
    id: 'rl',
    title: 'Reinforcement Learning: An Introduction, second edition',
    author: 'Richard S. Sutton and Andrew G. Barto',
    year: 2018,
    url: 'http://incompleteideas.net/book/the-book-2nd.html',
    connection: 'Provides learning and planning baselines; graph topology, skills, and resources can be included in an augmented decision-process state.',
    caution: 'Author book page verifies edition, authors, year, and book link; no chapter-by-chapter review claimed. A fixed MDP need not mean a fixed movement graph. Do not claim RL inherently excludes construction.'
  },
  {
    id: 'development',
    title: 'A Dynamic Systems Approach to the Development of Cognition and Action',
    author: 'Esther Thelen and Linda B. Smith',
    year: 1994,
    url: 'https://doi.org/10.7551/mitpress/2524.001.0001',
    connection: 'Exploration, selection, and self-organizing perception-action categories motivate treating capability change as a process.',
    caution: 'Publisher-deposited metadata and abstract verified via Crossref. This developmental dynamical account does not validate binary skill acquisition or stand for every developmental-systems tradition.'
  },
  {
    id: 'niche',
    title: 'Niche construction',
    author: 'Niche construction research website (research-program collective; individual byline not supplied)',
    year: null,
    url: 'https://www.nicheconstruction.com/',
    connection: 'Defines niche construction as organisms altering environmental states, experienced conditions, and sources of selection.',
    caution: 'Research-program homepage definition verified; undated, accessed 2026-10-16. A primary statement of proponents\' perspective, not an independent empirical study. The demonstration has no reproduction, inheritance, or selection.'
  },
  {
    id: 'innovation',
    title: 'The evolution of technology within a simple computer model',
    author: 'W. Brian Arthur and Wolfgang Polak',
    year: 2006,
    url: 'https://doi.org/10.1002/cplx.20130',
    connection: 'Original computational model constructs logic circuits by recombining retained components; motivates explicitly bounded technological novelty.',
    caution: 'Publisher-deposited abstract and metadata verified through Crossref. Model-specific findings are not evidence of unrestricted real-world invention or results from our one-recipe bridge model.'
  },
  {
    id: 'collective',
    title: 'Cognition in the Wild',
    author: 'Edwin Hutchins',
    year: 1995,
    url: 'https://doi.org/10.7551/mitpress/1881.001.0001',
    connection: 'Analysis of ship navigation motivates distinguishing individual cognition from coordinated people-and-artifact systems.',
    caution: 'Publisher-deposited metadata and abstract verified through Crossref. Its navigation analysis does not establish that two agents using one bridge exhibit collective cognition.'
  }
];

export const claims = [
  {
    status: 'Established',
    claim: 'Within the stated model, immediate feasible actions differ from frozen-graph reachability and from plans that change skills, resources, or topology.',
    test: 'Enumerate actions and joint-state trajectories. Check that discovery leaves physical edges unchanged, learning only changes capability plus declared costs, movement changes position plus costs, and bridge construction adds ridge-commons only after prerequisites and material deduction.',
    sourceIds: ['gibson', 'rl']
  },
  {
    status: 'Candidate',
    claim: 'The perceived immediate action set is a subset of the actual immediate action set only under the demonstration\'s no-false-positive simplifying assumption.',
    test: 'Check P_i is contained in A_i for every reachable demonstration state. Introduce mistaken feasibility beliefs in a separate variant; any false positive invalidates the subset assumption for that variant.',
    sourceIds: ['gibson', 'inference']
  },
  {
    status: 'Supported',
    claim: 'External artifacts and coordinated activity can be relevant units of cognitive analysis; shared infrastructure alone is insufficient to establish collective cognition.',
    test: 'Compare matched tasks with and without external records and coordination. Measure task-relevant information propagation and joint performance separately from shared physical access.',
    sourceIds: ['extended', 'collective']
  },
  {
    status: 'Supported',
    claim: 'Capability development and environmental modification motivate coupled-state models, but binary learning and bridge building do not establish developmental or evolutionary realism.',
    test: 'Ablate skill updates and environmental persistence independently. To test stronger developmental or evolutionary claims, first specify longitudinal capability measures or inheritance and selection mechanisms absent here.',
    sourceIds: ['development', 'niche', 'dynamics']
  },
  {
    status: 'Rejected',
    claim: 'Adding a bridge or surprising the observer, by itself, proves emergence, dynamical sufficiency, or emergent intelligence.',
    test: 'Demand a specified reduced representation, predictive task, horizon, and error threshold. Vary hidden topology, skills, and materials while holding the proposed macrostate fixed; divergent outcomes refute its sufficiency. Graph growth alone cannot meet these criteria.',
    sourceIds: ['emergence', 'dynamics']
  },
  {
    status: 'Candidate',
    claim: 'Typed movement, discovery, learning, and creation transitions may improve efficiency over an equally informed augmented-state planning or model-based RL baseline.',
    test: 'Preregister paired held-out graph seeds, equal observations, action primitives, budgets, and compute; compare budgeted goal completion, cost-adjusted return, and computation. No reliable advantage, or loss of advantage after matching representation, counts against the claim.',
    sourceIds: ['rl', 'innovation']
  },
  {
    status: 'Established',
    claim: 'Under frozen traversal conditions, deleting a bridge cannot increase movement reachability; adding it can expand shared access without increasing every agent\'s immediate or affordable action set.',
    test: 'Compare reachable-node sets before and after ridge-commons addition and deletion for both positions. Account separately for material expenditure, second-agent knowledge, and agents stranded across the removed edge; never teleport them implicitly.',
    sourceIds: ['rl', 'niche']
  },
  {
    status: 'Unknown',
    claim: 'The demonstration improves human understanding, real planning outcomes, or AI generalization, or implements open-ended innovation or active inference.',
    test: 'No validation has been performed. Proposed applications require controlled user or task studies. Open-ended novelty needs a declared reference model; active inference requires an implemented generative model and inference/action objective rather than relabelled buttons.',
    sourceIds: ['innovation', 'inference', 'emergence']
  }
];
