// Generative Reality — How Action Transforms What Can Exist
// The complete user brief was unavailable. This fourteen-chapter structure is
// a reconstruction, not a claim to reproduce that missing brief.
// This exhibition proposes a synthesis; it reports no new empirical findings.
// Cases are interpretive illustrations, not causal proof of the synthesis.

export const chapters = [
  {
    id: 'opening',
    kicker: '01 / A world of possibilities',
    title: 'Generative Reality',
    accent: 'How Action Transforms What Can Exist',
    summary: 'Human action does more than select among options. It can alter the conditions under which later options become available.',
    body: [
      'A path is cleared, a technique is learned, a public record is kept. Each action changes more than the present moment: it can reshape what someone can do next. This exhibition asks how people perceive, develop, and transform possibilities through bodies, tools, institutions, and shared environments. Its subject is human agency, not an artificial intelligence simulation.',
      'Generative reality is our proposed name for this way of attending to action and its consequences. It is not a claim that thought creates matter or that possibility is a new physical substance. Here, what can exist means practically achievable arrangements, activities, and relationships under specified material and social conditions. The exhibition connects distinct research traditions without treating them as one established theory.'
    ],
    question: 'When did something you did change what became possible afterward?',
    sourceIds: ['gibson', 'development', 'niche'],
    mode: 'field'
  },
  {
    id: 'agency',
    kicker: '02 / Acting within conditions',
    title: 'Agency Changes the Situation',
    accent: 'Choice is only part of the story',
    summary: 'Agency includes choosing, investigating, practicing, and making—and each can change a different constraint.',
    body: [
      'Choosing a route uses an existing opportunity. Finding an overlooked entrance changes what is known. Learning to climb changes a capability. Building a ramp changes the environment. These activities often overlap, but separating them helps us ask what an action actually transforms: position, knowledge, skill, material arrangements, or the rules governing access.',
      'Agency is neither unlimited freedom nor the achievement of an isolated individual. Time, resources, disability, ownership, and authority shape who can act and whose changes endure. Our proposed synthesis treats action as situated intervention rather than sovereign control. An intervention may expand some opportunities, consume others, or impose costs on people who did not choose it.'
    ],
    question: 'Which constraint would have to change for your next action to become feasible?',
    sourceIds: ['gibson', 'development', 'collective'],
    mode: 'transform'
  },
  {
    id: 'perception',
    kicker: '03 / Finding the actionable',
    title: 'Perception Opens a Route',
    accent: 'Available is not the same as noticed',
    summary: 'Recognizing an opportunity can change action without changing the physical scene.',
    body: [
      'A practiced reader sees a useful pattern in a table where a novice sees rows of marks. A walker notices a passable gap that was previously overlooked. In these cases, an opportunity may predate its recognition. Gibson’s ecological approach directs attention to information available through an organism’s engagement with its surroundings, rather than treating perception simply as the passive receipt of pictures.',
      'We distinguish a change in access to information from a change in the environment itself. This is an analytical distinction, not a claim that perception and action occur separately: looking, touching, and moving often help disclose what can be done. Nor is recognition infallible. A surface can appear supportive and fail, so perceived feasibility must remain open to correction through evidence and consequence.'
    ],
    question: 'What is present in this situation that experience has taught you to notice?',
    sourceIds: ['gibson', 'inference'],
    mode: 'perception'
  },
  {
    id: 'affordances',
    kicker: '04 / Possibility is relational',
    title: 'An Opportunity for Whom?',
    accent: 'Bodies, environments, and access',
    summary: 'An affordance concerns what an environment offers an agent with particular capabilities—not a feature in isolation.',
    body: [
      'A stairway offers different possibilities to a person walking, a wheelchair user, and someone moving a heavy load. Its dimensions alone do not settle what action is feasible. Gibson’s concept of affordances makes the relationship between environment and agent central. The same setting can support one activity while obstructing another, depending on reach, strength, equipment, and other relevant conditions.',
      'For human settings, we also need to examine permission and practical access. An unlocked room may be physically enterable but legally restricted; an accessible tool may still be unaffordable. These social constraints extend our exhibition’s analysis beyond a narrow physical example. They should not be confused with a claim that every use of the word possibility names the same kind of affordance.'
    ],
    question: 'Whose capabilities and permissions are assumed when a space is called accessible?',
    sourceIds: ['gibson', 'collective'],
    mode: 'affordance'
  },
  {
    id: 'embodiment', kicker: '05 / Becoming capable',
    title: 'The Body Is Part of the Change', accent: 'Practice transforms the actor',
    summary: 'Possibilities change as people develop ways of coordinating perception and movement.',
    body: [
      'Learning an instrument involves timing, posture, listening, touch, and coordination with an instrument and often with other people. A passage that once could not be played becomes achievable through changes in this whole activity. Developmental dynamical approaches help frame capability as something that takes shape through interacting processes over time, rather than simply adding instructions to memory.',
      'This perspective resists a division between an unchanged person and an external world of options. Fatigue, injury, assistance, and practice can all change what is feasible. Development is not necessarily steady improvement, and a skill is not transferable to every setting. An account of agency should track how capabilities are maintained and supported, not only celebrate their acquisition.'
    ],
    question: 'What can you now do that once required a different body of skill?',
    sourceIds: ['development', 'gibson'], mode: 'body'
  },
  {
    id: 'discovery', kicker: '06 / Learning what is there',
    title: 'Discovery Changes the Known', accent: 'Recognition is not construction',
    summary: 'Discovery can expand an understood field of action without creating the opportunity discovered.',
    body: [
      'Finding an unknown passage changes a traveler’s understanding of a landscape. The passage was not built by being found. This distinction matters because increased knowledge can look like an expansion of the world itself when described only from the traveler’s perspective. We ask separately what existed, what was known, and what could be reached with the available means.',
      'Real investigation is rarely so clean. A test may consume a sample, an excavation changes a site, and a conversation can change the relationship it explores. Discovery therefore names the informational contribution of an action, not a guarantee of physical noninterference. Its value depends on reliability, relevance, and whether the resulting knowledge can actually guide action.'
    ],
    question: 'Did this action create an opportunity, reveal one, or do both?',
    sourceIds: ['gibson', 'inference', 'rl'], mode: 'transform'
  },
  {
    id: 'invention', kicker: '07 / Making a different arrangement',
    title: 'Invention Changes the Available', accent: 'New combinations, consequential constraints',
    summary: 'Making can establish usable arrangements not previously available in a particular setting.',
    body: [
      'A bridge, a printing workflow, or a new agreement can make a sequence of actions practicable that was previously blocked. Invention often recombines existing materials and techniques rather than creating without precedent. Arthur and Polak’s model explores recombination in a bounded world of logic circuits; it offers a precise example, not a complete explanation of historical creativity.',
      'Novelty needs a reference point: new to a person, a community, or a documented technical tradition. Feasibility also needs a timescale and a budget. Building may use scarce materials, require maintenance, or close an alternative route. Here, generative action means a consequential transformation of conditions, not an assurance that every invention is beneficial or unprecedented.'
    ],
    question: 'What becomes feasible through this invention, and what does making it consume?',
    sourceIds: ['innovation', 'niche', 'rl'], mode: 'transform'
  },
  {
    id: 'history', kicker: '08 / Inheriting a changed world',
    title: 'Every Beginning Has a History', accent: 'Past action becomes present conditions',
    summary: 'People inherit environments shaped by earlier labor, organisms, technologies, and institutions.',
    body: [
      'Soils, roads, archives, and standards carry consequences of activity that preceded us. A maintained path makes one journey easy; an abandoned water system can make settlement precarious. Niche-construction research examines organisms modifying environments and conditions of selection. Human infrastructure raises related questions about persistence and inheritance, without making cultural history identical to biological evolution.',
      'Durable arrangements distribute both opportunity and dependence. A standard can enable coordination while excluding incompatible practices; an institution can preserve knowledge while controlling access. Historical explanation must ask who built and maintained a possibility, who benefited, and what alternatives were displaced. Present availability is an outcome to investigate, not evidence that the arrangement was inevitable.'
    ],
    question: 'Whose earlier actions are quietly making your present choices possible?',
    sourceIds: ['niche', 'collective', 'innovation'], mode: 'history'
  },
  {
    id: 'emergence', kicker: '09 / Explaining patterns',
    title: 'When a Pattern Needs Its Own Description', accent: 'More than a name for surprise',
    summary: 'Emergence asks about organized behavior across levels, not merely novelty.',
    body: [
      'Coordinated group motion can arise from repeated local interactions without a leader specifying every trajectory. Reynolds’s flocking model provides a deliberately simplified example. Such models invite us to examine how interaction rules and constraints produce organization; they do not establish that human institutions, minds, or innovations operate by the same mechanisms.',
      'Calling a result emergent should begin an inquiry rather than end it. What larger-scale description is proposed, what does it predict, and under what conditions does it fail? A recent complex-systems perspective motivates attention to causally sufficient reduced descriptions. Here that is a methodological lens, not proof that any constructed object or surprising outcome qualifies as emergence.'
    ],
    question: 'What does the larger-scale pattern explain that a list of parts does not?',
    sourceIds: ['dynamics', 'emergence'], mode: 'emergence'
  },
  {
    id: 'generativity', kicker: '10 / Possibilities with consequences',
    title: 'Making the Conditions for More', accent: 'A proposed synthesis',
    summary: 'Generativity names the capacity of an action or arrangement to support further activity.',
    body: [
      'A tool can help make another tool; a shared notation can support new collaborations; a learned technique can make another technique easier to acquire. We propose examining these sequences as changes in the conditions of subsequent action. The focus is not simply how many options appear, but which become feasible, for whom, at what cost, and for how long.',
      'This synthesis links affordances, development, environmental modification, and recombination while preserving their differences. It does not imply unlimited growth or creation beyond physical constraints. More options can mean more risk or unequal burdens. Any claim of increased generativity needs a defined comparison, a practical measure, and attention to opportunities lost as well as gained.'
    ],
    question: 'Does this change merely enable an action, or help sustain further making?',
    sourceIds: ['gibson', 'development', 'niche', 'innovation'], mode: 'generative'
  },
  {
    id: 'collective', kicker: '11 / Acting together',
    title: 'Possibility Is Often Shared Work', accent: 'Coordination is an achievement',
    summary: 'Records, roles, and infrastructure can organize capacities that no participant supplies alone.',
    body: [
      'A navigation team coordinates people, instruments, procedures, and records. Hutchins’s distributed-cognition approach examines such organized activity rather than locating every relevant cognitive process inside one individual. Clark and Chalmers ask a related but distinct philosophical question: when might a reliably integrated external resource count as part of a person’s cognitive system?',
      'Neither perspective licenses calling every crowd a mind or every shared object a cognitive component. We need to identify information flow, dependable use, correction, and task organization. We also need to ask who has authority to change the arrangement. Infrastructure can expand collective access while concentrating control, and effective coordination can coexist with exclusion or coercion.'
    ],
    question: 'What can this group accomplish only because its people and artifacts are coordinated?',
    sourceIds: ['collective', 'extended'], mode: 'collective'
  },
  {
    id: 'cases', kicker: '12 / Three situated readings',
    title: 'Soil, Print, and a Notebook', accent: 'Illustrations, not proof',
    summary: 'Three examples make different kinds of transformation visible without reducing them to one mechanism.',
    body: [
      'Darwin’s account of earthworms describes cumulative environmental modification. Gutenberg-associated printing in fifteenth-century Europe shows a consequential technical arrangement with substantial precedents elsewhere. The notebook in The Extended Mind is a philosophical thought experiment about dependable cognitive support, not a historical participant study. Their evidential status and scales differ.',
      'Read each case through a before, an activity, and an altered condition. This is an interpretive framing, not a controlled causal analysis or proof of our synthesis. Worms are not examples of deliberate human invention; printing cannot be separated from labor and institutions; and the notebook argument remains philosophically contested. These differences are part of what the comparison teaches.'
    ],
    question: 'Which part of the comparison illuminates the case, and which part breaks down?',
    sourceIds: ['niche', 'innovation', 'extended'], mode: 'cases'
  },
  {
    id: 'research', kicker: '13 / From interpretation to inquiry',
    title: 'What Would Count as Evidence?', accent: 'Separate support from proposal',
    summary: 'A useful synthesis must expose its assumptions and permit findings that count against it.',
    body: [
      'The cited literature supplies distinct concepts and arguments, not a single validation of generative reality. To investigate the proposal, specify an activity, relevant capabilities, environmental conditions, and an observation period. Compare what participants can reliably accomplish before and after an intervention, recording knowledge, resource costs, access, and alternative explanations separately.',
      'A study might compare training, information provision, and environmental redesign on the same task. It would need an appropriate comparison group, measures of retention and transfer, and attention to unequal effects. Established planning and learning approaches can represent changing environments; they are not excluded by definition. This exhibition reports no such study and claims no demonstrated improvement in understanding, performance, or prediction.'
    ],
    question: 'What observation would make you revise the claim that an intervention expanded possibility?',
    sourceIds: ['rl', 'development', 'emergence', 'innovation'], mode: 'research'
  },
  {
    id: 'horizon', kicker: '14 / Responsibility for what follows',
    title: 'What Shall We Make Possible?', accent: 'Agency includes care',
    summary: 'Which transformations deserve support, and who should decide?',
    body: [
      'A possibility is not automatically a public good. An efficient system can intensify dependence; a new route can damage a habitat; an archive can preserve knowledge while exposing vulnerable people. Evaluating generative action requires more than counting new options. We must consider consent, distribution, reversibility, maintenance, and who is able to refuse the change.',
      'The exhibition closes with a proposal for attention rather than a prediction of limitless progress: notice the conditions that enable action, trace how they were made, and ask who can help remake them. Repair, teaching, access, and stewardship may matter as much as invention. Human agency becomes more intelligible when it includes responsibility for the possibilities others will inherit.'
    ],
    question: 'Which possibility would you help sustain, for whom, and at whose cost?',
    sourceIds: ['niche', 'collective', 'extended'], mode: 'horizon'
  },
];

export const lenses = [
  {
    id: 'relational-opportunity', title: 'Affordances',
    description: 'Opportunities depend on the relationship between an environment and an agent’s capabilities.',
    connection: 'Gibson shifts attention from isolated objects to situated action; our social-access questions extend that framing.', chapter: 'affordances'
  },
  {
    id: 'active-looking', title: 'Perception in Action',
    description: 'Moving and exploring can reveal information relevant to what can be done.',
    connection: 'Ecological perception motivates distinguishing a newly noticed opportunity from a newly constructed one.', chapter: 'perception'
  },
  {
    id: 'developing-capability', title: 'Developmental Dynamics',
    description: 'Capability takes shape through interacting bodily, task, and environmental processes.',
    connection: 'Thelen and Smith motivate studying change over time rather than treating skill as a fixed possession.', chapter: 'embodiment'
  },
  {
    id: 'environmental-inheritance', title: 'Niche Construction',
    description: 'Organisms modify environments, sometimes changing conditions experienced by later generations.',
    connection: 'This research program illuminates persistent effects; cultural infrastructure is a comparison, not an identical evolutionary mechanism.', chapter: 'history'
  },
  {
    id: 'external-support', title: 'The Extended Mind',
    description: 'Reliably integrated external resources may, under a philosophical argument, constitute parts of cognition.',
    connection: 'Clark and Chalmers invite scrutiny of functional integration, not the assertion that every tool is part of a mind.', chapter: 'collective'
  },
  {
    id: 'distributed-work', title: 'Distributed Cognition',
    description: 'Cognitive organization can be investigated across people, artifacts, and procedures.',
    connection: 'Hutchins supports examining coordinated systems without assuming that every group forms a single mind.', chapter: 'collective'
  },
  {
    id: 'local-interactions', title: 'Distributed Dynamics',
    description: 'Repeated local interactions can generate organized collective motion.',
    connection: 'Reynolds supplies a bounded model of pattern formation, not evidence for a general mechanism of human creativity.', chapter: 'emergence'
  },
  {
    id: 'effective-description', title: 'Explanatory Levels',
    description: 'A larger-scale description should be assessed by what it explains or predicts within stated conditions.',
    connection: 'The cited emergence perspective motivates explicit tests of reduced descriptions rather than appeals to surprise.', chapter: 'emergence'
  },
  {
    id: 'recombination', title: 'Combinatorial Innovation',
    description: 'Retained components can become resources for constructing further arrangements.',
    connection: 'Arthur and Polak model bounded recombination; real invention also involves institutions, materials, and labor.', chapter: 'invention'
  },
  {
    id: 'learning-and-planning', title: 'Learning Through Action',
    description: 'Action can provide information as well as alter task conditions.',
    connection: 'Reinforcement learning offers comparison methods; active-inference theory offers a distinct lens, not an implemented mechanism here.', chapter: 'research'
  }
];
export const cases = [
  {
    id: 'darwin-worms',
    title: 'Earthworms: Small Actions, Accumulated Ground',
    period: '1881 publication; observations accumulated over decades',
    before: 'In The Formation of Vegetable Mould, through the Action of Worms, Darwin investigated how apparently modest animal activity contributes to the surface layer of soil. The starting point is not untouched ground: soils already reflect interacting geological, biological, and human processes.',
    action: 'Worms ingest earth, deposit castings, burrow, and draw organic material into the ground. Darwin combined observations and measurements, including attention to the gradual burial of objects, to examine the cumulative effects of these repeated activities.',
    after: 'Over time, these activities mix and redistribute material and help change surface conditions. Read through the exhibition’s lens, the case makes environmental modification and its persistence visible: later organisms encounter conditions partly shaped by earlier activity, even without a designer intending the result.',
    limit: 'This is an interpretive illustration of cumulative modification, not causal proof of our synthesis. Worms do not exemplify deliberate human agency, and Darwin’s account does not establish that worms alone produce soils or that all environmental change expands opportunities.',
    url: 'https://www.gutenberg.org/ebooks/2355',
    source: 'Charles Darwin, The Formation of Vegetable Mould, through the Action of Worms, with Observations on Their Habits (1881), via Project Gutenberg.'
  },
  {
    id: 'gutenberg-printing',
    title: 'Printing: A Reproducible Arrangement',
    period: 'Mid-fifteenth-century Europe, especially Mainz in the 1450s',
    before: 'European books circulated through manuscript production and other reproduction practices. Printing had a much longer history in East Asia: woodblock printing and movable type preceded Gutenberg. The case concerns a particular European development, not the first printing in world history.',
    action: 'Gutenberg and collaborators brought movable metal type, suitable ink, and presswork into a working system for producing pages. The consequential unit was not a single inspired object but an arrangement of materials, skilled labor, reusable components, and coordinated operations.',
    after: 'Reusable type and repeated impressions supported production of multiple copies and helped make new publishing activities practicable. Wider consequences depended on printers, financing, distribution, readership, and regulation; technical capacity did not by itself guarantee cheap books, universal literacy, or free circulation.',
    limit: 'This interpretation illustrates how a technical arrangement can alter practical possibilities. It is not causal proof that printing alone produced later intellectual or political changes. The Smithsonian overview provides context for wooden presses, not a complete global history or a controlled account of social effects.',
    url: 'https://www.si.edu/spotlight/printing-presses/wooden-presses',
    source: 'Smithsonian Institution, Wooden Presses, in the Printing Presses spotlight.'
  },
  {
    id: 'extended-notebook',
    title: 'Otto’s Notebook: A Philosophical Test',
    period: '1998 publication of The Extended Mind',
    before: 'Clark and Chalmers contrast Inga, who recalls a museum’s location from biological memory, with Otto, a hypothetical person with Alzheimer’s disease who relies on a notebook. The scenario asks how to characterize dependable information used to guide action, rather than documenting an actual clinical intervention.',
    action: 'Otto records information and routinely consults the notebook when needed. In the example, he looks up the museum’s address and goes there. The authors emphasize features such as availability, ready access, and the trusted role of recorded information in his ongoing activity.',
    after: 'Under the authors’ active-externalist argument, the integrated notebook can play a role comparable to memory and may count as part of Otto’s cognitive system. Our exhibition reads this as an invitation to examine how a stable person-artifact relationship supports action, not as evidence that cognition occupies every external aid.',
    limit: 'This is a contested philosophical thought experiment, not an empirical before-and-after study or causal proof of generative reality. The conclusion depends on the argument and stipulated integration; a misplaced, inaccessible, or untrusted notebook would not straightforwardly satisfy the same conditions.',
    url: 'https://consc.net/papers/extended.html',
    source: 'Andy Clark and David J. Chalmers, The Extended Mind, Analysis 58(1), 1998, pp. 7–19; author-hosted text.'
  }
];
