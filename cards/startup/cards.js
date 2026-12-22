/* Questions for Nature, Discovery Edition: The Startup Ecosystem.
   One source of truth for all card copy. index.html renders everything from this file.
   To add a card: change its status to "published" and fill in the same fields as the cards above it.
   Cards marked "forthcoming" show a name only. */
window.STARTUP_DISCOVERY = {
  translations: {
    functional: { label: "Functional translation", text: "Abstracts a documented biological mechanism into a transferable design principle." },
    reflective: { label: "Reflective translation", text: "Uses observations or stories from nature as prompts for reflection without claiming a direct functional mechanism." }
  },
  categories: [
    { id: "find-support", letter: "A", title: "Find Support", color: "#2546C7", ink: "#fff" },
    { id: "test-small", letter: "B", title: "Test Small", color: "#FF5048", ink: "#191822" },
    { id: "build-reserves", letter: "C", title: "Build Reserves", color: "#C4ED35", ink: "#191822" }
  ],
  cards: [
    {
      id: "01", slug: "mississippi-kite", status: "published", category: "find-support", translation: "functional",
      name: "Mississippi kite", scientificName: "Ictinia mississippiensis", functionWord: "Regulating",
      art: { front: "art/mississippi-kite-front.jpg", back: "art/mississippi-kite-back.jpg",
        frontAlt: "Risograph illustration of an adult Mississippi kite sheltering a white, downy chick in a nest of red twigs, with a yellow sun behind.",
        backAlt: "Risograph illustration of a grown Mississippi kite flying past a yellow sun." },
      front: "Mississippi kite chicks hatch helpless and covered in white down. During early development, their parents provide warmth and shade, protecting them from changing environmental conditions.",
      question: "But how does that support change as the chick grows?",
      headline: "Support evolves with growth.",
      science: "In a study of nine nests, overnight brooding became intermittent at two nests during week three and ended at most nests during week four. No brooding was recorded during week five. Rain also extended female nest attendance.",
      principle: "Adapt the type, intensity, and duration of support to the changing needs of a developing system.",
      ask: "What kind of support would help you grow into your next stage?",
      explore: "Identify one capability you’re developing within your business. Explore what resources, relationships, or expertise could support its growth.",
      references: [
        { short: "Bader & Bednarz", source: "Journal of Raptor Research 2011", url: "https://doi.org/10.3356/JRR-10-71.1", onCard: true,
          full: "Bader, T. J., & Bednarz, J. C. (2011). Parental Care and Diet of Mississippi Kites (Ictinia mississippiensis) in Eastern Arkansas. Journal of Raptor Research, 45(2), 109–118.",
          note: "See page 113, Table 1 and Figure 1." },
        { url: "https://www.allaboutbirds.org/guide/Mississippi_Kite/", full: "Cornell Lab of Ornithology. Mississippi Kite. All About Birds.", note: "Supplementary natural history." }
      ],
      limits: [
        "The study documents parental behavior. It did not directly measure when chicks can regulate their own temperature.",
        "The research summary was reviewed from a transcription of the relevant findings, not the full publication."
      ]
    },
    {
      id: "02", slug: "rock-ant", status: "published", category: "find-support", translation: "functional",
      name: "Rock ant", scientificName: "Temnothorax albipennis", functionWord: "Guiding",
      art: { front: "art/rock-ant-front.jpg", back: "art/rock-ant-back.jpg",
        frontAlt: "Risograph illustration of two rock ants walking up a slope. The follower’s antennae touch the leader.",
        backAlt: "Risograph close-up of a rock ant’s head and antennae." },
      front: "When a rock ant discovers a food source or suitable new nest, it can guide another ant along the route. Rather than carrying its nestmate to the destination, it leads it in a process called tandem running.",
      question: "How does a follower learn to find its own way?",
      headline: "Guidance is a two-way exchange.",
      science: "The follower maintains antennal contact while learning landmarks along the route. The leader monitors the follower as they travel. In one study, 19 of 74 successful tandem runs were led by former followers. Repeated independent journeys helped ants refine their routes.",
      principle: "Pair responsive guidance with opportunities for independent practice to develop transferable knowledge.",
      ask: "What could you learn today that you might guide someone through tomorrow?",
      explore: "Identify a capability you want to develop. Explore how mentorship, feedback, and independent experimentation could help you build knowledge that you can eventually share with others.",
      references: [
        { short: "Sasaki et al.", source: "Journal of Experimental Biology 2020", url: "https://doi.org/10.1242/jeb.221408", onCard: true,
          full: "Sasaki, T., Danczak, L., Thompson, B., Morshed, T., & Pratt, S. C. (2020). Route learning during tandem running in the rock ant Temnothorax albipennis. Journal of Experimental Biology, 223, jeb221408.",
          note: "Source of the 19 of 74 figure." },
        { short: "Richardson et al.", source: "Proceedings of the Royal Society B 2018", url: "https://doi.org/10.1098/rspb.2017.2726", onCard: true,
          full: "Richardson, T. O., et al. (2018). The influence of the few: a stable ‘oligarchy’ controls information flow in house-hunting ants. Proceedings of the Royal Society B, 285, 20172726." }
      ],
      limits: ["The 19 of 74 figure counts successful tandem runs led by former followers. It is not the percentage of followers who became leaders."]
    },
    {
      id: "03", slug: "slime-mold", status: "published", category: "test-small", translation: "functional",
      name: "Slime mold", scientificName: "Physarum polycephalum", functionWord: "Prioritizing",
      art: { front: "art/slime-mold-front.jpg", back: "art/slime-mold-back.jpg",
        frontAlt: "Risograph illustration of a yellow slime mold spreading in fans and branching tubes between oat flakes.",
        backAlt: "Risograph close-up of thick yellow slime mold tubes with thinner branches beside an oat flake." },
      front: "In an experiment, researchers arranged 36 food sources to represent cities around Tokyo. Within 26 hours, a slime mold formed a transport network with efficiency comparable to that of the Tokyo railway system.",
      question: "How does it discover which pathways are worth maintaining?",
      headline: "Exploration informs focus.",
      science: "The slime mold explores widely before consolidating its network. Tubes carrying more internal fluid tend to thicken, while others shrink and their material is recycled. Some additional connections remain, providing alternative routes if a pathway is disrupted.",
      principle: "Use feedback to concentrate resources on promising pathways while preserving connections that support resilience.",
      ask: "What could you discover by testing small before investing big?",
      explore: "Experiment with a few promising ideas. Notice which generate learning, demand, or meaningful connections. Let those discoveries guide your next investment while keeping valuable alternatives open.",
      references: [
        { short: "Tero et al.", source: "Science 2010", url: "https://doi.org/10.1126/science.1177894", onCard: true,
          full: "Tero, A., et al. (2010). Rules for Biologically Inspired Adaptive Network Design. Science, 327(5964), 439–442.",
          extra: { label: "PubMed record", url: "https://pubmed.ncbi.nlm.nih.gov/20093467/" } },
        { short: "Fricker et al.", source: "Adaptive Networks 2009", url: "https://doi.org/10.1007/978-3-642-01284-6_4", onCard: true,
          full: "Fricker, M. D., Boddy, L., Nakagaki, T., & Bebber, D. P. (2009). Adaptive Biological Networks. In Adaptive Networks, pp. 51–70." }
      ],
      limits: [
        "The 26 hours come from one experimental time-lapse. They are not a universal time for forming a network.",
        "Transport efficiency was comparable, but the Tokyo railway network performed better in fault tolerance.",
        "The experiment observed the organism itself. The published rules for how tubes grow and shrink are a mathematical model of that behavior."
      ]
    },
    {
      id: "04", slug: "texas-storks-bill", status: "published", category: "test-small", translation: "functional",
      name: "Texas stork’s bill", scientificName: "Erodium texanum", functionWord: "Hedging",
      art: { front: "art/texas-storks-bill-front.jpg", back: "art/texas-storks-bill-back.jpg",
        frontAlt: "Risograph illustration of a Texas stork’s bill plant with purple flowers and long, pointed fruits in the desert, with dormant seeds in the soil beside its roots.",
        backAlt: "Risograph close-up of a five-petaled purple Texas stork’s bill flower." },
      front: "Winter rains bring annual wildflowers to life in the Sonoran Desert. Yet even when conditions favor germination, some viable seeds remain dormant beneath the soil, preserving opportunities for future seasons.",
      question: "Why don’t all the seeds germinate when the rain arrives?",
      headline: "Not everything needs to bloom at once.",
      science: "Desert annuals distribute reproductive risk across years through seed dormancy. A 25-year study of nine Sonoran Desert annual species, including Texas stork’s bill, examined how persistent seed banks and differing responses to weather contribute to population persistence.",
      principle: "Distribute commitments across time while preserving resources for future opportunities.",
      ask: "What could you plant now and allow to bloom later?",
      explore: "Consider the ideas you’re developing. Explore how staggering their launches could create room for learning, adaptation, and future opportunities.",
      references: [
        { short: "Angert et al.", source: "PNAS 2009", url: "https://doi.org/10.1073/pnas.0904512106", onCard: true,
          full: "Angert, A. L., Huxman, T. E., Chesson, P., & Venable, D. L. (2009). Functional tradeoffs determine species coexistence via the storage effect. Proceedings of the National Academy of Sciences, 106(28), 11641–11645.",
          extra: { label: "Open-access full text", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2710622/" } },
        { short: "Pake & Venable", source: "Ecology 1996", url: "https://doi.org/10.2307/2265540", onCard: true,
          full: "Pake, C. E., & Venable, D. L. (1996). Seed banks in desert annuals: Implications for persistence and coexistence in variable environments. Ecology, 77(5), 1427–1435.",
          note: "Reviewed at the abstract level. It documents between-year seed banks in 17 Sonoran Desert annual species." }
      ],
      limits: [
        "These are findings about a community of desert annuals. They do not give a germination rate for Texas stork’s bill.",
        "Bet-hedging describes how a species spreads its own reproductive risk across years. The storage effect is broader: it describes how seed banks and different responses to weather help several species coexist.",
        "Seeds do not predict the weather. Germination depends on rainfall, temperature and each seed’s dormancy."
      ]
    },
    {
      id: "05", slug: "long-beaked-storks-bill", status: "published", category: "test-small", translation: "functional",
      name: "Long-beaked stork’s bill", shortLines: ["Long-beaked", "stork’s bill"], scientificName: "Erodium gruinum", functionWord: "Anchoring",
      art: { front: "art/long-beaked-storks-bill-front.jpg",
        frontAlt: "Risograph illustration of a stork’s bill seed standing tip down on stony ground, with a tightly twisted, hairy awn that extends into a long, curved tail." },
      /* Optional: a labeled drawing and step sequence. When present, it takes the place of the small back image. Marker x and y are percentages of the drawing. */
      figure: {
        image: "art/long-beaked-storks-bill-anatomy.jpg",
        alt: "Drawing of the seed: a pointed capsule, a tightly twisted awn with fine hairs, and a long, curved tail.",
        labels: [
          { x: 64, y: 12, name: "Hygroscopic awn", text: "coils and uncoils with humidity" },
          { x: 75.5, y: 47, name: "Backward-pointing hairs", text: "resist withdrawal" },
          { x: 83, y: 83, name: "Seed capsule", text: "with pointed tip" }
        ],
        steps: [
          { image: "art/long-beaked-storks-bill-step-1.jpg", name: "Searching", alt: "The seed lies on the soil surface with its tail raised." },
          { image: "art/long-beaked-storks-bill-step-2.jpg", name: "Drilling", alt: "The seed points down into a crevice as the awn coils." },
          { image: "art/long-beaked-storks-bill-step-3.jpg", name: "Anchoring", alt: "The seed and the twisted part of the awn sit deeper in the soil." }
        ]
      },
      front: "A stork’s bill seed can move across the ground and work its way into the soil without muscles or motors. The movement is powered by something that naturally changes throughout the day.",
      question: "How does a seed plant itself?",
      headline: "Build in the ability to take root.",
      science: "As humidity rises and falls, the seed’s spiral appendage coils and uncoils. Against suitable soil crevices, this movement helps drive the seed into the ground. Backward-pointing hairs resist withdrawal, helping each cycle build upon the last.",
      principle: "Harness recurring environmental changes to generate progress, and incorporate mechanisms that preserve each gain.",
      ask: "What could help your business take root a little deeper each day?",
      explore: "Identify something that happens regularly in your business. Explore how each occurrence could build lasting knowledge, strengthen relationships, or create reusable resources.",
      references: [
        { short: "Abraham et al.", source: "J. R. Soc. Interface 2012", url: "https://doi.org/10.1098/rsif.2011.0395", onCard: true,
          full: "Abraham, Y., Tamburu, C., Klein, E., Dunlop, J. W. C., Fratzl, P., Raviv, U., & Elbaum, R. (2012). Tilted cellulose arrangement as a novel mechanism for hygroscopic coiling in the stork’s bill awn. Journal of the Royal Society Interface, 9(69), 640–647.",
          note: "Studied Erodium gruinum: how the awn coils, and the one-way hairs on its coiling part.",
          extra: { label: "Open-access full text", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3284132/" } },
        { short: "Ronzan et al.", source: "Scientific Reports 2025", url: "https://doi.org/10.1038/s41598-025-09186-6", onCard: true,
          full: "Ronzan, M., Mariani, S., Cecchini, L., Filippeschi, C., Dante, S., Pugno, N. M., & Mazzolai, B. (2025). Structural and mechanical properties of humidity-responsive Geraniaceae awns. Scientific Reports, 15, 21289.",
          note: "Measured the awns of Erodium gruinum and Pelargonium appendiculatum. It did not test burial in soil.",
          extra: { label: "Open-access full text", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12219170/" } },
        { short: "Jung et al.", source: "Integrative and Comparative Biology 2014", url: "https://doi.org/10.1093/icb/icu026", onCard: true,
          full: "Jung, W., Kim, W., & Kim, H.-Y. (2014). Self-burial mechanics of hygroscopically responsive awns. Integrative and Comparative Biology, 54(6), 1034–1042.",
          note: "Comparative research: its force measurements come from a related plant, Pelargonium carnosum." },
        { url: "https://doi.org/10.1242/jeb.050567",
          full: "Evangelista, D., Hotton, S., & Dumais, J. (2011). The mechanics of explosive dispersal and self-burial in the seeds of the filaree, Erodium cicutarium (Geraniaceae). Journal of Experimental Biology, 214(4), 521–529.",
          note: "Comparative research on a related species. It describes seeds lodging in crevices and drilling into the ground." }
      ],
      limits: [
        "The coiling awn and its one-way hairs are documented in Erodium gruinum. The best direct observations of burial come from a related species, Erodium cicutarium.",
        "Not every seed buries itself. It depends on loose or cracked soil, an uneven surface and repeated changes in humidity.",
        "The hairs resist backward movement. They do not make progress irreversible.",
        "The movement comes from the awn’s material responding to moisture, not from living metabolism.",
        "The searching, drilling and anchoring drawings are a simplified concept, not a measured sequence."
      ],
      examplesTitle: "Where progress can build in a business",
      examples: [
        "Customer conversations that build reusable knowledge.",
        "Project delivery that produces reusable tools and templates.",
        "Experiments that contribute to a growing evidence base.",
        "Community interactions that strengthen relationships.",
        "Repeated workflows that gradually develop organizational capability."
      ],
      examplesNote: "The principle is not simply automation. It is about using what already happens around you and keeping the value each cycle generates."
    },
    {
      id: "06", slug: "common-eastern-bumblebee", status: "published", category: "build-reserves", translation: "functional",
      name: "Common eastern bumblebee", shortLines: ["Bumblebee queen"], scientificName: "Bombus impatiens", functionWord: "Establishing",
      art: { front: "art/common-eastern-bumblebee-front.jpg", back: "art/common-eastern-bumblebee-back.jpg",
        frontAlt: "Risograph illustration of a lone bumblebee queen on closed, wax-covered brood clumps beside an open nectar pot in a sheltered nest.",
        backAlt: "Risograph illustration of a bumblebee queen with two smaller workers on their nest." },
      /* Optional: a side-by-side comparison shown under the science text. */
      stages: {
        title: "Colony founding: a shift in capacity",
        items: [
          { image: "art/common-eastern-bumblebee-stage-1.jpg", name: "Founder (alone)", text: "Builds, forages, and raises the first brood.", alt: "A queen alone on her nest." },
          { image: "art/common-eastern-bumblebee-stage-2.jpg", name: "With workers", text: "Queen increases egg laying and focuses on reproduction.", alt: "The queen on her nest with three smaller workers." }
        ]
      },
      front: "In spring, a bumblebee queen begins her colony alone. She gathers food, builds her nest, lays eggs, and tends her developing brood. But her early efforts will transform what she is capable of doing.",
      question: "How does a solitary queen expand her capacity?",
      headline: "Build what helps you build.",
      science: "The queen invests her early efforts in raising her first workers. Their presence changes her reproductive physiology, accelerating egg laying and improving her chances of survival. The capacity she has developed enables her to become more specialized.",
      principle: "Invest early in resources that expand your future capacity and enable greater specialization.",
      ask: "What could you build today that gives you more capacity tomorrow?",
      explore: "Identify a responsibility that regularly consumes your time. Explore how a reusable tool, process, or partnership could create space for the work only you can do.",
      references: [
        { short: "Sarro et al.", source: "Conservation Physiology 2021", url: "https://doi.org/10.1093/conphys/coab047", onCard: true,
          full: "Sarro, E., Sun, P., Mauck, K., Rodriguez-Arellano, D., Yamanaka, N., & Woodard, S. H. (2021). An organizing feature of bumble bee life history: worker emergence promotes queen reproduction and survival in young nests. Conservation Physiology, 9(1), coab047.",
          note: "Open access. See Figures 3–7." },
        { url: "https://doi.org/10.1016/j.anbehav.2021.12.005",
          full: "Fisher, K., Sarro, E., Miranda, C. K., Guillen, B. M., & Woodard, S. H. (2022). Worker task organization in incipient bumble bee nests. Animal Behaviour, 185, 143–161.",
          note: "Background on Bombus impatiens: once workers emerge they take on food collection and brood feeding, and the queen shifts mainly to egg laying." }
      ],
      limits: [
        "Researchers added workers to young Bombus impatiens nests in a lab. Queens with workers had more active ovaries, laid eggs sooner, had higher juvenile hormone levels and died less often than queens alone.",
        "The queens were unmated, had unlimited food and faced no predators, so results in the wild may differ.",
        "The changes can reverse. When workers were removed, queens took longer to begin laying again.",
        "The study did not measure how queens divide their time among tasks. The shift toward egg laying is described in Fisher et al. (2022). It is gradual, and that study did not track queens’ food tasks over time.",
        "Juvenile hormone is one part of the change. The study did not show that it causes the whole transition.",
        "The two nest drawings are a simplified concept, not a measured sequence."
      ],
      examplesTitle: "Where capacity can come from in a business",
      examples: [
        "Reusable tools and templates.",
        "Digital products.",
        "Knowledge repositories.",
        "Strategic partnerships.",
        "Repeatable operational processes.",
        "Infrastructure that reduces recurring effort."
      ],
      examplesNote: "More capacity does not have to mean hiring employees or growing into a large organization. The aim is to expand your agency and make more space for meaningful work."
    },
    {
      id: "07", slug: "clarks-nutcracker", status: "published", category: "build-reserves", translation: "functional",
      name: "Clark’s nutcracker", scientificName: "Nucifraga columbiana", functionWord: "Buffering",
      art: { front: "art/clarks-nutcracker-front.jpg", back: "art/clarks-nutcracker-back.jpg",
        frontAlt: "Risograph illustration of a gray Clark’s nutcracker with black and white wings, holding a pine seed in its long bill beside whitebark pine cones, with snowy mountains behind.",
        backAlt: "Risograph illustration of a Clark’s nutcracker holding a pine seed." },
      /* Optional: one captioned picture shown under the science text. */
      diagram: { title: "Distributed reserves across the landscape", image: "art/clarks-nutcracker-landscape.jpg",
        alt: "Three small groups of pine seeds, spaced apart in the ground among rocks, shrubs and trees below snowy mountains.",
        note: "A concept drawing, not a map of real caches." },
      front: "In late summer and autumn, Clark’s nutcrackers harvest thousands of pine seeds. Rather than keeping them in one place, they store small groups of seeds throughout the landscape, returning to retrieve them long after the harvest has ended.",
      question: "How does a bird make a brief period of abundance last for months?",
      headline: "Make abundance last beyond its season.",
      science: "One field study estimated that a nutcracker could store 35,000 whitebark pine seeds across approximately 9,500 caches in a season. Using spatial memory and environmental landmarks, the bird retrieves stored food months later, when fresh seeds are less available.",
      principle: "Accumulate resources during abundance, distribute reserves, and maintain reliable ways to access them when needed.",
      ask: "What could you set aside today to sustain you through a leaner season?",
      explore: "Identify a resource you currently have in abundance. Explore how you could preserve, distribute, and organize some of it for future use.",
      references: [
        { short: "Tomback", source: "Journal of Animal Ecology 1982", url: "https://doi.org/10.2307/3976", onCard: true,
          full: "Tomback, D. F. (1982). Dispersal of whitebark pine seeds by Clark’s nutcracker: a mutualism hypothesis. Journal of Animal Ecology, 51(2), 451–467.",
          note: "Source of the seasonal estimates (pp. 457–459, Table 3) and an average of 3.7 seeds per cache." },
        { short: "Kamil & Jones", source: "Nature 1997", url: "https://doi.org/10.1038/36840", onCard: true,
          full: "Kamil, A. C., & Jones, J. E. (1997). The seed-storing corvid Clark’s nutcracker learns geometric relationships among landmarks. Nature, 390, 276–279.",
          note: "Birds learned to find the point halfway between two landmarks." },
        { short: "Lorenz et al.", source: "The Auk 2011", url: "https://doi.org/10.1525/auk.2011.10101", onCard: true,
          full: "Lorenz, T. J., Sullivan, K. A., Bakian, A. V., & Aubry, C. A. (2011). Cache-site selection in Clark’s Nutcracker (Nucifraga columbiana). The Auk, 128(2), 237–247.",
          note: "Tracked where birds place caches across the landscape." },
        { url: "https://doi.org/10.1016/S0003-3472(05)80302-1",
          full: "Balda, R. P., & Kamil, A. C. (1992). Long-term spatial memory in Clark’s nutcracker, Nucifraga columbiana. Animal Behaviour, 44(4), 761–769.",
          note: "Tested memory for caches after 11 to 285 days in captivity." }
      ],
      limits: [
        "The 35,000 seeds and 9,500 caches are estimates from one field study, scaled up from observed harvesting. They are not counts, and they are not typical of every bird or year.",
        "Not every cache is buried. In another study, birds caching at high elevations placed most seeds above ground.",
        "Not every seed is recovered. Some are lost, eaten by other animals or left to grow into new trees.",
        "Spreading caches out is observed. That it reduces losses in any one place is an inference, and it does not remove loss.",
        "Memory was tested in captivity. Birds still found caches after 285 days, but made more errors.",
        "Caching takes time, energy and memory. The bird is not calculating risk or predicting hardship."
      ],
      examplesTitle: "Reserves a business can build",
      examples: [
        "Preserve some of what you have while it is available, such as savings, materials or completed content.",
        "Avoid depending on a single storage place or source, for example by keeping backups.",
        "Keep it organized so you can find it: documented lessons, reusable design assets and shared tools.",
        "Keep up professional relationships and intellectual property as reserves too."
      ],
      examplesNote: "This is not a target for how much to save, or a reason to accumulate without limit."
    }
  ]
};
