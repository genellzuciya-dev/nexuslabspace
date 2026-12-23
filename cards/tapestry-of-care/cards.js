/* Tapestry of Care: card data. One source of truth for all card copy.
   Written for anyone grieving a loved one: no named relationship, gender, job or hobby.
   Edit text here; index.html renders everything from this file.
   Examples written "Lead: text" show the lead in bold. */
window.TAPESTRY_OF_CARE = {
  /* How each card translates its biology. Each card's "translation" field uses one of these keys. */
  translations: {
    functional: { label: "Functional Translation", approach: "Biomimicry" },
    reflective: { label: "Reflective Translation", approach: "Bioinspiration" }
  },
  collections: [
    { id: "loss", letter: "A", title: "Living with Loss", support: "Death, Grief and Remembrance", short: "Living with Loss", color: "var(--c-loss)",
      human: "How do I continue living when someone foundational to my life is gone?",
      nature: "How does nature maintain continuity following the loss of something foundational to its existence?",
      themes: "Remembrance · Continuity · Adaptation" },
    { id: "restoration", letter: "B", title: "Creating Conditions for Restoration", support: "Exhaustion, Overwhelm, Loneliness, Loss of Joy, Depression", short: "Restoration", color: "var(--c-restoration)",
      human: "How does nature deal with depression, regardless of its origin?",
      nature: "How does nature sustain essential functions, regulate internal processes and create conditions for restoring functioning during and after disruption?",
      themes: "Sustaining · Regulation · Reengagement · Flexibility" },
    { id: "receiving", letter: "C", title: "Creating Conditions for Receiving", support: "Asking for Help, Accepting Care and Support", short: "Receiving", color: "var(--c-receiving)",
      human: "How can I make it easier for nourishment or care to reach me?",
      nature: "How does nature make essential resources accessible without requiring repeated, energetically demanding efforts to acquire them?",
      themes: "Accessibility · Acceptance · Provisioning · Interdependence · Responsiveness" }
  ],
  cards: [
    {
      id: "01", translation: "reflective", collection: "loss", organism: "African savanna elephant", scientificName: "Loxodonta africana",
      theme: "Remembrance", heading: "Make room for remembrance",
      observation: "African elephants sometimes revisit the remains of other elephants long after death, investigating bones and tusks through touch and smell.",
      question: "How does nature continue interacting with traces of life after death?",
      biology: [
        "Researchers have observed elephants returning to the remains of other elephants, even after considerable time has passed. Experiments show particular interest in elephant skulls and ivory.",
        "Scientists are still investigating why. These observations do not establish that elephants selectively mourn specific relatives."
      ],
      functionLabel: "Proposed",
      function: "Explore the physical traces that remain after a life has ended.",
      designPrinciple: "Integrate opportunities to encounter meaningful traces of the past into the rhythms of everyday life.",
      lifeIntro: "Remembering your loved one doesn’t have to be something you set aside time for. Their memory can accompany the things you already do.",
      examples: [
        "Their favorite music can accompany a drive or a walk.",
        "Their photograph can sit somewhere you pass each day.",
        "A familiar meal can become a quiet moment of connection.",
        "Their favorite mug can become part of your morning routine.",
        "Friends and family can send you memories of them without expecting a response."
      ],
      closing: "Bereavement research recognizes that maintaining a connection with someone who has died can be part of adapting to loss. There can be room for both remembrance and everyday life, without either needing to displace the other.",
      takeaway: "Your loved one’s memory can remain part of your everyday life as you continue living.",
      supporterMessage: "Send a favorite memory or photograph of my loved one. I may not respond immediately, but I appreciate receiving it.",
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
      id: "02", translation: "functional", collection: "loss", organism: "Great tit", scientificName: "Parus major",
      theme: "Continuity", heading: "What is shared can live on",
      observation: "In a field experiment, wild great tits learned a new way of opening a feeding puzzle from other birds. The local tradition persisted into the following winter, even though many members of the group had changed.",
      question: "How does nature preserve knowledge when the individuals who carry it are no longer present?",
      biology: [
        "In 2015, researchers introduced two trained birds into each experimental group. The new technique spread to an average of 75% of the birds.",
        "The next winter, the established traditions persisted in the groups retested, even though many of the birds in them were new."
      ],
      function: "Pass learned knowledge from one community member to another, allowing shared traditions to continue even as the community changes over time.",
      mechanism: "Social learning, with birds adopting and keeping the technique most common in their group.",
      designPrinciple: "Distribute knowledge across a community so it can persist beyond its original source.",
      lifeIntro: "Your loved one shared different parts of themselves with different people. A friend might remember a story you’ve never heard. A relative might know a favorite recipe. Someone who spent time with them might remember a habit, a joke or a kindness. And you may already carry expressions, habits and ways of seeing the world that came from them.",
      examples: [],
      closing: "These pieces of their life exist across a community, not just within you. You don’t have to remember everything or carry their legacy alone.",
      takeaway: "You are not the sole keeper of your loved one’s memory.",
      supporterMessage: "Share a small story, expression, tradition or something you learned from my loved one. There’s no need to wait for me to ask or expect an immediate response.",
      scienceTopics: "Cultural transmission · Social learning · Conformity",
      researchNotes: "The tradition here is a foraging technique, not a memory of a specific bird. Persistence came mainly from birds conforming to the most common local technique. This is a study of great tits in Wytham Woods, near Oxford; it is not a claim about how human grief works.",
      citations: [
        { text: "Aplin, Farine, Morand-Ferron, Cockburn, Thornton & Sheldon (2015). Experimentally induced innovations lead to persistent culture via conformity in wild birds. Nature 518: 538–541.", url: "https://doi.org/10.1038/nature13998" },
        { text: "Author manuscript (free to read).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4344839" }
      ],
      artPath: "art/card-02.jpg", artStatus: "approved-crop",
      alt: "Two great tits work at a wooden puzzle box with a red door and a blue door on a mossy stump, mealworms inside, while more great tits watch from oak branches."
    },
    {
      id: "03", translation: "functional", collection: "loss", organism: "Lemon leaf", scientificName: "Citrus limon",
      theme: "Adaptation", heading: "Allow nourishment to take new pathways",
      observation: "A lemon leaf contains a network of interconnected veins. In a laboratory experiment, researchers cut its main vein and observed fluid moving around the damaged area to reach the leaf’s tip.",
      question: "How does nature keep essential resources flowing when a primary pathway is lost?",
      biology: [
        "Unlike a simple branching network, a lemon leaf’s veins form interconnected loops. These loops provide alternative pathways that allow fluid to travel around localized damage.",
        "Surrounding connections can help maintain resource distribution when an established pathway is interrupted."
      ],
      function: "Keep essential resources flowing through alternative pathways when a usual pathway is interrupted.",
      designPrinciple: "Establish interconnected pathways that allow essential resources to reach their destination through alternative routes.",
      lifeIntro: "Your loved one may have been someone you turned to for advice, encouragement, reassurance or companionship. No one can replace them. Different people can offer different kinds of care.",
      examples: [
        "Emotional support: A friend can sit beside you, listen without trying to fix your grief or share memories of your loved one.",
        "Practical support: A relative or neighbor can drop off a meal, pick up groceries or handle an errand while you rest.",
        "Informational support: Someone who knows the process can help navigate paperwork, time away from work or school, and local grief resources.",
        "Shared understanding: Someone who has experienced a similar loss may offer companionship without requiring explanations."
      ],
      closing: "You don’t have to coordinate all of this yourself. The people around you can each offer something specific, in ways that respect your needs and energy.",
      takeaway: "Your loved one is irreplaceable. Receiving care from others does not replace them. It helps sustain you while you grieve.",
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
      id: "04", translation: "functional", collection: "restoration", organism: "Emperor penguin", scientificName: "Aptenodytes forsteri",
      theme: "Sustaining", heading: "Create conditions that conserve energy",
      observation: "During the Antarctic winter, male emperor penguins endure months without feeding. By huddling together, they create a warmer shared environment, reducing the energy each individual needs to survive.",
      question: "How does nature sustain essential functions without exhausting limited energy reserves?",
      biology: [
        "Emperor penguins form dynamic huddles that shelter individuals from wind, reduce exposure to cold and create a shared microclimate.",
        "Researchers estimate that penguins free to huddle have a metabolic rate about 21% lower, on average, than penguins unable to huddle effectively. Rather than generating more energy, they modify the conditions that determine how much they need."
      ],
      function: "Conserve energy by creating shared conditions that make essential needs easier to meet.",
      designPrinciple: "Modify surrounding conditions to reduce the energy required to maintain essential functions.",
      lifeIntro: "Depression and the pressures of daily life can make even familiar activities feel more demanding. Rather than expecting yourself to find more energy, some of the demands surrounding you can become smaller.",
      examples: [
        "Make nourishment accessible: Someone can bring a prepared meal when cooking feels overwhelming.",
        "Reduce everyday responsibilities: Friends or family can help with groceries, laundry, transportation or errands.",
        "Adjust work or school demands: A coworker or classmate can cover a task, and a manager or adviser can explore flexible deadlines or time away.",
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
      id: "05", translation: "functional", collection: "restoration", organism: "Prairie vole", scientificName: "Microtus ochrogaster",
      theme: "Regulation", heading: "Regulate through connection",
      observation: "Prairie voles form enduring social bonds. These relationships influence more than their behavior. They can also influence how their bodies respond to stress.",
      question: "How does nature use social relationships to help regulate internal processes during periods of distress?",
      biology: [
        "In laboratory studies, prairie voles housed alone for several weeks showed less interest in normally rewarding experiences.",
        "In separate experiments, female prairie voles recovering from a stressor alongside bonded partners showed lower stress hormone levels and fewer anxiety-like behaviors than those recovering alone. Oxytocin signaling in the hypothalamus contributed to this response."
      ],
      function: "Help regulate the body’s response to stress through supportive social connections.",
      designPrinciple: "Couple internal regulatory processes with supportive external relationships.",
      lifeIntro: "When experiencing depression, familiar activities may feel less rewarding. Even spending time with other people can require considerable energy. Yet connection doesn’t have to involve conversation, emotional disclosure or active participation.",
      examples: [
        "Share space: Someone can read, cook or work quietly alongside you.",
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
      id: "06", translation: "functional", collection: "restoration", organism: "European starling", scientificName: "Sturnus vulgaris",
      theme: "Reengagement", heading: "Make room for enjoyment without pressure",
      observation: "European starlings sing outside the breeding season, often within flocks, without directing their songs at a mate or rival. Research links this singing to intrinsic reward.",
      question: "How does nature sustain engagement without requiring an immediate external reward?",
      biology: [
        "Experiments show that starlings develop a preference for places associated with undirected singing. Further research implicates endogenous opioid signaling in facilitating this behavior."
      ],
      function: "Sustain engagement through the rewarding qualities of an activity itself.",
      mechanism: "Intrinsic reward.",
      designPrinciple: "Make potentially rewarding activities accessible without attaching performance demands or requiring external validation.",
      lifeIntro: "Something you enjoy doesn’t always have to be something you’re working to master. Singing, drawing, gardening or playing an instrument can also be explored simply for the experience of doing it.",
      examples: [
        "Keep what you need somewhere accessible, rather than packed away.",
        "Hum a familiar melody, fill a page with color or put your hands in the soil.",
        "Spend a few moments with it without needing to finish anything or improve a skill.",
        "If a gathering appeals to you, watch, listen or join in whenever comfortable."
      ],
      closing: "There is no required duration, frequency or outcome. If an activity doesn’t bring you enjoyment today, you haven’t failed at anything. Activities like these can complement care, not replace it.",
      takeaway: "Not everything you do needs to lead somewhere. Some experiences are worth having simply for themselves.",
      supporterMessage: "Send me a song I might enjoy, or invite me to something without any expectation that I attend or take part.",
      scienceTopics: "Intrinsic reward · Undirected song · Conditioned place preference · Opioid signaling",
      researchNotes: "Reward was measured with a conditioned place preference test in captive starlings. The opioid work shows these signals help drive this kind of song; it says nothing about human medicines and is not advice about them. Bird song is not presented as a treatment for depression.",
      citations: [
        { text: "Riters & Stevenson (2012). Reward and vocal production: song-associated place preference in songbirds. Physiology & Behavior 106: 87–94. Free to read.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3314114" },
        { text: "Stevenson et al. (2020). Endogenous opioids facilitate intrinsically-rewarded birdsong. Scientific Reports 10: 11083. Open access.", url: "https://doi.org/10.1038/s41598-020-67684-1" }
      ],
      artPath: "art/card-06.jpg", artStatus: "approved-crop",
      alt: "A speckled, iridescent European starling sings on a lichen-covered branch at sunset, with more starlings perched in the trees behind it."
    },
    {
      id: "07", translation: "functional", collection: "restoration", organism: "Western honeybee", scientificName: "Apis mellifera",
      theme: "Flexibility", heading: "Allow responsibilities to shift",
      observation: "Honeybee workers usually progress from nursing to foraging as they age. When colony conditions change, some older foragers can return to nursing duties.",
      question: "How does nature reorganize responsibilities when conditions change?",
      biology: [
        "Experiments show that honeybee worker roles are flexible. When nurse bees are removed, older foragers can revert to nursing. Changes in colony conditions influence behavioral and physiological development."
      ],
      function: "Keep essential work going by allowing responsibilities to shift as the needs of the community change.",
      mechanism: "Adaptive division of labor.",
      designPrinciple: "Adjust the distribution, timing and scope of responsibilities to match available capacity.",
      lifeIntro: "The expectations placed upon you may have remained the same, even though your circumstances have changed. Some responsibilities could be adjusted rather than carried at their usual intensity:",
      examples: [
        "Work or school deadlines may be flexible.",
        "Shared household tasks can be temporarily redistributed.",
        "Nonessential commitments can be postponed.",
        "With your permission, a trusted person, manager or adviser could help coordinate adjustments."
      ],
      closing: "You don’t need to reorganize your entire life at once. Even one temporarily adjusted responsibility can create more breathing room.",
      takeaway: "When your capacity changes, your responsibilities can change too.",
      supporterMessage: "Help me identify one responsibility that could be postponed, simplified or shared. With my permission, help coordinate that adjustment without making it another task for me.",
      scienceTopics: "Division of labor · Behavioral reversion · Task allocation · Epigenetic plasticity",
      researchNotes: "In the reversion experiments, only some foragers returned to nursing (about half in the 2012 study), and age affected how likely a bee was to switch. The 2012 study found that brain DNA methylation changes reversed along with the role. These are colony experiments with induced nurse shortages, not observations of every hive.",
      citations: [
        { text: "Robinson, Page, Strambi & Strambi (1992). Colony integration in honey bees: mechanisms of behavioral reversion. Ethology 90: 336–348.", url: "https://doi.org/10.1111/j.1439-0310.1992.tb00844.x" },
        { text: "Herb et al. (2012). Reversible switching between epigenetic states in honeybee behavioral subcastes. Nature Neuroscience 15: 1371–1373. Free to read.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3518384" }
      ],
      artPath: "art/card-07.jpg", artStatus: "approved-crop",
      alt: "Honeybee workers on golden honeycomb, one leaning into a cell to tend a pale larva while others work nearby."
    },
    {
      id: "08", translation: "functional", collection: "receiving", organism: "Namib fog-basking beetle", scientificName: "Onymacris unguicularis",
      theme: "Accessibility", heading: "Receive what is already flowing",
      observation: "In the Namib Desert, coastal fog carries precious moisture inland. When fog arrives, the fog-basking beetle climbs a sand dune, faces into the wind and lowers its head to collect water.",
      question: "How does nature access essential resources already flowing through its surroundings?",
      biology: [
        "The beetle positions its body at approximately 23 degrees to the horizontal, facing into incoming fog. Water droplets accumulate on the body, merge and flow toward the mouth with assistance from gravity.",
        "In a four-species comparison, researchers found behavior more important than structural adaptations for this species’ fog collection. The beetle intercepts moisture already moving through its environment."
      ],
      function: "Access essential resources already flowing through the surroundings.",
      designPrinciple: "Align points of access with existing resource flows to reduce the effort required to acquire essential resources.",
      lifeIntro: "Receiving support can require more energy than you have available. Recognizing what you need, reaching out, explaining yourself and coordinating help can become responsibilities. But not every resource needs to begin with your effort.",
      examples: [
        "Experiences already exist: Music being played, gardens being cared for, knowledge being shared, communities gathering. A library, a free concert or a quiet public garden can offer something to receive without creating it.",
        "Care can flow through existing routines: An extra portion of a meal already being prepared; a ride offered on a trip already planned, a song sent your way, an open invitation without an RSVP.",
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
      artPath: "art/card-08.jpg", artStatus: "revised illustration: Onymacris unguicularis, grooved elytra, headstand",
      alt: "On a sand dune in drifting fog, a dark beetle with lengthwise grooves on its back stands head-down on long legs, droplets beading along the grooves."
    },
    {
      id: "09", translation: "reflective", collection: "receiving", organism: "Resurrection plant", scientificName: "Selaginella lepidophylla",
      theme: "Acceptance", heading: "Unfold without expectations",
      observation: "During extended periods without water, the resurrection plant curls inward, forming a protective structure around living tissues. When moisture returns, its stems gradually unfold. Unfolding and the recovery of living processes are not the same thing.",
      question: "How does nature create conditions for renewed activity without requiring every process to resume at once?",
      biology: [
        "The plant’s stems contain layers of tissue that respond differently to moisture. As water becomes scarce, they curl inward, shielding vulnerable tissues from harsh light and heat.",
        "When water returns, stems unfold through a physical, hydration-driven process that does not require active metabolism. Recovery of living processes depends on additional cellular mechanisms that preserve viability. Visible unfolding and internal physiological recovery are distinct."
      ],
      function: "Preserve the ability to resume living processes when favorable conditions return.",
      designPrinciple: "Preserve internal viability and enable different functions to resume without requiring simultaneous reactivation.",
      lifeIntro: "Receiving care doesn’t mean you have to demonstrate that it’s working. Expectations to feel better, become more social or return to familiar activities can become another source of pressure.",
      examples: [
        "You can enjoy a moment without feeling better overall: Laughing, sharing a meal or enjoying a song doesn’t mean everything else has changed.",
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
      artPath: "art/card-09.jpg", artStatus: "approved-crop",
      alt: "On desert ground, a resurrection plant curled into a tight patterned ball sits in front of the same plant opened up and green."
    },
    {
      id: "10", translation: "functional", collection: "receiving", organism: "Resident killer whale", scientificName: "Orcinus orca",
      theme: "Provisioning", heading: "Receive without immediate repayment",
      observation: "Northern resident killer whales live in enduring family groups. They frequently share fish with close maternal relatives, even when food is not returned in equal amounts.",
      question: "How does nature distribute resources without requiring an equivalent contribution in return?",
      biology: [
        "A 2016 study found that prey sharing was concentrated among maternal relatives, with adult females most likely to share. Researchers found no evidence of direct, equivalent reciprocity. Sustained provisioning can carry costs for providers."
      ],
      function: "Sustain family members through shared nourishment, even when individual contributions are unequal.",
      mechanism: "Kin-directed food provisioning.",
      designPrinciple: "Allow resources to flow asymmetrically within enduring relationships while respecting the capacity of those providing them.",
      lifeIntro: "Not every meaningful relationship operates as an exchange. Psychologists distinguish communal relationships, where people respond to one another’s needs, from relationships based on equivalent repayment. If someone offers you a meal, shares their time or makes your day easier, it doesn’t necessarily create a debt.",
      examples: [
        "Accept a meal without needing to prepare one in return.",
        "Receive kindness without immediately offering something equivalent.",
        "A simple thank-you can be enough.",
        "Let others decide what they have the capacity to give."
      ],
      closing: "There may be periods when you have more capacity to give, and others when you need more support. Neither determines your worth.",
      takeaway: "You don’t have to give as much as you receive at every moment in your life.",
      supporterMessage: "When offering me support, let me know that repayment isn’t expected. Please give within your own capacity, so I can receive without worrying that you are neglecting yourself.",
      scienceTopics: "Kin-directed food sharing · Asymmetric provisioning · Caregiver capacity · Communal relationships",
      researchNotes: "The sharing study followed northern resident killer whales for 12 years; most sharing went to close maternal kin, often a mother’s offspring. The cost study was in southern resident killer whales: mothers who kept caring for adult sons had fewer calves. Care without debt and respect for a caregiver’s limits are the human side of this card, not claims about whales.",
      citations: [
        { text: "Wright, Stredulinsky, Ellis & Ford (2016). Kin-directed food sharing promotes lifetime natal philopatry of both sexes in a population of fish-eating killer whales, Orcinus orca. Animal Behaviour 115: 81–95. Open access.", url: "https://doi.org/10.1016/j.anbehav.2016.02.025" },
        { text: "Weiss et al. (2023). Costly lifetime maternal investment in killer whales. Current Biology 33: 744–748. Open access.", url: "https://doi.org/10.1016/j.cub.2022.12.057" },
        { text: "Clark & Mills (1979). Interpersonal attraction in exchange and communal relationships. Journal of Personality and Social Psychology 37: 12–24.", url: "https://clarkrelationshiplab.yale.edu/sites/default/files/files/Interpersonal%20attraction%20in%20exchance%20and%20commual%20relationships.pdf" }
      ],
      artPath: "art/card-10.jpg", artStatus: "approved-crop",
      alt: "Underwater among kelp and sunbeams, an adult killer whale carries a salmon in its mouth while a younger whale swims close beside it and another whale passes above."
    },
    {
      id: "11", translation: "functional", collection: "receiving", organism: "Arbuscular mycorrhizal fungus", scientificName: "Rhizophagus irregularis",
      theme: "Interdependence", heading: "Extend your reach",
      observation: "Beneath the soil, fine fungal filaments extend beyond the reach of plant roots, accessing nutrients in spaces roots cannot directly reach. Through symbiosis, plant and fungus exchange essential resources.",
      question: "How does nature extend access to essential resources beyond an individual’s direct reach?",
      biology: [
        "Plant roots absorb nutrients from surrounding soil; some can become depleted within their immediate reach. Fine fungal filaments called hyphae extend beyond these areas and reach smaller soil spaces.",
        "Inside root cortical cells, branching arbuscules provide interfaces for exchange. The fungus supplies mineral nutrients, especially phosphorus, while receiving plant-derived carbon compounds, including fats the fungus cannot make itself."
      ],
      function: "Extend access to essential resources through interconnected relationships and resource exchange.",
      designPrinciple: "Extend resource access through complementary networks that reach beyond an individual’s direct capacity.",
      lifeIntro: "Sometimes the resources you need are available, but accessing them requires considerable energy. Finding information, comparing options, making appointments and coordinating assistance can be overwhelming. You don’t have to navigate every pathway independently.",
      examples: [
        "Make information easier to receive: With permission, a trusted person can research grief support, time away from work or school, or mental health services and bring a few clear options.",
        "Help with the steps in between: Someone can organize paperwork, help navigate forms, arrange appointments or sit beside you during a difficult call.",
        "Coordinate care: With your permission, someone can organize offers of meals, transportation or practical assistance so you don’t manage multiple conversations.",
        "Make interests accessible: Someone can find local gatherings, classes or recordings you might like without expecting you to pursue them.",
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
      artPath: "art/card-11.jpg", artStatus: "hold: morphology revision requested",
      alt: "Underground, a golden root is wrapped in fine glowing fungal threads; a close-up circle shows branching arbuscules inside a root cell, labeled carbon from the plant and nutrients to the plant."
    },
    {
      id: "12", translation: "functional", collection: "receiving", organism: "Matabele ant", scientificName: "Megaponera analis",
      theme: "Responsiveness", heading: "Match care to the need",
      observation: "Matabele ants tend the wounds of injured nestmates. When wounds become infected, workers selectively apply antimicrobial secretions that help the injured ants survive.",
      question: "How does nature adapt the support it provides to the needs of an individual?",
      biology: [
        "A 2023 study showed that workers distinguish infected from uninfected wounds. They apply antimicrobial secretions from their metapleural glands, helping more of the infected ants survive. Changes in surface chemicals may help them detect infection."
      ],
      function: "Support survival and recovery by adapting care to changing needs.",
      mechanism: "Chemical cues and targeted wound care.",
      designPrinciple: "Match the type and timing of assistance to an individual’s needs while distributing responsibility for providing care.",
      lifeIntro: "Your needs may change from one day to the next. Sometimes companionship might be helpful. Other times, having fewer things to manage might be more valuable. With your permission, people who care about you might:",
      examples: [
        "Take on one recurring errand for a few weeks.",
        "Leave a prepared meal without expecting a visit.",
        "Offer quiet companionship while you rest or work, without expecting conversation.",
        "Continue including you in invitations without requiring a response."
      ],
      closing: "You can receive what is useful, decline what isn’t, and change your preferences as your needs change.",
      takeaway: "You don’t have to be responsible for coordinating all the care you receive.",
      supporterMessage: "Offer something specific that might make my day easier. Respect my preferences, and make it easy to accept or decline without needing to explain.",
      scienceTopics: "Social wound care · Antimicrobial secretions · Chemical cues · Responsive social support",
      researchNotes: "In the 2023 study, treatment of infected wounds cut mortality by about 90%. The surface-chemical change is the likely cue, not a confirmed one. In people, research finds that support helps most when it responds to what the person actually needs, which is the human side of this card.",
      citations: [
        { text: "Frank et al. (2023). Targeted treatment of injured nestmates with antimicrobial compounds in an ant society. Nature Communications 14: 8446. Open access.", url: "https://doi.org/10.1038/s41467-023-43885-w" },
        { text: "Frank, Wehrhahn & Linsenmair (2018). Wound treatment and selective help in a termite-hunting ant. Proceedings of the Royal Society B 285: 20172457. Free to read.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5829198" },
        { text: "Maisel & Gable (2009). The paradox of received social support: the importance of responsiveness. Psychological Science 20: 928–932.", url: "https://labs.psych.ucsb.edu/gable/shelly/sites/labs.psych.ucsb.edu.gable.shelly/files/pubs/maisel_gable_2009.pdf" }
      ],
      artPath: "art/card-12.jpg", artStatus: "approved-crop",
      alt: "Two large black Matabele ants face each other inside a pink and yellow soil tunnel, one leaning in toward the other, with a third ant behind them."
    }
  ],
  /* Artwork from the original card designs, by card id.
     frontBottom: art along the bottom of the front. backTop: art in the top corner of the back.
     inset: a picture inside Biological insight (layout "circle" floats right, "figure" spans the width).
     backBottom: art at the end of the back ("right" sits to the right, otherwise full width). */
  art: {
    "01": { frontBottom: "art/deco/fbot-01.webp", backTop: "art/deco/btop-01.webp" },
    "02": { frontBottom: "art/deco/fbot-02.webp", backTop: "art/deco/btop-02.webp" },
    "03": { frontBottom: "art/deco/fbot-03.webp", backTop: "art/deco/btop-03.webp" },
    "04": { frontBottom: "art/deco/fbot-04.webp", backTop: "art/deco/btop-04.webp" },
    "05": { frontBottom: "art/deco/fbot-05.webp", backTop: "art/deco/btop-05.webp" },
    "06": { frontBottom: "art/deco/fbot-06.webp", backTop: "art/deco/btop-06.webp" },
    "07": { frontBottom: "art/deco/fbot-07.webp", backTop: "art/deco/btop-07.webp" },
    "08": { frontBottom: "art/deco/fbot-08.webp", backTop: "art/deco/btop-08.webp", backBottom: "art/deco/bbot-08.webp" },
    "09": { frontBottom: "art/deco/fbot-09.webp", backBottom: "art/deco/bbot-09.webp",
            inset: { src: "art/deco/inset-09.webp", layout: "figure", alt: "The resurrection plant shown twice: curled into a tight ball, then opened flat and green.", captions: ["Dehydrated (curled, protected)", "Rehydrated (unfolded, receptive)"] } },
    "10": { frontBottom: "art/deco/fbot-10.webp", backTop: "art/deco/btop-10.webp" },
    "11": { frontBottom: "art/deco/fbot-11.webp", backBottom: "art/deco/bbot-11.webp",
            inset: { src: "art/deco/inset-11.webp", layout: "circle", alt: "Close-up of a branching arbuscule inside a root cell.", captions: ["Arbuscule: the nutrient exchange interface inside a root cell."] } },
    "12": { frontBottom: "art/deco/fbot-12.webp", backTop: "art/deco/btop-12.webp" }
  }
};
