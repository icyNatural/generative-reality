# Possibility as an Agent-Environment Relation

**Foundational model and research agenda - Research date: 2026-10-16**

## Abstract

An agent can change location, discover an existing opportunity, acquire a capability, or construct an opportunity that did not previously exist in its environment. These are different transitions. This paper proposes a small graph-based framework for distinguishing them and for recording how shared infrastructure expands or contracts feasible action. Its foundations connect ecological perception, extended and distributed cognition, dynamical development, reinforcement learning, active inference, and niche construction without claiming that these traditions form a consensus theory. The seven-location demonstration is a designed explanatory model, not an empirical result. We define immediate feasibility, perceived feasibility, frozen-graph reachability, and planning through changing graphs, then propose a falsifiable comparison with standard planning baselines.

## 1. Foundations and limits

Gibson's *The Ecological Approach to Visual Perception* (1979) treats perception in relation to an animal moving in its environment [gibson]. Affordances motivate representing opportunities relative to both environmental conditions and an agent's capabilities. A graph edge is only an operational abstraction: it is not a complete theory of ecological information, embodiment, or direct perception. In particular, an internal map in this demonstration should not be attributed to Gibson as his explanation of perception.

Clark and Chalmers (1998) argue that appropriately integrated external resources can participate in cognitive processes [extended]. Their argument supports examining coupled agent-artifact systems, not declaring every useful object part of a mind. Hutchins's analysis of navigation treats coordinated people and artifacts as a cognitive system whose properties differ from those of individual participants [collective]. Our shared bridge changes access for two agents; shared access alone does not establish collective cognition. Information exchange, coordination, and task performance would need separate analysis.

Dynamical systems offer a language for coupled state changes and feedback. Reynolds's local-interaction flocking model supplies a concrete example of organized group behavior from distributed rules [dynamics]. It does not establish that any graph with two agents is a complex adaptive system. Thelen and Smith's developmental account emphasizes exploration, selection, and self-organizing perception-action categories [development]. A binary construction skill is a deliberately crude approximation, not a validated model of human development.

Krakauer, Krakauer, and Mitchell discuss emergence through reduced, predictive descriptions and distinguish emergent capabilities from emergent intelligence [emergence, sections 3-6]. Their text uses "causally sufficient reduced description"; it does not supply a universal theorem named "dynamical sufficiency." Here **dynamical sufficiency** is our operational requirement: a chosen state description must retain enough information to predict specified transitions at a stated horizon and accuracy. Their argument requires more than unexpected output or additional edges. We claim neither emergence nor intelligence from a bridge animation. Their framework is a theoretical position, not a settled definition accepted by all complexity researchers.

## 2. Formal objects

Let the joint state be `s = (G, x, k, r, M, q)`: physical graph, agent positions, capabilities, resources, agent models, and other relevant task variables. Time and permissions belong in `q` when they affect outcomes. State transitions follow `s' ~ T(s,a)`. Two states with identical physical graphs can support different actions because skills, resources, or locations differ.

The **actual immediate action set** for agent `i` is

`A_i(s) = {a : physical, capability, resource, location, and permission preconditions hold now}`.

It includes feasible movement, inspection, learning, construction, and removal, not just neighboring destinations. Costs may be a vector of time, energy, materials, risk, and maintenance. A scalar objective requires explicit weights or constraints; counting opportunities does not establish their value. Construction can consume resources and remove other affordable choices even while adding an edge.

The **perceived immediate set** `P_i(s)` contains actions the agent recognizes as presently feasible. For this demonstration only, assume `P_i(s) is a subset of A_i(s)`: omissions are allowed, false positives are excluded. Real agents can misperceive feasibility, so a richer model needs believed actions that may lie outside `A_i`. Interface visibility must not silently substitute for physical existence.

Define `R_i^freeze(s)` as locations reachable by movement while holding topology, skills, and traversal conditions fixed and ignoring cumulative budget unless explicitly included. It is not the immediate action set. Budget-constrained reachability needs resource-labelled states. Planning under mutation instead searches trajectories in the joint state space, allowing learning and construction to change future movement graphs. A presently disconnected destination may therefore be attainable by a multi-step plan without being reachable in the frozen graph.

## 3. Seven-location demonstration

Locations are **home, grove, workshop, ridge, archive, commons, observatory**. The initial physical topology is disconnected: the home-side component includes grove, workshop, ridge, and archive, while commons and observatory form a separate component. The existing grove-ridge trail is initially hidden from the agent. Discovering it changes the model or recognized routes, not physical topology. A commons-observatory connection permits the ridge-commons bridge to open access to both locations from the home side. Other ordinary links, costs, starting resources, and second-agent position must be declared in the implementation rather than inferred from the drawing.

Four operations remain distinct:

1. **Movement:** traverse an existing feasible edge; change position and pay traversal costs.
2. **Discovery:** reveal the existing grove-ridge trail; update knowledge without adding a physical edge.
3. **Learning:** acquire construction capability at workshop; update capability, paying any declared learning cost, without automatically building anything.
4. **Creation:** at ridge, with construction capability and sufficient materials, build ridge-commons; deduct materials and add the physical edge.

The bridge is shared infrastructure: both agents' physical access changes, although awareness may update separately. Removal deletes the bridge and contracts the physical edge set. With all else frozen, movement reachability cannot increase on deletion; it need not strictly decrease from every position. Removal neither erases the learned skill nor necessarily erases knowledge. Agents already across the bridge remain where they are unless explicit relocation rules say otherwise.

**Novelty is model-relative.** Discovery is epistemically novel to an agent but not physically new. The bridge is new relative to the previous physical graph. Its type and construction rule are already specified by the designer, so this is not open-ended invention or expansion beyond the simulator's programmed state space. Arthur and Polak's circuit-combination model illustrates a richer, still bounded account of technological recombination [innovation]. Our one-recipe demonstration makes no comparable innovation finding.

## 4. Connections without reduction

Reinforcement learning separates reward, policy, value, and environmental dynamics [rl]. A fixed movement-only graph is not equivalent to a fixed Markov decision process: a sufficiently rich fixed state space can include topology, capabilities, and construction actions. Thus this framework is not evidence that RL cannot represent creation. Its proposed contribution is interpretability of transition types and explicit accounting of changed opportunities.

Friston proposes a free-energy formulation relating action, perception, and learning [inference]. This motivates comparison between information acquisition and world-changing action, but our simulation implements neither variational inference nor a generative-model objective. It should not be labelled an active-inference implementation without those mechanisms.

Niche construction concerns organisms altering experienced environmental conditions and potentially selection pressures [niche]. Building shared infrastructure is an analogy to environmental modification. No inheritance, reproduction, or selection is presently modeled; evolutionary consequences cannot be inferred. Across these traditions, the useful common question is which agent-environment variables must be tracked, not whether they prove one universal principle of possibility.

## 5. Falsifiable comparative experiment

Propose matched task families with hidden trails, skill prerequisites, material costs, bridge removal, and a second agent. Compare (A) a movement-only frozen-graph planner, (B) an augmented-state planner or model-based RL baseline representing the same construction and learning rules, and (C) a planner using the framework's typed transitions. Give B and C identical observations, action primitives, budgets, and computational limits. Treat A as an intentionally restricted ablation, not a fair test against RL generally.

Preregister held-out graph seeds, cost regimes, goal distributions, training budgets, and an evaluation horizon. Primary outcome: goal completion under a fixed total resource budget. Secondary outcomes: net return after costs, planning computation, feasibility-prediction calibration, and second-agent benefit. Ablate discovery, learning, construction, and sharing separately; report paired uncertainty intervals and failures, including costs that make building harmful.

The candidate prediction is that typed representations improve sample or planning efficiency over B on held-out topology-changing tasks. No reliable improvement, or disappearance of an advantage after matching representation and compute, would count against that claim. Beating A alone only demonstrates the usefulness of including omitted actions. Separately test candidate compressed states against full-state predictions: failures after varying materials, skills, or hidden topology refute their sufficiency.

## 6. Proposed uses and epistemic status

Possible applications include educational explanations of discovery versus invention, infrastructure planning with shared benefits and maintenance, and AI interfaces that distinguish uncertain knowledge from unavailable actions. These are proposals, not evidence of effectiveness. Human studies would require consent, accessibility review, and measures beyond node counts.

There are **no empirical observations, experiments, or validated performance improvements reported here**. Formal consequences hold only under the stated definitions and invariants. Literature supports motivations and comparisons; practical benefit, psychological realism, and collective intelligence remain unestablished.

## Primary sources and verification scope

The companion `research.js` records ten sources and eight explicitly graded claims. Author texts, publisher records, and publisher-deposited abstracts were checked on the research date. Metadata/abstract checks do not imply full-text review.

- **[gibson]** James J. Gibson (1979), *The Ecological Approach to Visual Perception*. [Publisher's classic-edition record](https://www.routledge.com/The-Ecological-Approach-to-Visual-Perception-Classic-Edition/Gibson/p/book/9781848725782); confirms original year and affordances chapter.
- **[extended]** Andy Clark and David J. Chalmers (1998), "The Extended Mind," *Analysis* 58:10-23. [Author full text](https://consc.net/papers/extended.html).
- **[emergence]** David C. Krakauer, John W. Krakauer, Melanie Mitchell (2025), "Large Language Models and Emergence: A Complex Systems Perspective." [arXiv record](https://arxiv.org/abs/2506.11135), [HTML text](https://arxiv.org/html/2506.11135v1). Submission record says 2025; rendered HTML carries an inconsistent 2026 internal date. Citation follows the submission record.
- **[dynamics]** Craig W. Reynolds (1987), "Flocks, Herds, and Schools: A Distributed Behavioral Model." [Author's account and paper link](https://www.red3d.com/cwr/boids/).
- **[inference]** Karl Friston (2010), "The free-energy principle: a unified brain theory?" *Nature Reviews Neuroscience* 11:127-138. [Publisher abstract/key points](https://www.nature.com/articles/nrn2787).
- **[rl]** Richard S. Sutton and Andrew G. Barto (2018), *Reinforcement Learning: An Introduction*, second edition. [Author book site](http://incompleteideas.net/book/the-book-2nd.html).
- **[development]** Esther Thelen and Linda B. Smith (1994), *A Dynamic Systems Approach to the Development of Cognition and Action*. [DOI](https://doi.org/10.7551/mitpress/2524.001.0001); publisher-deposited metadata and abstract checked through Crossref.
- **[niche]** Niche construction research website (undated), "Niche construction." [Research-program definition](https://www.nicheconstruction.com/). Used for its proponents' definition, not as independent empirical validation.
- **[innovation]** W. Brian Arthur and Wolfgang Polak (2006), "The evolution of technology within a simple computer model," *Complexity* 11(5):23-31. [DOI](https://doi.org/10.1002/cplx.20130); publisher-deposited abstract checked through Crossref.
- **[collective]** Edwin Hutchins (1995), *Cognition in the Wild*. [DOI](https://doi.org/10.7551/mitpress/1881.001.0001); publisher-deposited metadata and abstract checked through Crossref.
