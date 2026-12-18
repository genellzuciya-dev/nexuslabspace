/* The Ecology of Care: card data. One source of truth for all card copy.
   Edit text here; index.html renders everything from this file.
   Examples written "Lead: text" show the lead in bold. */
window.ECOLOGY_OF_CARE = {
  collections: [
    { id: "loss", letter: "A", title: "Living with Loss", short: "Loss", color: "var(--c-loss)",
      human: "How do I continue living when someone foundational to my life is gone?",
      nature: "How does nature maintain continuity following the loss of something foundational to its existence?",
      themes: "Remembrance · Continuity · Complementary care" },
    { id: "restoration", letter: "B", title: "Creating Conditions for Restoration", short: "Restoration", color: "var(--c-restoration)",
      human: "How does nature deal with depression, regardless of its origin?",
      nature: "How does nature sustain essential functions, regulate internal processes and create conditions for restoring functioning during and after disruption?",
      themes: "Sustaining · Regulating · Restoring" },
    { id: "receiving", letter: "C", title: "Creating Conditions for Receiving", short: "Receiving", color: "var(--c-receiving)",
      human: "How can I make it easier for nourishment or care to reach me?",
      nature: "How does nature make essential resources accessible without requiring repeated, energetically demanding efforts to acquire them?",
      themes: "Requesting · Improving · Repaying · Coordinating" }
  ],
  cards: [
    {
      id: "01", collection: "loss", organism: "African savanna elephant", scientificName: "Loxodonta africana",
      theme: "Remembrance", heading: "Make room for remembrance",
      observation: "African elephants sometimes revisit the remains of other elephants long after death, investigating bones and tusks through touch and smell.",
      question: "How does nature continue interacting with traces of life after death?",
      biology: [
        "Researchers have observed elephants returning to the remains of other elephants, even after considerable time has passed. Experiments show particular interest in elephant skulls and ivory.",
        "Scientists are still investigating why. These observations do not establish that elephants selectively mourn specific relatives."
      ],
      functionLabel: "Proposed",
      function: "To acquire information from persistent environmental traces.",
      designPrinciple: "Integrate opportunities to encounter meaningful traces of the past into the rhythms of everyday life.",
      lifeIntro: "Remembering your father doesn’t have to be something you set aside time for. His memory can accompany the things you already do.",
      examples: [
        "His favorite music can accompany your commute.",
        "His photograph can sit beside your study materials.",
        "A familiar meal can become a quiet moment of connection.",
        "His favorite mug can become part of your morning routine.",
        "Friends and family can send you memories of him without expecting a response."
      ],
      closing: "Bereavement research recognizes that maintaining a connection with someone who has died can be part of adapting to loss. There can be room for both remembrance and everyday life, without either needing to displace the other.",
      takeaway: "Your father’s memory can remain part of your everyday life as you continue living.",
      supporterMessage: "Send a favorite memory or photograph of my father. I may not respond immediately, but I appreciate receiving it.",
      scienceTopics: "Elephant thanatology · Continuing bonds · Dual Process Model",
      researchNotes: "These observations describe behavior. They do not show human-like grief or a preference for a family’s own matriarch. Continuing bonds are one option, not a requirement.",
      citations: [
        { text: "McComb, Baker & Moss (2006). African elephants show high levels of interest in the skulls and ivory of their own species. Biology Letters.", url: "https://doi.org/10.1098/rsbl.2005.0400" },
        { text: "Goldenberg & Wittemyer (2020). Elephant behavior toward the dead: a review and insights from field observations. Primates.", url: "https://doi.org/10.1007/s10329-019-00766-5" },
        { text: "Klass, Silverman & Nickman, eds. (1996). Continuing Bonds: New Understandings of Grief. Taylor & Francis." }
      ],
      artPath: "art/card-01.jpg", artStatus: "approved-crop",
      alt: "An elephant walks through tall golden grass beside a weathered elephant skull, acacia trees and a large sun behind it."
    },
    {
      id: "02", collection: "loss", organism: "Quaking aspen", scientificName: "Populus tremuloides",
      theme: "Continuity", heading: "Continue from a living foundation",
      observation: "What appears to be a forest of individual aspen trees can be a single living organism connected beneath the ground. When individual trunks die, surviving roots can continue supporting life and producing new shoots.",
      question: "How does nature carry forward what remains after loss?",
      biology: [
        "Quaking aspens can produce stems from established root systems through root suckering. Although individual trunks have finite lifespans, an underlying clonal organism can persist across generations of stems.",
        "Surviving roots contain stored resources that can support new shoots when conditions are favorable. Loss of one trunk need not erase the living foundation."
      ],
      function: "To maintain biological continuity and regenerate structures from surviving tissues.",
      designPrinciple: "Preserve and draw upon enduring foundations to maintain continuity following loss.",
      lifeIntro: "Your father’s contributions extend beyond his physical presence. His knowledge, humor, expressions, traditions and ways of seeing the world may already be woven into who you are.",
      examples: [
        "A familiar expression of his might naturally find its way into your conversations.",
        "Something he taught you might help you approach a difficult challenge during your studies.",
        "A pastime, tradition or skill he shared can remain part of everyday life.",
        "Family and friends can share stories about parts of his life you may not have known.",
        "Qualities you admired in him may already be present in how you move through the world."
      ],
      closing: "You don’t need to accomplish anything extraordinary to honor your father. What he contributed to your life can remain part of your foundation, even on days when simply getting through the day is enough.",
      takeaway: "You are not starting from nothing. You carry a living foundation.",
      supporterMessage: "Share something my father taught you, a story about his life or a quality you recognize in both of us. I would love to discover more of the ways his influence continues to exist.",
      scienceTopics: "Clonal regeneration · Root suckering · Continuing bonds",
      researchNotes: "Not every disturbance triggers regrowth, and not every stand is one connected clone. Loss is not presented here as a path to personal growth.",
      citations: [
        { text: "Farmer (1962). Aspen root sucker formation and apical dominance. Forest Science 8(4): 403–410.", url: "https://research.fs.usda.gov/treesearch/42985" },
        { text: "Schier, Jones & Winokur (1985). Vegetative regeneration. In Aspen: Ecology and Management in the Western United States, USDA Forest Service RM-GTR-119.", url: "https://webarchive.library.unt.edu/eot2008/20080925130810/http:/www.fs.fed.us/rm/pubs_rm/rm_gtr119/rm_gtr119_029_033.pdf" },
        { text: "Klass, Silverman & Nickman, eds. (1996). Continuing Bonds: New Understandings of Grief. Taylor & Francis." }
      ],
      artPath: "art/card-02.jpg", artStatus: "approved-crop",
      alt: "White aspen trunks with bright leaves above ground; below, a network of roots connects an old stump to a young shoot."
    },
    {
      id: "03", collection: "loss", organism: "Lemon leaf", scientificName: "Citrus limon",
      theme: "Complementary support", heading: "Allow nourishment to take new pathways",
      observation: "A lemon leaf contains a network of interconnected veins. In a laboratory experiment, researchers cut its main vein and observed fluid moving around the damaged area to reach the leaf’s tip.",
      question: "How does nature keep essential resources flowing when a primary pathway is lost?",
      biology: [
        "Unlike a simple branching network, a lemon leaf’s veins form interconnected loops. These loops provide alternative pathways that allow fluid to travel around localized damage.",
        "Surrounding connections can help maintain resource distribution when an established pathway is interrupted."
      ],
      function: "To maintain resource distribution following localized network damage.",
      designPrinciple: "Establish interconnected pathways that allow essential resources to reach their destination through alternative routes.",
      lifeIntro: "Your father may have been someone you turned to for advice, encouragement, reassurance or companionship. No one can replace him. Different people can offer different kinds of care.",
      examples: [
        "Emotional support: A friend can study beside you, listen without trying to fix your grief or share memories of your father.",
        "Practical support: A relative or neighbor can drop off a meal, pick up groceries or handle an errand while you prepare for exams.",
        "Informational support: An adviser or mentor can help navigate deadlines, exam accommodations and university resources.",
        "Shared understanding: Someone who has experienced a similar loss may offer companionship without requiring explanations."
      ],
      closing: "You don’t have to coordinate all of this yourself. The people around you can each offer something specific, in ways that respect your needs and energy.",
      takeaway: "Your father is irreplaceable. Receiving care from others does not replace him. It helps sustain you while you grieve.",
      supporterMessage: "Spend time with me without trying to fix my grief. Offer one specific way to help, and please keep checking in even after the first few weeks have passed.",
      scienceTopics: "Reticulate venation · Hydraulic redundancy · Complementary social support",
      researchNotes: "The dye experiment is separate from the mathematical model in the same paper. Loops do not make a leaf immune to all damage, and social support does not guarantee recovery.",
      citations: [
        { text: "Katifori, Szöllősi & Magnasco (2010). Damage and fluctuations induce loops in optimal transport networks. Physical Review Letters 104, 048704.", url: "https://doi.org/10.1103/PhysRevLett.104.048704" }
      ],
      artPath: "art/card-03.jpg", artStatus: "approved-crop",
      alt: "A glowing green lemon leaf with a cut on its main vein; arrows show flow detouring around the cut through smaller veins. Lemons and white blossoms surround it."
    },
    {
      id: "04", collection: "restoration", organism: "Emperor penguin", scientificName: "Aptenodytes forsteri",
      theme: "Sustaining", heading: "Create conditions that conserve energy",
      observation: "During the Antarctic winter, male emperor penguins endure months without feeding. By huddling together, they create a warmer shared environment, reducing the energy each individual needs to survive.",
      question: "How does nature sustain essential functions without exhausting limited energy reserves?",
      biology: [
        "Emperor penguins form dynamic huddles that shelter individuals from wind, reduce exposure to cold and create a shared microclimate.",
        "Researchers estimate that penguins free to huddle have a metabolic rate about 21% lower, on average, than penguins unable to huddle effectively. Rather than generating more energy, they modify the conditions that determine how much they need."
      ],
      function: "To sustain essential physiological processes under resource constraints.",
      designPrinciple: "Modify surrounding conditions to reduce the energy required to maintain essential functions.",
      lifeIntro: "Depression and the pressures of preparing for exams can make even familiar activities feel more demanding. Rather than expecting yourself to find more energy, some of the demands surrounding you can become smaller.",
      examples: [
        "Make nourishment accessible: Someone can bring a prepared meal when cooking feels overwhelming.",
        "Reduce everyday responsibilities: Friends or family can help with groceries, laundry, transportation or errands.",
        "Adjust academic demands: Classmates can share revision materials, and an adviser can explore flexible deadlines or exam accommodations.",
        "Create restorative surroundings: A quiet, comfortable space with natural light can offer somewhere to rest.",
        "Protect your capacity: Nonessential commitments can wait, leaving room for sleep, professional care and well-being."
      ],
      closing: "The energy you conserve doesn’t need to be redirected toward accomplishing something else. It can simply be yours.",
      takeaway: "Your surroundings can change to accommodate your capacity. You don’t always have to change yourself to accommodate your surroundings.",
      supporterMessage: "Help make my surroundings less demanding. Offer to take care of one responsibility without expecting me to organize it or use the energy I gain to be productive.",
      scienceTopics: "Collective thermoregulation · Huddle microclimates · Energy conservation",
      researchNotes: "The 21% figure is an average estimate from one research program, not a universal value. Depression is not presented as adaptive fasting or energy conservation.",
      citations: [
        { text: "Gilbert, Blanc, Le Maho & Ancel (2008). Energy saving processes in huddling emperor penguins: from experiments to theory. Journal of Experimental Biology.", url: "https://doi.org/10.1242/jeb.005785" },
        { text: "Gilbert, Robertson, Le Maho, Naito & Ancel (2006). Huddling behavior in emperor penguins: dynamics of huddling. Physiology & Behavior.", url: "https://doi.org/10.1016/j.physbeh.2006.04.024" }
      ],
      artPath: "art/card-04.jpg", artStatus: "approved-crop",
      alt: "Seen from above, a tight huddle of emperor penguins glows warm yellow and pink at its center, surrounded by blue snow and mountains."
    },
    {
      id: "05", collection: "restoration", organism: "Prairie vole", scientificName: "Microtus ochrogaster",
      theme: "Regulating", heading: "Regulate through connection",
      observation: "Prairie voles form enduring social bonds. These relationships influence more than their behavior. They can also influence how their bodies respond to stress.",
      question: "How does nature use social relationships to help regulate internal processes during periods of distress?",
      biology: [
        "In laboratory studies, prairie voles housed alone for several weeks showed less interest in normally rewarding experiences.",
        "In separate experiments, female prairie voles recovering from a stressor alongside bonded partners showed lower stress hormone levels and fewer anxiety-like behaviors than those recovering alone. Oxytocin signaling in the hypothalamus contributed to this response."
      ],
      function: "To regulate physiological stress responses through social interactions.",
      designPrinciple: "Couple internal regulatory processes with supportive external relationships.",
      lifeIntro: "When experiencing depression, familiar activities may feel less rewarding. Even spending time with other people can require considerable energy. Yet connection doesn’t have to involve conversation, emotional disclosure or active participation.",
      examples: [
        "Share space: Someone can study, read or work quietly alongside you.",
        "Share familiar experiences: Watch a movie or listen to music without entertaining anyone.",
        "Share moments of quiet: Someone can accompany you on a walk or sit outdoors without expecting conversation.",
        "Be included without expectations: Friends can invite you without requiring you to participate in a particular way.",
        "Receive companionship during difficult moments: Someone you trust can accompany you while accessing professional mental health care."
      ],
      closing: "Human research suggests that the quality of connection matters. Comfortable company may help buffer everyday stress. Connection can be available without becoming another responsibility.",
      takeaway: "You don’t have to feel better to be in the company of someone who cares about you.",
      supporterMessage: "Sometimes I may not have the energy to talk, smile or participate. Your company can still be welcome. Please make space for me as I am, without expecting me to feel differently.",
      scienceTopics: "Social buffering · Neuroendocrine regulation · Oxytocin signaling · Anhedonia",
      researchNotes: "Short-term stress buffering is not recovery from clinical depression. Depression-like behavior in animals is not clinical human depression, and oxytocin is not a standalone cure.",
      citations: [
        { text: "Smith & Wang (2014). Hypothalamic oxytocin mediates social buffering of the stress response. Biological Psychiatry.", url: "https://doi.org/10.1016/j.biopsych.2013.09.017" },
        { text: "Grippo, Cushing & Carter (2007). Depression-like behavior and stressor-induced neuroendocrine activation in female prairie voles exposed to chronic social isolation. Psychosomatic Medicine.", url: "https://doi.org/10.1097/PSY.0b013e31802f054b" }
      ],
      artPath: "art/card-05.jpg", artStatus: "approved-crop",
      alt: "Two prairie voles rest with their faces touching in an underground nest, surrounded by roots, grasses and wildflowers."
    },
    {
      id: "06", collection: "restoration", organism: "Long-tailed macaque", scientificName: "Macaca fascicularis",
      theme: "Restoring", heading: "Rediscover through play",
      observation: "In Bali, long-tailed macaques have been observed playing with stones in 36 different ways. This spontaneous exploration occurs in both juveniles and adults.",
      question: "How does nature create opportunities for sensory exploration, play and renewed engagement?",
      biology: [
        "Long-tailed macaques spontaneously rub, roll, tap, turn and manipulate stones. Their playful movements share patterns with complex foraging behaviors.",
        "One proposed function of this play is to develop and maintain sensory and motor capabilities. They explore interactions between movement, objects and sensory feedback without an immediate practical goal."
      ],
      functionLabel: "Proposed",
      function: "To express and potentially maintain sensorimotor capabilities through self-directed play.",
      designPrinciple: "Provide accessible opportunities for self-directed exploration through varied sensory feedback and freedom of interaction.",
      lifeIntro: "Depression can change how you experience the world. Familiar activities may feel less rewarding, and curiosity and motivation may become difficult to access. Exploration needn’t begin with motivation: sometimes it begins with a sound, texture or small movement. Your fiddle offers an entire world of sensory experiences within reach.",
      examples: [
        "Discover through sound: Draw the bow across an open string; explore speed, pressure, angle and vibration.",
        "Discover through movement: Experiment with two notes, a rhythm or an open-string drone. Scratchy sounds can be part of discovery.",
        "Play without a purpose: No need to practice a whole tune, improve technique or prepare for a performance.",
        "Follow curiosity: Listen to an old-time tune, compare versions or experiment with a small phrase.",
        "Let music become a bridge: If you feel drawn to it, a beginner-friendly old-time jam or slow session can be a place to listen, learn or play without needing much conversation."
      ],
      closing: "Recreational music-making can offer sensory engagement, absorption, expression and connection. Your fiddle doesn’t have to become another thing to accomplish. It can simply be something to explore.",
      takeaway: "You don’t have to make something beautiful to experience something interesting.",
      supporterMessage: "Share a tune with me. Invite me to listen or play without expecting me to perform. Let music be something we can explore together, without expectations.",
      scienceTopics: "Object play · Sensorimotor play · Musical reward · Participatory music",
      researchNotes: "The sensorimotor function is proposed, not established. Object play is not evidence of depression recovery, and fiddle play here is not music therapy.",
      citations: [
        { text: "Pelletier et al. (2017). Behavior systems approach to object play: stone handling repertoire as a measure of propensity for complex foraging and percussive tool use in the genus Macaca. Animal Behavior and Cognition 4(4). Open access.", url: "https://www.animalbehaviorandcognition.org/uploads/journals/17/AB&C_2017_Vol4(4)_Pelletier_et_al.pdf" }
      ],
      artPath: "art/card-06.jpg", artStatus: "approved-crop",
      alt: "A long-tailed macaque sits among tropical plants and hibiscus flowers, turning a round stone over in its hands."
    },
    {
      id: "07", collection: "receiving", organism: "Namib fog-basking beetle", scientificName: "Onymacris unguicularis",
      theme: "Receiving without requesting", heading: "Receive what is already flowing",
      observation: "In the Namib Desert, coastal fog carries precious moisture inland. When fog arrives, the fog-basking beetle climbs a sand dune, faces into the wind and lowers its head to collect water.",
      question: "How does nature access essential resources already flowing through its surroundings?",
      biology: [
        "The beetle positions its body at approximately 23 degrees to the horizontal, facing into incoming fog. Water droplets accumulate on the body, merge and flow toward the mouth with assistance from gravity.",
        "In a four-species comparison, researchers found behavior more important than structural adaptations for this species’ fog collection. The beetle intercepts moisture already moving through its environment."
      ],
      function: "To intercept and channel existing environmental moisture flows.",
      designPrinciple: "Align points of access with existing resource flows to reduce the effort required to acquire essential resources.",
      lifeIntro: "Receiving support can require more energy than you have available. Recognizing what you need, reaching out, explaining yourself and coordinating help can become responsibilities. But not every resource needs to begin with your effort.",
      examples: [
        "Experiences already exist: Music being played, gardens being cared for, knowledge being shared, communities gathering. A library, an open old-time jam or a quiet public garden can offer something to receive without creating it.",
        "Care can flow through existing routines: An extra portion of a meal already being prepared; notes shared without a new request, a fiddle tune sent your way, an open invitation without an RSVP.",
        "Care can arrive without a conversation: A familiar song, a thoughtful message or a meal left at a pre-agreed place.",
        "Receiving does not create immediate obligations: Appreciate a gesture without immediately responding, accept an invitation without staying the whole time, or decline without explaining."
      ],
      closing: "You remain free to receive what feels welcome and decline what doesn’t.",
      takeaway: "Not all care needs to begin with a request.",
      supporterMessage: "Please don’t always wait for me to ask. If there’s a way to include me in something you’re already doing, offer it gently. Make room for me to receive without expecting me to coordinate, reciprocate or respond immediately.",
      scienceTopics: "Fog harvesting · Behavioral positioning · Resource flows · Autonomy",
      researchNotes: "This species is Onymacris unguicularis, not Stenocara. Its back is smooth with lengthwise grooves; the hydrophilic-bumps story belongs to a different beetle. Fog basking takes active climbing and posture, so it is not cost-free. The comparison does not rule out every structural effect.",
      citations: [
        { text: "Nørgaard & Dacke (2010). Fog-basking behaviour and water collection efficiency in Namib Desert darkling beetles. Frontiers in Zoology 7:23. Open access.", url: "https://doi.org/10.1186/1742-9994-7-23" },
        { text: "Hamilton & Seely (1976). Fog basking by the Namib Desert beetle, Onymacris unguicularis. Nature 262.", url: "https://doi.org/10.1038/262284a0" }
      ],
      artPath: "art/card-07.jpg", artStatus: "revised illustration: Onymacris unguicularis, grooved elytra, headstand",
      alt: "On a sand dune in drifting fog, a dark beetle with lengthwise grooves on its back stands head-down on long legs, droplets beading along the grooves."
    },
    {
      id: "08", collection: "receiving", organism: "Resurrection plant", scientificName: "Selaginella lepidophylla",
      theme: "Receiving without pressure to improve", heading: "Unfold without expectations",
      observation: "During extended periods without water, the resurrection plant curls inward, forming a protective structure around living tissues. When moisture returns, its stems gradually unfold. Unfolding and the recovery of living processes are not the same thing.",
      question: "How does nature create conditions for renewed activity without requiring every process to resume at once?",
      biology: [
        "The plant’s stems contain layers of tissue that respond differently to moisture. As water becomes scarce, they curl inward, shielding vulnerable tissues from harsh light and heat.",
        "When water returns, stems unfold through a physical, hydration-driven process that does not require active metabolism. Recovery of living processes depends on additional cellular mechanisms that preserve viability. Visible unfolding and internal physiological recovery are distinct."
      ],
      function: "Protect living tissues during resource scarcity while preserving capacity to resume physiological activity.",
      designPrinciple: "Preserve internal viability and enable different functions to resume without requiring simultaneous reactivation.",
      lifeIntro: "Receiving care doesn’t mean you have to demonstrate that it’s working. Expectations to feel better, become more social or return to familiar activities can become another source of pressure.",
      examples: [
        "You can enjoy a moment without feeling better overall: Laughing, sharing a meal or playing a tune doesn’t mean everything else has changed.",
        "You can receive kindness without displaying happiness: Someone’s company can be welcome even without smiling or talking.",
        "You can change your mind: Accepting an invitation today doesn’t oblige you to accept tomorrow.",
        "You don’t have to provide evidence of improvement: Kindness can be meaningful without an immediate or visible change."
      ],
      closing: "There is room for you to experience whatever you’re experiencing.",
      takeaway: "You don’t have to feel better to be worthy of continued care.",
      supporterMessage: "Please make room for me as I am. Share moments without expecting them to change how I feel. Let me enjoy something without interpreting it as a sign everything is better. Your care can be welcome even when I don’t have a visible response.",
      scienceTopics: "Desiccation tolerance · Hydration-driven movement · Functional gradients · Autonomy-supportive care",
      researchNotes: "Depression is not dormancy. Mechanical unfolding also occurs in dead tissue, which is why it cannot serve as evidence of recovery. No species-specific recovery timeline is claimed.",
      citations: [
        { text: "Rafsanjani, Brulé, Western & Pasini (2015). Hydro-responsive curling of the resurrection plant Selaginella lepidophylla. Scientific Reports 5:8064. Open access.", url: "https://doi.org/10.1038/srep08064" },
        { text: "Brulé, Rafsanjani, Asgari, Western & Pasini (2019). Three-dimensional functional gradients direct stem curling in the resurrection plant Selaginella lepidophylla. Journal of the Royal Society Interface.", url: "https://doi.org/10.1098/rsif.2019.0454" }
      ],
      artPath: "art/card-08.jpg", artStatus: "approved-crop",
      alt: "On desert ground, a resurrection plant curled into a tight patterned ball sits in front of the same plant opened up and green."
    },
    {
      id: "09", collection: "receiving", organism: "Common vampire bat", scientificName: "Desmodus rotundus",
      theme: "Receiving without indebtedness", heading: "Receive without keeping score",
      observation: "Common vampire bats sometimes return to their roost without securing a meal. Established social partners can share a portion of their nourishment, helping sustain individuals experiencing a temporary resource shortage.",
      question: "How does nature sustain individuals whose capacity to acquire and contribute resources fluctuates over time?",
      biology: [
        "Common vampire bats rely on frequent meals. When an individual is unsuccessful in feeding, established partners may share nourishment through regurgitation. In controlled studies, a bat could receive food from several donors.",
        "Particularly among females, relationships develop through repeated social interactions, grooming and food sharing. Previous assistance predicts sharing over time; immediate equivalent exchange is not required."
      ],
      function: "Buffer individual resource shortages through cooperative resource sharing.",
      designPrinciple: "Distribute resources across established relationships to accommodate fluctuations in individual capacity without demanding immediate equivalent contributions.",
      lifeIntro: "Receiving kindness can bring an unexpected feeling of responsibility. You might wonder when you can return a favor, whether you’ve expressed enough gratitude or whether you’re contributing enough to a friendship. But meaningful relationships needn’t be measured through individual exchanges.",
      examples: [
        "You can receive without returning a favor: A meal, a ride or a thoughtful gift needn’t lead to an immediate counter-offer.",
        "Gratitude doesn’t have to become a task: No perfect thank-you message or demonstration is required.",
        "Your company isn’t something you owe: Accepting kindness doesn’t oblige you to attend gatherings or answer calls.",
        "Your capacity to contribute can fluctuate: Your place in a friendship needn’t depend on what you can currently contribute.",
        "Care can be a gift rather than an exchange: Kindness does not need to become a future responsibility."
      ],
      closing: "",
      takeaway: "You are allowed to receive more than you give. Your worth is not measured by what you can return.",
      supporterMessage: "When you offer me something, please let it be freely given. Help me feel that I don’t need to repay kindness through favors, gratitude, availability or participation. Remind me my place in your life isn’t dependent on what I can do for you.",
      scienceTopics: "Cooperative food sharing · Social bonds · Reciprocity · Relational norms",
      researchNotes: "In bats, past help does predict future sharing, so their sharing is reciprocal over the long term. Bats are not unconditionally altruistic, and long-term inability to reciprocate has not been tested. Evidence comes mostly from females and captive colonies. Care without debt is a human ethical extension, not a claim about bats.",
      citations: [
        { text: "Carter & Wilkinson (2013). Food sharing in vampire bats: reciprocal help predicts donations more than relatedness or harassment. Proceedings of the Royal Society B 280.", url: "https://doi.org/10.1098/rspb.2012.2573" },
        { text: "Carter & Wilkinson (2015). Social benefits of non-kin food sharing by female vampire bats. Proceedings of the Royal Society B 282.", url: "https://doi.org/10.1098/rspb.2015.2524" }
      ],
      artPath: "art/card-09.jpg", artStatus: "approved-crop",
      alt: "Two vampire bats rest close together in a cave under a full moon, one with its wing wrapped around the other."
    },
    {
      id: "10", collection: "receiving", organism: "Arbuscular mycorrhizal fungus", scientificName: "Rhizophagus irregularis",
      theme: "Receiving without coordinating", heading: "Extend your reach",
      observation: "Beneath the soil, fine fungal filaments extend beyond the reach of plant roots, accessing nutrients in spaces roots cannot directly reach. Through symbiosis, plant and fungus exchange essential resources.",
      question: "How does nature extend access to essential resources beyond an individual’s direct reach?",
      biology: [
        "Plant roots absorb nutrients from surrounding soil; some can become depleted within their immediate reach. Fine fungal filaments called hyphae extend beyond these areas and reach smaller soil spaces.",
        "Inside root cortical cells, branching arbuscules provide interfaces for exchange. The fungus supplies mineral nutrients, especially phosphorus, while receiving plant-derived carbon compounds, including fats the fungus cannot make itself."
      ],
      function: "Extend access to limiting nutrients through symbiotic relationships.",
      designPrinciple: "Extend resource access through complementary networks that reach beyond an individual’s direct capacity.",
      lifeIntro: "Sometimes the resources you need are available, but accessing them requires considerable energy. Finding information, comparing options, making appointments and coordinating assistance can be overwhelming. You don’t have to navigate every pathway independently.",
      examples: [
        "Make information easier to receive: With permission, a trusted person can research university resources, accommodations or mental health services and bring a few clear options.",
        "Help with the steps in between: Someone can organize paperwork, help navigate forms, arrange appointments or sit beside you during a difficult call.",
        "Coordinate care: With your permission, someone can organize offers of meals, transportation or practical assistance so you don’t manage multiple conversations.",
        "Make interests accessible: Someone can find beginner-friendly fiddle gatherings, recordings or learning resources without expecting you to pursue them.",
        "Keep choices yours: You decide what assistance is welcome, what information is private and which opportunities you want to explore."
      ],
      closing: "Someone can make a pathway accessible without deciding whether you should take it.",
      takeaway: "You don’t have to navigate every pathway yourself to remain in charge of where you’re going.",
      supporterMessage: "Help me bridge the distance between resources that exist and my ability to access them. With my permission, simplify options, help coordinate details and respect what I keep private. Extend my reach without taking away my choices.",
      scienceTopics: "Mycorrhizal symbiosis · Hyphal networks · Arbuscules · Nutrient exchange · Administrative burden",
      researchNotes: "Benefits depend on context, so no universal nutrient percentages are given. This card does not claim that common mycorrhizal networks share resources between plants. Direct studies of humans navigating care systems remain a source gap.",
      citations: [
        { text: "Smith, Jakobsen, Grønlund & Smith (2011). Roles of arbuscular mycorrhizas in plant phosphorus nutrition. Plant Physiology 156.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3135927" },
        { text: "Luginbuehl et al. (2017). Fatty acids in arbuscular mycorrhizal fungi are synthesized by the host plant. Science 356.", url: "https://doi.org/10.1126/science.aan0081" }
      ],
      artPath: "art/card-10.jpg", artStatus: "hold: morphology revision requested",
      alt: "Underground, a golden root is wrapped in fine glowing fungal threads; a close-up circle shows branching arbuscules inside a root cell, labeled carbon from the plant and nutrients to the plant."
    }
  ],
  /* Artwork from the original card designs, by card id.
     frontBottom: art along the bottom of the front. backTop: art in the top corner of the back.
     inset: a picture inside Biological insight (layout "circle" floats right, "figure" spans the width).
     backBottom: art at the end of the back ("right" sits to the right, otherwise full width). */
  art: {
    "01": { frontBottom: "art/deco/fbot-01.webp", backTop: "art/deco/btop-01.webp" },
    "02": { backTop: "art/deco/btop-02.webp" },
    "03": { frontBottom: "art/deco/fbot-03.webp", backTop: "art/deco/btop-03.webp" },
    "04": { frontBottom: "art/deco/fbot-04.webp", backTop: "art/deco/btop-04.webp" },
    "05": { frontBottom: "art/deco/fbot-05.webp", backTop: "art/deco/btop-05.webp" },
    "06": { frontBottom: "art/deco/fbot-06.webp", backTop: "art/deco/btop-06.webp", backBottom: "art/deco/bbot-06.webp", backBottomLayout: "right" },
    "07": { frontBottom: "art/deco/fbot-07.webp", backTop: "art/deco/btop-07.webp", backBottom: "art/deco/bbot-07.webp" },
    "08": { frontBottom: "art/deco/fbot-08.webp", backBottom: "art/deco/bbot-08.webp",
            inset: { src: "art/deco/inset-08.webp", layout: "figure", alt: "The resurrection plant shown twice: curled into a tight ball, then opened flat and green.", captions: ["Dehydrated (curled, protected)", "Rehydrated (unfolded, receptive)"] } },
    "09": { frontBottom: "art/deco/fbot-09.webp", backBottom: "art/deco/bbot-09.webp",
            inset: { src: "art/deco/inset-09.webp", layout: "circle", alt: "Close-up of two vampire bats grooming each other.", captions: ["Social bonding (allogrooming) strengthens cooperative relationships."] } },
    "10": { frontBottom: "art/deco/fbot-10.webp", backBottom: "art/deco/bbot-10.webp",
            inset: { src: "art/deco/inset-10.webp", layout: "circle", alt: "Close-up of a branching arbuscule inside a root cell.", captions: ["Arbuscule: the nutrient exchange interface inside a root cell."] } }
  }
};
