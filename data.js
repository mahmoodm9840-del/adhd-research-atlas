window.ADHD_DATA = {
  myths: [
    {
      myth: "ADHD is just a lack of willpower or laziness—after all, they can hyperfocus on video games.",
      evidence:
        "Neuroimaging (Volkow et al., 2011) and executive models (Brown, 2013) show ADHD impairs dopamine-mediated motivation for low-stimulation, delayed-reward tasks. Intense focus on high-stimulation or urgent activities reflects dysregulated attention allocation—not absence of attention or moral failure."
    },
    {
      myth: "ADHD is a modern Western phenomenon caused by screens, sugar, or bad parenting.",
      evidence:
        "Polanczyk et al. (2007, 2014) analyzed 135 studies across 3 decades and found consistent ~5% global prevalence across continents with no biological increase over time. Twin studies show 74–80% heritability, and medical descriptions date back to 1775–1798 (Lange et al., 2010)."
    },
    {
      myth: "Children always outgrow ADHD by adulthood.",
      evidence:
        "While gross motor hyperactivity softens with age, Song et al. (2021) estimated 2.58% persistent adult ADHD (~139.8 million adults) and 6.76% symptomatic adult ADHD (~366.3 million) globally. Inattention and executive dysfunction commonly persist into adulthood."
    },
    {
      myth: "Every person with ADHD fails executive function tests, and brain scans can diagnose it.",
      evidence:
        "Willcutt et al. (2005) showed executive deficits are strongly associated with ADHD but heterogeneous (neither necessary nor sufficient in every individual; see Sonuga-Barke's Triple Pathway Model). The World Federation Consensus (Faraone et al., 2021) explicitly states MRI cannot diagnose an individual."
    }
  ],

  dsmSymptoms: [
    // Inattention (A1)
    { id: "A1.1", domain: "inattention", text: "Often fails to give close attention to details or makes careless mistakes in schoolwork, work, or other activities.", adultNote: "Overlooks details in reports, emails, or forms; inaccurate work under low salience." },
    { id: "A1.2", domain: "inattention", text: "Often has difficulty sustaining attention in tasks or play activities.", adultNote: "Difficulty staying focused during lectures, lengthy reading, or long meetings." },
    { id: "A1.3", domain: "inattention", text: "Often does not seem to listen when spoken to directly.", adultNote: "Mind seems elsewhere during conversations even without obvious external distraction." },
    { id: "A1.4", domain: "inattention", text: "Often does not follow through on instructions and fails to finish schoolwork, chores, or workplace duties.", adultNote: "Starts projects enthusiastically but quickly loses focus and is sidetracked before completion." },
    { id: "A1.5", domain: "inattention", text: "Often has difficulty organizing tasks and activities.", adultNote: "Poor time management, messy workspace, difficulty sequencing multi-step projects, missed deadlines." },
    { id: "A1.6", domain: "inattention", text: "Often avoids, dislikes, or is reluctant to engage in tasks that require sustained mental effort.", adultNote: "Procrastinates on preparing reports, tax forms, or reviewing dense documents." },
    { id: "A1.7", domain: "inattention", text: "Often loses things necessary for tasks or activities.", adultNote: "Misplaces wallet, keys, paperwork, eyeglasses, or mobile phone." },
    { id: "A1.8", domain: "inattention", text: "Is often easily distracted by extraneous stimuli.", adultNote: "For older adolescents and adults, distraction frequently includes unrelated internal thoughts." },
    { id: "A1.9", domain: "inattention", text: "Is often forgetful in daily activities.", adultNote: "Forgets returning calls, paying bills, running errands, or keeping scheduled appointments." },
    // Hyperactivity-Impulsivity (A2)
    { id: "A2.1", domain: "hyperactivity", text: "Often fidgets with or taps hands or feet, or squirms in seat.", adultNote: "Micro-fidgeting, leg bouncing, pen clicking, or subtle motor tension." },
    { id: "A2.2", domain: "hyperactivity", text: "Often leaves seat in situations when remaining seated is expected.", adultNote: "Leaves desk, office, or long meetings prematurely when sitting is expected." },
    { id: "A2.3", domain: "hyperactivity", text: "Often runs about or climbs in situations where it is inappropriate.", adultNote: "In adolescents and adults, often manifests as subjective internal restlessness." },
    { id: "A2.4", domain: "hyperactivity", text: "Often unable to play or engage in leisure activities quietly.", adultNote: "Difficulty engaging in quiet, low-stimulation leisure without pacing or talking." },
    { id: "A2.5", domain: "hyperactivity", text: "Is often 'on the go,' acting as if 'driven by a motor.'", adultNote: "Uncomfortable being still for extended periods in restaurants or meetings; others feel exhausted keeping up." },
    { id: "A2.6", domain: "hyperactivity", text: "Often talks excessively.", adultNote: "Rapid, high-volume verbal output; difficulty pausing to let conversational partners speak." },
    { id: "A2.7", domain: "hyperactivity", text: "Often blurts out an answer before a question has been completed.", adultNote: "Finishes other people's sentences; speaks impulsively in meetings without waiting." },
    { id: "A2.8", domain: "hyperactivity", text: "Often has difficulty waiting his or her turn.", adultNote: "Extreme frustration waiting in traffic, queues, or slow conversational exchanges." },
    { id: "A2.9", domain: "hyperactivity", text: "Often interrupts or intrudes on others.", adultNote: "Butts into conversations or takes over tasks others are doing without permission." }
  ],

  prevalenceBenchmarks: [
    {
      label: "Child & Adolescent Meta-Analysis (Polanczyk et al., 2007 — Am. J. Psychiatry)",
      rate: 5.29,
      note: "Pooled worldwide prevalence across 102 studies; variance driven by methodology, not geography."
    },
    {
      label: "World Federation Consensus Child/Youth Range (Faraone et al., 2021)",
      rate: 5.9,
      note: "International expert consensus citing 5.0–5.9% prevalence in children and adolescents."
    },
    {
      label: "Multi-Disorder Epidemiological Screen (Polanczyk et al., 2015 — JCPP)",
      rate: 3.4,
      note: "Lower pooled estimate when ADHD is assessed inside broad multi-disorder child screens."
    },
    {
      label: "Adult Persistent ADHD w/ Childhood Onset (Song et al., 2021 — J. Glob. Health)",
      rate: 2.58,
      note: "Estimated ~139.84 million adults worldwide meeting persistent childhood-onset criteria (2020 pop.)."
    },
    {
      label: "Adult Symptomatic ADHD Regardless of Onset (Song et al., 2021 — J. Glob. Health)",
      rate: 6.76,
      note: "Estimated ~366.33 million adults worldwide exhibiting current impairing ADHD symptoms."
    }
  ],

  etiologyTabs: {
    genetics: {
      title: "Polygenic Architecture & Heritability",
      summary:
        "Twin and family studies consistently establish ADHD heritability at 74–80% (Faraone & Larsson, 2019; Faraone et al., 2021), placing it among the most heritable psychiatric and neurodevelopmental conditions.",
      points: [
        "<strong>Demontis et al. (2023, <em>Nature Genetics</em>):</strong> Largest GWAS meta-analysis (~38,691 cases, 186,843 controls) identified <strong>27 genome-wide significant loci</strong> and prioritized <strong>76 risk genes</strong>.",
        "<strong>Developmental Gene Expression:</strong> Risk genes are enriched for expression during <strong>early embryonic and fetal brain development</strong>, especially in midbrain dopaminergic neurons and circuits tied to executive function and verbal reasoning.",
        "<strong>Polygenic & Rare Variants:</strong> Most liability reflects thousands of common alleles of small effect, supplemented by rare protein-truncating variants (e.g., <em>SORCS3</em>).",
        "<strong>Genetic Pleiotropy:</strong> 84–98% of ADHD-associated common variants overlap with other neurodevelopmental and psychiatric traits (ASD, depression, anxiety, educational attainment)."
      ],
      citation: "Demontis et al. (2023), Nature Genetics; Faraone et al. (2021), Neurosci. Biobehav. Rev."
    },
    brain: {
      title: "Brain Structure & Delayed Maturation (ENIGMA & Cortical Studies)",
      summary:
        "Large-scale MRI consortia reveal subtle, statistically reliable group-level structural and maturational differences—though individual overlap prevents MRI from serving as a diagnostic test.",
      points: [
        "<strong>Hoogman et al. (2017, <em>The Lancet Psychiatry</em> — ENIGMA Working Group):</strong> Across 1,713 ADHD cases and 1,529 controls, ADHD showed significantly smaller volumes in the <strong>nucleus accumbens, amygdala, caudate, hippocampus, putamen</strong>, and total intracranial volume.",
        "<strong>Maturational Delay Hypothesis:</strong> Subcortical effect sizes were largest in children and attenuated in adults (Hoogman et al., 2017; Shaw et al., 2007), supporting a delayed cortical and subcortical maturation trajectory rather than static lesions.",
        "<strong>Fronto-Striatal-Cerebellar Loops:</strong> Altered white-matter integrity (including corticospinal and frontostriatal tracts) links directly to inhibitory control, motor timing, and DCD comorbidity.",
        "<strong>Default Mode Network (DMN) Interference:</strong> Functional MRI shows insufficient suppression of task-negative DMN activity during demanding cognitive tasks, producing momentary attentional lapses."
      ],
      citation: "Hoogman et al. (2017), Lancet Psychiatry; Shaw et al. (2007), PNAS; Faraone et al. (2021)."
    },
    neurotransmitters: {
      title: "Dopamine & Norepinephrine Pathway Dysregulation",
      summary:
        "Catecholamine neurotransmitters—dopamine (DA) and norepinephrine (NE)—tune prefrontal signal-to-noise ratio and striatal reward salience.",
      points: [
        "<strong>Volkow et al. (PET Imaging Studies):</strong> Positron Emission Tomography demonstrated reduced <strong>D2/D3 dopamine receptor availability</strong> and altered dopamine transporter (DAT) binding in the midbrain and nucleus accumbens of adults with ADHD.",
        "<strong>Motivation & Reward Blunting:</strong> Hypodopaminergic mesoaccumbens signaling correlates directly with trait motivation deficits and steep temporal reward discounting (preferring smaller immediate rewards over larger delayed ones).",
        "<strong>Prefrontal Noradrenergic Tuning:</strong> Norepinephrine acting at post-synaptic alpha-2A receptors in the dorsolateral PFC strengthens working memory signal and shields attention from distractors (Arnsten, 2009).",
        "<strong>Pharmacological Mechanism:</strong> Stimulants increase extracellular synaptic DA and NE in frontostriatal circuits, whereas non-stimulants (atomoxetine, guanfacine) selectively enhance NE or alpha-2A signaling."
      ],
      citation: "Volkow et al. (2009, 2011), JAMA / Mol. Psychiatry; Arnsten (2009), J. Pediatr."
    },
    environment: {
      title: "Environmental, Perinatal & Gene-Environment Modifiers",
      summary:
        "Environmental exposures do not act in isolation; they interact with genetic susceptibility and can amplify symptom severity or executive impairment.",
      points: [
        "<strong>Perinatal & Birth Factors:</strong> Premature birth, very low birth weight, and perinatal hypoxia carry consistent elevated risk ratios for ADHD (Faraone et al., 2021).",
        "<strong>Environmental Neurotoxins:</strong> Early childhood <strong>lead exposure</strong> and certain organophosphate/polychlorinated exposures show replicated neurodevelopmental associations.",
        "<strong>Prenatal Exposures (Genetic Confounding Nuance):</strong> Maternal smoking and stress correlate with offspring ADHD; genetically informed sibling designs show part of maternal smoking association reflects shared familial genetics, while alcohol and severe prematurity exert direct neurotoxic effects.",
        "<strong>Early Adversity:</strong> Severe institutional deprivation (e.g., Bucharest Early Intervention Project) and chronic psychosocial trauma exacerbate attentional and emotional dysregulation."
      ],
      citation: "Faraone et al. (2021), World Federation Consensus; Barkley (2015)."
    }
  },

  brainNodes: {
    pfc: {
      name: "Prefrontal Cortex (DLPFC & VLPFC)",
      role: "Top-down executive control, working memory maintenance, response inhibition, and error monitoring. Cortical thickness maturation lags ~2–3 years in pediatric ADHD (Shaw et al., 2007), while noradrenergic/dopaminergic signaling tunes signal-to-noise."
    },
    striatum: {
      name: "Basal Ganglia / Striatum (Caudate, Putamen, Accumbens)",
      role: "Gatekeeping motor initiation, cognitive habits, and reward prediction. ENIGMA (Hoogman et al., 2017) documented smaller caudate, putamen, and nucleus accumbens volumes; Volkow PET studies found altered D2/D3 & DAT availability tied to delay aversion."
    },
    limbic: {
      name: "Limbic Circuitry (Amygdala & Hippocampus)",
      role: "Emotional salience, frustration reactivity, and contextual memory encoding. Reduced amygdala volume in ENIGMA analyses provides a structural correlate for emotional impulsivity and affective dysregulation."
    },
    cerebellum: {
      name: "Cerebellum & Corticospinal Motor Loops",
      role: "Temporal precision, predictive motor timing, balance, and speech/motor coordination. Explains high co-occurrence of Developmental Coordination Disorder (30–50%), handwriting dysfluency, and timing deficits in Sonuga-Barke's Triple Pathway model."
    },
    dmn: {
      name: "Default Mode Network (DMN) vs. Task-Positive Network",
      role: "Normally, DMN (self-referential daydreaming) deactivates when the Task-Positive executive network engages. In ADHD, incomplete DMN suppression causes periodic attentional intrusions and reaction-time variability."
    }
  },

  historyEras: [
    {
      year: "1775",
      short: "Weikard",
      title: "Melchior Adam Weikard — 'Mangel der Aufmerksamkeit' (1775)",
      author: "Der philosophische Arzt (German Medical Textbook)",
      body:
        "Rediscovered in modern historiography (Barkley & Peters, 2012; Lange et al., 2010), German physician Melchior Adam Weikard published the earliest known medical textbook chapter on attention disorders ('Lack of Attention'), describing distractibility, poor persistence, and hasty impulsivity across children and adults."
    },
    {
      year: "1798",
      short: "Crichton",
      title: "Sir Alexander Crichton — 'Mental Restlessness' (1798)",
      author: "An Inquiry into the Nature and Origin of Mental Derangement",
      body:
        "Scottish physician Alexander Crichton described a morbid 'incapacity of attending with a necessary degree of constancy to any one object.' Notably, he recognized that the condition emerges early in childhood, interferes with schooling, represents a constitutional difference in nervous sensibility, and often lessens with age—closely mirroring modern Predominantly Inattentive ADHD."
    },
    {
      year: "1845",
      short: "Hoffmann",
      title: "Dr. Heinrich Hoffmann — 'Zappelphilipp' / Fidgety Phil (1845)",
      author: "Struwwelpeter (Frankfurt)",
      body:
        "German psychiatrist Heinrich Hoffmann wrote illustrated stories for his son featuring 'Fidgety Phil' (Zappelphilipp), who rocks back and forth at the dinner table until he pulls the tablecloth down, alongside 'Johnny Look-in-the-Air' (Hans Guck-in-die-Luft). Though cautionary literature rather than a diagnostic manual, clinicians long cited Phil as a vivid behavioral portrait of hyperactive-impulsive traits."
    },
    {
      year: "1902",
      short: "George Still",
      title: "Sir George Frederic Still — Goulstonian Lectures (1902)",
      author: "The Lancet / Royal College of Physicians",
      body:
        "Widely regarded as the scientific starting point of ADHD research (Lange et al., 2010), British pediatrician George Still presented 43 children with marked inattention, impulsivity, and emotional volatility. Using Victorian terminology, he called it a 'defect of moral control'—yet explicitly argued it was biological/constitutional and occurred even in intelligent children raised in good homes."
    },
    {
      year: "1917–37",
      short: "Encephalitis & Bradley",
      title: "Encephalitis Lethargica (1917–20s) & Bradley's Stimulant Discovery (1937)",
      author: "Post-Encephalitic Behavior Disorder & Charles Bradley (Am. J. Psychiatry)",
      body:
        "Children surviving the 1917–1928 encephalitis lethargica epidemic developed severe hyperactivity and impulsivity, linking behavior to CNS injury. In 1937, Charles Bradley administered Benzedrine (amphetamine) for post-pneumoencephalogram headaches and serendipitously discovered dramatic improvements in school motivation, attention, and calm behavior—inaugurating pediatric psychopharmacology."
    },
    {
      year: "1940–60s",
      short: "MBD Era",
      title: "Minimal Brain Damage -> Minimal Brain Dysfunction (1940s–1960s)",
      author: "Strauss, Lehtinen & Clements (1966)",
      body:
        "Researchers inferred subtle CNS lesions in hyperactive children even without overt trauma. When anatomical damage could not be proven on exam, terminology shifted from 'Minimal Brain Damage' to 'Minimal Brain Dysfunction' (MBD), bridging brain function to learning and motor coordination differences."
    },
    {
      year: "1968",
      short: "DSM-II",
      title: "DSM-II: 'Hyperkinetic Reaction of Childhood' (1968)",
      author: "American Psychiatric Association",
      body:
        "ADHD formally entered the DSM nomenclature for the first time. Reflecting the era's psychodynamic and behavioral focus, it emphasized excessive motor activity and restlessness, assuming children would outgrow it by adolescence and largely overlooking quiet inattentive children."
    },
    {
      year: "1980",
      short: "DSM-III (ADD)",
      title: "DSM-III: Attention Deficit Disorder (ADD) & Virginia Douglas (1980)",
      author: "American Psychiatric Association / Douglas (1972)",
      body:
        "Driven by Canadian psychologist Virginia Douglas's empirical demonstration that deficits in sustained attention and impulse control—not motor hyperactivity alone—were central, DSM-III renamed the condition Attention Deficit Disorder (ADD), with or without hyperactivity. In 1987 (DSM-III-R), it was unified as ADHD."
    },
    {
      year: "1994–2022",
      short: "DSM-IV to DSM-5-TR & ICD-11",
      title: "Lifespan Neurodevelopmental Model (DSM-IV 1994 -> DSM-5 2013 -> DSM-5-TR / ICD-11)",
      author: "APA (2013, 2022) & WHO ICD-11 (6A05)",
      body:
        "DSM-IV introduced three enduring behavioral dimensions (Inattentive, Hyperactive-Impulsive, Combined). DSM-5 (2013) reclassified ADHD as a Neurodevelopmental Disorder, replaced fixed 'subtypes' with fluid 'presentations,' raised age-of-onset from 7 to 12, and lowered the adult symptom threshold from 6/9 to 5/9. ICD-11 (6A05) aligned globally with lifespan presentations."
    }
  ],

  characteristics: {
    physical: {
      title: "1. Physical Characteristics",
      intro:
        "ADHD is not purely 'in the head'—peer-reviewed neurodevelopmental research documents robust differences in motor control, coordination, physical restlessness, sleep-circadian physiology, and sensory-autonomic regulation.",
      cards: [
        {
          heading: "Developmental Coordination Disorder (DCD) Overlap (30–50%)",
          body:
            "Between 30% and 50% of children with ADHD meet criteria for Developmental Coordination Disorder (Kaiser et al., 2015; Fliers et al., 2008). Both fine motor skills (handwriting legibility/fluency, buttoning, utensil use) and gross motor skills (bilateral balance, ball catching, running gait, spatial timing) are frequently affected.",
          mechanism: "Linked to delayed maturation of the corticospinal tract, basal ganglia, and cerebellar timing circuits."
        },
        {
          heading: "Developmental Shift in Motor Hyperactivity",
          body:
            "In early childhood, physical hyperactivity presents as climbing, running, and leaving seats. By adolescence and adulthood, overt locomotion declines and transforms into micro-fidgeting (leg bouncing, pen tapping), postural shifting, and subjective inner physical tension.",
          mechanism: "Note: Controlled fidgeting can paradoxically stabilize cortical arousal and working memory performance in some youth with ADHD (Sarver et al., 2015)."
        },
        {
          heading: "Sleep Architecture & Circadian Phase Delay",
          body:
            "Delayed Sleep Phase Syndrome is a core physiological correlate: dim-light melatonin onset (DLMO) is delayed by ~45–90 minutes in many children and adults with ADHD (Van Veen et al., 2010; Bijlenga et al., 2019), yielding bedtime resistance, sleep-onset insomnia, and profound morning sleep inertia.",
          mechanism: "Higher comorbidity with Restless Legs Syndrome (RLS), Periodic Limb Movement Disorder (PLMD), and sleep-disordered breathing worsens daytime prefrontal impairment."
        },
        {
          heading: "Sensory Processing & Injury Risk",
          body:
            "Atypical sensory modulation (tactile, auditory, or proprioceptive hypersensitivity or sensory seeking) frequently co-occurs. Combined with motor impulsivity and timing errors, ADHD carries elevated rates of accidental physical injuries, fractures, and emergency visits (Faraone et al., 2021).",
          mechanism: "Requires sensory-informed occupational accommodations and environmental safety scaffolding."
        }
      ]
    },

    cognitive: {
      title: "2. Cognitive and Metacognitive Characteristics",
      intro:
        "Neuropsychological research reveals substantial cognitive heterogeneity (Willcutt et al., 2005; Sonuga-Barke et al., 2010). Rather than a single uniform deficit, ADHD affects overlapping executive, motivational, temporal, and metacognitive self-monitoring networks.",
      cards: [
        {
          heading: "Core Executive Functions & Heterogeneity (Willcutt et al., 2005)",
          body:
            "Meta-analysis of 83 studies showed consistent medium-to-large deficits in response inhibition, working memory (verbal & visuospatial), vigilance, and planning/set-shifting—yet no single EF test is impaired in 100% of patients, proving EF deficits are neither universally necessary nor sufficient alone.",
          mechanism: "Sonuga-Barke's Triple Pathway Model (2010) adds two independent pathways alongside EF: Delay Aversion (motivational) and Temporal Processing (timing estimation)."
        },
        {
          heading: "Time Blindness & Temporal Discounting",
          body:
            "Barkley (1997, 2015) describes ADHD as creating 'temporal myopia'—difficulty holding future consequences in working memory to guide present behavior. Neuroeconomics studies confirm steeper delay discounting (preferring smaller immediate rewards over larger delayed ones).",
          mechanism: "Without externalized clocks, visual timers, and immediate feedback loops, long-term deadlines feel psychologically distant until panic triggers last-minute hyperfocus."
        },
        {
          heading: "Metacognition: Error Monitoring & Calibration",
          body:
            "Metacognition ('thinking about thinking') shows distinct vulnerabilities in ADHD (Butzbach et al., 2021; Shiels & Hawk, 2010): attenuated Error-Related Negativity (ERN) in EEG studies indicates weaker automatic error detection and reduced post-error slowing.",
          mechanism: "In childhood, this often manifests as 'positive illusory bias' (overestimating competence on difficult tasks); in adulthood, repeated blind spots can flip into harsh hyper-critical self-doubt yet persistent blind spots in strategy selection and time estimation."
        },
        {
          heading: "Cognitive Disengagement Syndrome (CDS) & Processing Variability",
          body:
            "Intra-individual reaction-time variability (momentary slow lapses amidst fast responses) is one of the most replicated cognitive signatures in ADHD. A distinct subgroup also exhibits Cognitive Disengagement Syndrome (formerly Sluggish Cognitive Tempo; Becker et al., 2023): daydreaming, mental fogginess, and hypoactivity.",
          mechanism: "Driven by Task-Positive Network vs. Default Mode Network intrusion and slowed processing speed."
        }
      ],
      models: [
        {
          name: "Russell Barkley's Behavioral Inhibition & Self-Regulation Model (1997, 2015)",
          points: [
            "Behavioral inhibition (stopping prepotent responses & protecting ongoing thought from interference) enables four downstream executive functions:",
            "1. Non-verbal working memory (visual imagery, hindsight, foresight, sense of time).",
            "2. Internalization of speech (verbal working memory, self-questioning, rule-governed behavior).",
            "3. Self-regulation of affect, motivation, and arousal (emotional buffering & self-motivation).",
            "4. Reconstitution (mental analysis & synthesis for creative problem-solving)."
          ]
        },
        {
          name: "Thomas E. Brown's Six-Cluster Executive Model (2013)",
          points: [
            "Views ADHD as a context-dependent impairment of the brain's cognitive management system across six interactive clusters:",
            "1. Activation: Organizing, prioritizing, and initiating work.",
            "2. Focus: Focusing, sustaining, and shifting attention to tasks.",
            "3. Effort: Regulating alertness, sustaining effort, and processing speed.",
            "4. Emotion: Managing frustration and modulating emotions.",
            "5. Memory: Utilizing working memory and accessing recall.",
            "6. Action: Monitoring and self-regulating action."
          ]
        }
      ]
    },

    language: {
      title: "3. Language Characteristics",
      intro:
        "Systematic reviews and meta-analyses (Korrel et al., 2017; Mueller & Tomblin, 2012; Green et al., 2014) prove that language impairments are substantially elevated in ADHD—even when structural articulation appears intact—particularly at the intersection of executive function and social discourse.",
      cards: [
        {
          heading: "High Broad Language Deficit Rates (Korrel et al., 2017)",
          body:
            "A comprehensive meta-analysis of 21 studies found large effect-size deficits across expressive, receptive, and pragmatic language in children with ADHD compared to typically developing peers, warranting routine speech-language screening during ADHD assessments.",
          mechanism: "Mueller & Tomblin (2012) note ~30–50% overlap between ADHD and Developmental Language Disorder (DLD), mediated by shared working-memory and attentional constraints."
        },
        {
          heading: "Pragmatic Language & Conversational Management (Green et al., 2014)",
          body:
            "Pragmatic language (social use of language) is the single most consistently impaired linguistic domain in ADHD: difficulty with turn-taking, interrupting, blurting answers, abrupt topic shifts, poor conversational repair, and failing to tailor information to the listener's background knowledge (audience design).",
          mechanism: "Directly reflects inhibitory control breakdowns and inability to hold conversational partner cues in working memory during real-time interaction."
        },
        {
          heading: "Narrative Organization & Discourse Coherence",
          body:
            "When retelling stories or explaining complex procedures, individuals with ADHD produce fewer coherent macrostructure elements (setting, initiating event, causal resolution), omit cohesive pronouns/conjunctions, and include tangential or extraneous details.",
          mechanism: "Planning and sequencing a multi-clause narrative relies heavily on verbal working memory and cognitive reconstitution (Barkley, 2015)."
        },
        {
          heading: "Receptive Multi-Step Processing & Written Expression",
          body:
            "Even with intact single-word vocabulary, complex multi-clause verbal instructions are frequently dropped mid-stream. Similarly, reading comprehension (re-reading lines without encoding) and written expression (disorganized essay structure, omitting function words) are major academic bottlenecks.",
          mechanism: "Syntactic complexity and lengthy texts overload phonological/verbal working memory."
        }
      ]
    },

    emotional: {
      title: "4. Social-Emotional & Motivational Regulation",
      intro:
        "Although excluded from the 18 DSM checklist criteria, emotional dysregulation and altered reward-motivation dynamics are documented across clinical neuroscience as core drivers of functional impairment (Shaw et al., 2014; Barkley, 2015).",
      cards: [
        {
          heading: "Emotional Impulsivity & Deficient Self-Regulation (DESR)",
          body:
            "Barkley (2015) and Shaw et al. (2014) highlight emotional impulsivity—rapid emotional reactivity, low frustration tolerance, impatience, and slow return to emotional baseline—affecting roughly 40–50% of youth and 30–70% of adults with ADHD.",
          mechanism: "Reduced top-down prefrontal modulation of amygdala reactivity (ENIGMA; Hoogman et al., 2017)."
        },
        {
          heading: "Social Rejection & Peer Dynamics",
          body:
            "Pragmatic interruptions, emotional outbursts, and difficulty tracking subtle game rules contribute to higher rates of peer rejection and social exhaustion, even when the individual deeply desires social connection.",
          mechanism: "Cordier et al. (2013, 2018) demonstrate that peer-mediated pragmatic play interventions significantly improve social competence."
        },
        {
          heading: "Rejection Sensitivity & Internalizing Comorbidity",
          body:
            "Accumulated negative feedback across childhood ('why aren't you trying harder?') paired with heightened limbic salience produces acute sensitivity to perceived criticism or exclusion, elevating risk for secondary anxiety and depression—especially in late-diagnosed females.",
          mechanism: "Highlights why affirming, non-shaming psychoeducation is clinically essential."
        }
      ]
    },

    speech: {
      title: "5. Speech Characteristics",
      intro:
        "Experimental psycholinguistics and clinical speech-language pathology (Engelhardt et al., 2010, 2012; Tannock, 1998; Ward, 2006) show that ADHD affects speech fluency, pacing, prosody, and lexical retrieval—primarily as downstream manifestations of executive self-monitoring and motor-timing control.",
      cards: [
        {
          heading: "Elevated Repair Disfluencies (Engelhardt et al., 2010, 2012)",
          body:
            "Experimental sentence-production studies prove individuals with ADHD—particularly Combined presentation—produce significantly higher rates of repair disfluencies (stopping mid-utterance, false starts, word/phrase restarts, and self-corrections) than controls.",
          mechanism: "Driven by impaired inhibitory control over competing lexical candidates and delayed internal speech monitoring: words are launched before formulation finishes."
        },
        {
          heading: "Cluttering (Tachylalia) & Irregular Speaking Rate",
          body:
            "Cluttering is a fluency disorder marked by excessively rapid and/or irregular speaking rate, collapsed or telescoped syllables, omitted unstressed words, abundant non-stuttered disfluencies, and reduced speaker awareness of intelligibility drops. Children and adolescents with ADHD score significantly higher on cluttering inventories.",
          mechanism: "Rapid ideation outpaces articulatory motor planning and metacognitive self-monitoring."
        },
        {
          heading: "Co-occurring Stuttering & Motor Timing",
          body:
            "Childhood-Onset Fluency Disorder (stuttering) co-occurs with ADHD at elevated rates compared to general population baselines. Shared vulnerabilities in basal ganglia-thalamocortical timing loops and motor inhibition complicate both spontaneous fluency and attention regulation.",
          mechanism: "Requires integrated SLP coordination so pacing techniques do not heighten cognitive load."
        },
        {
          heading: "Prosody, Vocal Modulation & Rapid Automatized Naming (RAN)",
          body:
            "Individuals with ADHD frequently exhibit atypical speech prosody—irregular rhythm, misplaced lexical stress, excessive vocal loudness, or flat/over-animated intonation poorly calibrated to social context—alongside slower Rapid Automatized Naming (RAN) and verbal fluency bottlenecks.",
          mechanism: "Lexical retrieval pauses trigger filled disfluencies ('um', 'uh', prolongations) while weak self-monitoring impairs real-time pitch and volume modulation."
        }
      ]
    }
  },

  therapyPillars: [
    {
      title: "Behavioral Parent Training & Classroom Management",
      badge: "First-Line Pediatric (Pelham; AAP 2019)",
      text:
        "Gold-standard psychosocial care for preschoolers (age 4–5 first-line) and school-aged youth. Trains caregivers and teachers in antecedent structuring, immediate positive reinforcement, token economies, and daily report cards."
    },
    {
      title: "CBT & Metacognitive Therapy (Adult / Teen)",
      badge: "Safren 2010; Solanto 2010",
      text:
        "Manualized CBT (Safren et al., 2010) and Metacognitive Therapy (Solanto et al., 2010) target residual executive dysfunction: calendar/task externalization, breaking overwhelm, time-awareness training, and cognitive restructuring."
    },
    {
      title: "Speech-Language, Pragmatic & Cluttering Therapy",
      badge: "Cordier; Engelhardt; SLP Evidence",
      text:
        "Peer-mediated pragmatic play interventions (Cordier et al.), narrative macrostructure scaffolding, and cluttering/fluency self-monitoring (rate pacing, phrasing pauses, prosody & volume calibration)."
    },
    {
      title: "Motor (DCD) & Circadian Sleep Optimization",
      badge: "CO-OP / Melatonin & CBT-I",
      text:
        "Task-oriented occupational therapy (CO-OP) for DCD/handwriting, planned movement breaks, and behavioral sleep hygiene plus timed bright light/chronobiology protocols for delayed sleep phase."
    },
    {
      title: "Evidence-Based Pharmacotherapy (Medical Care)",
      badge: "MTA 1999; Cortese 2018 Lancet Psych.",
      text:
        "Network meta-analysis of 133 RCTs (Cortese et al., 2018) supports methylphenidate (first-line youth) and amphetamines (first-line adults) for short-term efficacy/tolerability, plus non-stimulants (atomoxetine, guanfacine, clonidine) when indicated."
    },
    {
      title: "Educational & Workplace Accommodations",
      badge: "IDEA / Section 504 / ADA / NICE NG87",
      text:
        "Environmental engineering: chunked written instructions, reduced-distraction testing, extended time, visual timers, assistive dictation/text-to-speech, and structured check-ins."
    }
  ],

  quiz: [
    {
      q: "1. According to Polanczyk et al. (2014) across 135 studies spanning three decades, why do reported ADHD prevalence rates vary across regions and studies?",
      options: [
        "True biological prevalence has tripled since 1990 due to digital media",
        "Methodological differences (diagnostic criteria, informant source, impairment rules)",
        "ADHD only exists in North America and Western Europe",
        "Brain scan thresholds differ by country"
      ],
      answer: 1,
      explain: "Polanczyk et al. (2014, Int. J. Epidemiol.) demonstrated no true increase in prevalence over 3 decades when diagnostic methods are standardized; variance is driven by methodological factors."
    },
    {
      q: "2. What did the World Federation of ADHD International Consensus Statement (Faraone et al., 2021) conclude regarding structural neuroimaging (MRI)?",
      options: [
        "MRI reliably diagnoses ADHD in individual patients with >95% accuracy",
        "No brain differences exist at all in ADHD",
        "Group-level differences exist, but MRI cannot be used to diagnose an individual patient",
        "MRI is required before prescribing behavioral therapy"
      ],
      answer: 2,
      explain: "While ENIGMA (Hoogman et al., 2017) found small, reliable group-level subcortical differences, individual distributions overlap heavily, so ADHD remains a clinical diagnosis."
    },
    {
      q: "3. Which conclusion came from Willcutt et al. (2005) and Sonuga-Barke et al. (2010) regarding Executive Functions in ADHD?",
      options: [
        "Executive dysfunction is significant at the group level, yet heterogeneous—neither necessary nor sufficient for every case",
        "100% of people with ADHD fail every working memory task",
        "Executive dysfunction is unrelated to ADHD",
        "Only verbal working memory is affected in ADHD"
      ],
      answer: 0,
      explain: "Willcutt et al. (2005) established EF heterogeneity, prompting Sonuga-Barke's Dual and Triple Pathway Models (executive control, delay aversion, and temporal processing)."
    },
    {
      q: "4. According to Engelhardt et al. (2010, 2012) and speech-language research, what primarily drives elevated 'repair disfluencies' and cluttering features in ADHD?",
      options: [
        "Vocal fold paralysis",
        "Breakdowns in inhibitory control, rapid ideation outpacing articulation, and weak speech self-monitoring",
        "Purely peripheral hearing loss",
        "Avoidance of all social conversation"
      ],
      answer: 1,
      explain: "Experimental psycholinguistics links ADHD repair disfluencies and cluttering-like speech rate to cognitive inhibition, lexical retrieval bottlenecks, and real-time self-monitoring deficits."
    },
    {
      q: "5. Under the AAP Clinical Practice Guideline (Wolraich et al., 2019), what is the recommended first-line intervention for preschool-aged children (ages 4–5)?",
      options: [
        "Immediate combination stimulant pharmacotherapy before parent support",
        "Evidence-based Behavioral Parent Training (BPT) and classroom behavioral interventions",
        "Adult-style individual cognitive restructuring only",
        "Watchful waiting with zero intervention until age 12"
      ],
      answer: 1,
      explain: "AAP (2019) recommends evidence-based Behavioral Parent Training and/or behavioral classroom interventions as first-line treatment for preschoolers (ages 4–5)."
    }
  ],

  references: [
    {
      authors: "Faraone, S. V., Banaschewski, T., Coghill, D., et al.",
      year: 2021,
      title: "The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder",
      source: "Neuroscience & Biobehavioral Reviews, 128, 789–818",
      category: "Consensus & Epidemiology",
      takeaway: "208 peer-reviewed evidence statements spanning genetics, neuroimaging, prevalence, lifespan course, and multimodal care."
    },
    {
      authors: "Polanczyk, G., de Lima, M. S., Horta, B. L., Biederman, J., & Rohde, L. A.",
      year: 2007,
      title: "The worldwide prevalence of ADHD: A systematic review and metaregression analysis",
      source: "American Journal of Psychiatry, 164(6), 942–948",
      category: "Consensus & Epidemiology",
      takeaway: "Established global child/adolescent pooled prevalence of 5.29% across 102 studies."
    },
    {
      authors: "Polanczyk, G. V., Willcutt, E. G., Salum, G. A., Kieling, C., & Rohde, L. A.",
      year: 2014,
      title: "ADHD prevalence estimates across three decades: An updated systematic review and meta-regression analysis",
      source: "International Journal of Epidemiology, 43(2), 434–442",
      category: "Consensus & Epidemiology",
      takeaway: "Demonstrated stability of true ADHD prevalence across 30 years across 135 studies."
    },
    {
      authors: "Song, P., Zha, M., Yang, Q., Zhang, Y., Li, X., & Rudan, I.",
      year: 2021,
      title: "The prevalence of adult attention-deficit hyperactivity disorder: A global systematic review and meta-analysis",
      source: "Journal of Global Health, 11, 04009",
      category: "Consensus & Epidemiology",
      takeaway: "Estimated 2.58% persistent adult ADHD and 6.76% symptomatic adult ADHD worldwide."
    },
    {
      authors: "Demontis, D., Walters, G. B., Athanasiadis, G., et al.",
      year: 2023,
      title: "Genome-wide analyses of ADHD identify 27 risk loci, refine the genetic architecture and implicate several cognitive domains",
      source: "Nature Genetics, 55(2), 198–208",
      category: "Genetics & Neurobiology",
      takeaway: "Largest ADHD GWAS (~39k cases) identifying 27 risk loci, 76 prioritized genes, fetal dopaminergic expression, and pleiotropy."
    },
    {
      authors: "Hoogman, M., Bralten, J., Hibar, D. P., et al. (ENIGMA ADHD Working Group)",
      year: 2017,
      title: "Subcortical brain volume differences in participants with attention deficit hyperactivity disorder in children and adults",
      source: "The Lancet Psychiatry, 4(4), 310–319",
      category: "Genetics & Neurobiology",
      takeaway: "Mega-analysis (N=3,242) showing smaller accumbens, amygdala, caudate, hippocampus, putamen, and ICV, supporting maturation delay."
    },
    {
      authors: "Volkow, N. D., Wang, G. J., Kollins, S. H., et al.",
      year: 2009,
      title: "Evaluating dopamine reward pathway in ADHD: Clinical implications",
      source: "JAMA, 302(10), 1084–1091",
      category: "Genetics & Neurobiology",
      takeaway: "PET imaging evidence linking reduced D2/D3 receptors and DAT in midbrain/accumbens to motivation deficits."
    },
    {
      authors: "Lange, K. W., Reichl, S., Lange, K. M., Tucha, L., & Tucha, O.",
      year: 2010,
      title: "The history of attention deficit hyperactivity disorder",
      source: "ADHD Attention Deficit and Hyperactivity Disorders, 2(4), 241–255",
      category: "History & Nosology",
      takeaway: "Comprehensive historical synthesis from Crichton (1798), Hoffmann (1845), and Still (1902) through modern DSM classifications."
    },
    {
      authors: "American Psychiatric Association",
      year: 2022,
      title: "Diagnostic and Statistical Manual of Mental Disorders (5th ed., Text Revision; DSM-5-TR)",
      source: "APA Publishing (Book / Diagnostic Manual)",
      category: "History & Nosology",
      takeaway: "Defines 18 criteria across Inattention and Hyperactivity-Impulsivity, onset <12 yrs, and adult threshold (>=5/9)."
    },
    {
      authors: "World Health Organization",
      year: 2022,
      title: "International Classification of Diseases, 11th Revision (ICD-11): 6A05 ADHD",
      source: "WHO Official Classification",
      category: "History & Nosology",
      takeaway: "Harmonizes international ADHD nosology with lifespan presentations and clinical-judgment symptom thresholds."
    },
    {
      authors: "Barkley, R. A. (Ed.)",
      year: 2015,
      title: "Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment (4th ed.)",
      source: "Guilford Press (Academic Textbook)",
      category: "Cognitive, Motor & Sleep",
      takeaway: "Authoritative textbook detailing behavioral inhibition, executive self-regulation, time blindness, and emotional impulsivity."
    },
    {
      authors: "Brown, T. E.",
      year: 2013,
      title: "A New Understanding of ADHD in Children and Adults: Executive Function Impairments",
      source: "Routledge (Academic Book)",
      category: "Cognitive, Motor & Sleep",
      takeaway: "Articulates Brown's 6-Cluster Executive Function model and context-dependent attention regulation."
    },
    {
      authors: "Willcutt, E. G., Doyle, A. E., Nigg, J. T., Faraone, S. V., & Pennington, B. F.",
      year: 2005,
      title: "Validity of the executive function theory of attention-deficit/hyperactivity disorder: A meta-analytic review",
      source: "Biological Psychiatry, 57(11), 1336–1346",
      category: "Cognitive, Motor & Sleep",
      takeaway: "83-study meta-analysis proving EF deficits are robust at group level yet heterogeneous across individuals."
    },
    {
      authors: "Sonuga-Barke, E., Bitsakou, P., & Thompson, M.",
      year: 2010,
      title: "Beyond the dual pathway model: Evidence for the dissociation of timing, inhibitory, and delay-related impairments in ADHD",
      source: "J. Am. Acad. Child Adolesc. Psychiatry, 49(4), 345–355",
      category: "Cognitive, Motor & Sleep",
      takeaway: "Establishes the Triple Pathway Model: inhibitory control, delay aversion, and temporal processing."
    },
    {
      authors: "Kaiser, M. L., Schoemaker, M. M., Albaret, J. M., & Geuze, R. H.",
      year: 2015,
      title: "What is the evidence of impaired motor skills and motor control among children with ADHD? Systematic review",
      source: "Research in Developmental Disabilities, 36, 338–357",
      category: "Cognitive, Motor & Sleep",
      takeaway: "Documents 30–50% motor coordination / DCD comorbidity affecting fine and gross motor execution."
    },
    {
      authors: "Korrel, H., Mueller, K. L., Silk, T., Anderson, V., & Sciberras, E.",
      year: 2017,
      title: "Research Review: Language problems in children with Attention-Deficit Hyperactivity Disorder – a systematic meta-analytic review",
      source: "Journal of Child Psychology and Psychiatry, 58(6), 640–654",
      category: "Language & Speech",
      takeaway: "Meta-analysis confirming large deficits across expressive, receptive, and pragmatic language in ADHD."
    },
    {
      authors: "Mueller, K. L., & Tomblin, J. B.",
      year: 2012,
      title: "Examining the comorbidity of language disorders and ADHD",
      source: "Topics in Language Disorders, 32(3), 228–246",
      category: "Language & Speech",
      takeaway: "Explains ADHD-DLD comorbidity via overlapping executive function and working memory phenotypes."
    },
    {
      authors: "Green, B. C., Johnson, K. A., & Bretherton, L.",
      year: 2014,
      title: "Pragmatic language difficulties in children with hyperactivity and attention problems: An integrated review",
      source: "International Journal of Language & Communication Disorders, 49(1), 15–29",
      category: "Language & Speech",
      takeaway: "Synthesizes conversational turn-taking, topic maintenance, and discourse coherence deficits."
    },
    {
      authors: "Engelhardt, P. E., Corley, M., Nigg, J. T., & Ferreira, F.",
      year: 2010,
      title: "The role of inhibition in the production of disfluencies",
      source: "Memory & Cognition, 38(5), 617–628",
      category: "Language & Speech",
      takeaway: "Demonstrates that inhibitory control deficits drive elevated repair disfluencies in ADHD speech."
    },
    {
      authors: "MTA Cooperative Group",
      year: 1999,
      title: "A 14-month randomized clinical trial of treatment strategies for attention-deficit/hyperactivity disorder",
      source: "Archives of General Psychiatry, 56(12), 1073–1086",
      category: "Therapy & Guidelines",
      takeaway: "Landmark NIMH multimodal RCT comparing medication management, intensive behavioral therapy, combined care, and community care."
    },
    {
      authors: "Safren, S. A., Sprich, S., Mimiaga, M. J., et al.",
      year: 2010,
      title: "Cognitive behavioral therapy vs relaxation with educational support for medication-treated adults with ADHD and persistent symptoms",
      source: "JAMA, 304(8), 875–880",
      category: "Therapy & Guidelines",
      takeaway: "RCT proving 12-session tailored CBT significantly reduces residual adult ADHD symptoms beyond medication alone."
    },
    {
      authors: "Solanto, M. V., Marks, D. J., Wasserstein, J., et al.",
      year: 2010,
      title: "Efficacy of meta-cognitive therapy for adult ADHD",
      source: "American Journal of Psychiatry, 167(8), 958–968",
      category: "Therapy & Guidelines",
      takeaway: "RCT validating Metacognitive Therapy (time management, organization, planning) over supportive therapy in adults."
    },
    {
      authors: "Wolraich, M. L., Hagan, J. F., Allan, C., et al. (AAP)",
      year: 2019,
      title: "Clinical Practice Guideline for the Diagnosis, Evaluation, and Treatment of Attention-Deficit/Hyperactivity Disorder in Children and Adolescents",
      source: "Pediatrics, 144(4), e20192528",
      category: "Therapy & Guidelines",
      takeaway: "Sets age-stratified first-line standards: Behavioral Parent Training for age 4–5; combined behavioral + medication for 6–18."
    },
    {
      authors: "Cortese, S., Adamo, N., Del Giovane, C., et al.",
      year: 2018,
      title: "Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: A systematic review and network meta-analysis",
      source: "The Lancet Psychiatry, 5(9), 727–738",
      category: "Therapy & Guidelines",
      takeaway: "133-trial network meta-analysis informing international first-choice medication selection in youth and adults."
    },
    {
      authors: "Cordier, R., Munro, N., Wilkes-Gillan, S., & Docking, K.",
      year: 2013,
      title: "The pragmatic language abilities of children with ADHD following a play-based intervention involving peer-to-peer interactions",
      source: "International Journal of Speech-Language Pathology, 15(4), 416–428",
      category: "Language & Speech",
      takeaway: "Demonstrated sustained gains in conversational pragmatics using peer-mediated, play-based clinical therapy."
    }
  ]
};
