window.THERAPY_ENGINE = (function () {
  const TRAIT_MODULES = {
    dcd_motor: {
      domain: "1. Physical & Motor",
      title: "Task-Oriented Motor & DCD Intervention (CO-OP Approach)",
      evidence: "Kaiser et al., 2015; Blank et al. EACD Guidelines",
      protocol:
        "Cognitive Orientation to Daily Occupational Performance (CO-OP): guide the patient using the 'Goal–Plan–Do–Check' metacognitive strategy on functional fine/gross motor targets (handwriting ergonomics, shoe tying, keyboarding fluency, or bilateral ball skills).",
      activities: [
        "Substitute high-volume handwriting with keyboarding/voice-to-text where motor fatigue blocks academic output.",
        "15-minute daily targeted proprioceptive & core stability drills before seated cognitive tasks."
      ],
      goal: "Reduce motor task avoidance and improve functional written/daily-living completion by 50% over 8–12 weeks."
    },
    sleep_circadian: {
      domain: "1. Physical & Sleep",
      title: "Circadian Phase Alignment & Behavioral Sleep Protocol",
      evidence: "Van Veen et al., 2010; Bijlenga et al., 2019; NICE NG87",
      protocol:
        "Address delayed dim-light melatonin onset (DLMO) via structured chronotherapy: fixed wake anchor (+/-30 min even on weekends), 20–30 min bright morning light within 30 min of waking, digital sunset 60 min pre-bed, and Cognitive Behavioral Therapy for Insomnia (CBT-I) stimulus control.",
      activities: [
        "Screen for Restless Legs Syndrome (ferritin check) or sleep-disordered breathing with primary care physician.",
        "Replace stimulating late-night screen scrolling with low-arousal audio wind-down routines."
      ],
      goal: "Advance sleep onset latency by >=30 minutes and reduce morning sleep inertia within 4 weeks."
    },
    hyperactivity_restless: {
      domain: "1. Physical & Sensory",
      title: "Channeled Movement & Arousal Self-Regulation",
      evidence: "Sarver et al., 2015; AAP Wolraich et al., 2019",
      protocol:
        "Avoid punitive demands for total stillness. Channel motor energy via non-disruptive sensory tools (chair resistance bands, silent fidgets, standing desk intervals) and scheduled 5-minute movement resets every 20–30 minutes of seated work.",
      activities: [
        "Incorporate moderate-to-vigorous aerobic exercise (20–30 min/day) prior to high-focus academic/work blocks to transiently boost catecholamine arousal."
      ],
      goal: "Maintain task engagement across 25-minute blocks using structured movement breaks rather than disruptive seat-leaving."
    },
    working_memory: {
      domain: "2. Cognitive & Executive",
      title: "Externalized Working Memory & Organization Scaffolding",
      evidence: "Safren et al., 2010 (JAMA); Solanto et al., 2010 (Am. J. Psychiatry)",
      protocol:
        "Because working memory capacity cannot be reliably 'cured' by isolated brain games alone, externalize memory at the point of performance (Barkley, 2015): single trusted capture calendar, 'One-Touch' workspace staging, and chunking large assignments into 15-minute micro-steps.",
      activities: [
        "Daily 10-minute 'Launch & Landing' checklist (morning prioritization of top 3 tasks; evening backpack/desk reset).",
        "Use visual Kanban boards ('To Do -> Doing Today -> Done') rather than hidden digital folders."
      ],
      goal: "Achieve >=80% adherence to a single external planner/task system across 6 consecutive weeks."
    },
    inhibition: {
      domain: "2. Cognitive & Executive",
      title: "Inhibitory Delay & 'Stop–Think–Act' Cueing",
      evidence: "Barkley, 2015; Pelham Behavioral Interventions",
      protocol:
        "Install external environmental friction before impulsive choices (delay rules for purchases/messages, quiet self-talk prompts) paired with immediate differential reinforcement for pausing before responding.",
      activities: [
        "Practice a 3-second 'Wait & Scan' cue in conversations or multiple-choice testing before locking in the first impulse."
      ],
      goal: "Reduce impulsive interruptions or premature task errors by >=40% in tracked daily intervals."
    },
    time_blindness: {
      domain: "2. Cognitive & Temporal",
      title: "Time-Horizon Externalization & Delay-Aversion Pacing",
      evidence: "Barkley, 2015; Sonuga-Barke Triple Pathway Model, 2010; Solanto, 2010",
      protocol:
        "Make passing time physically visible using analog countdown timers (Time Timer), Pomodoro intervals adapted to tolerance (e.g., 15/5 or 25/5), and backward scheduling from deadlines with automated transition alarms.",
      activities: [
        "Maintain a 2-week 'Estimated vs. Actual Time' log to calibrate chronic under-estimation of routine tasks.",
        "Pair low-reward waiting/chores with immediate micro-rewards or body-doubling accountability."
      ],
      goal: "Improve task duration estimation accuracy within +/-25% and eliminate missed transition deadlines."
    },
    metacognition: {
      domain: "2. Metacognitive",
      title: "Metacognitive Error-Monitoring & Calibration Training",
      evidence: "Solanto et al., 2010; Butzbach et al., 2021; Shiels & Hawk, 2010",
      protocol:
        "Compensate for attenuated automatic error monitoring (ERN) by embedding deliberate post-task verification checklists: 'Before submitting, run a 2-minute 3-point audit (directions, units/details, completeness).'",
      activities: [
        "Weekly metacognitive reflection log: identify what triggered procrastination, which strategy unblocked initiation, and calibrate confidence vs. actual score."
      ],
      goal: "Cut careless omission/detail errors in half on academic or workplace deliverables via structured self-audits."
    },
    cds_slow: {
      domain: "2. Cognitive Processing",
      title: "Processing-Speed Pacing & Cognitive Engagement Activation",
      evidence: "Becker et al., 2023 (CDS Consensus); Brown, 2013",
      protocol:
        "Reduce cognitive overwhelm on slow-processing profiles: present one instruction/problem at a time, allow extended response latency without rushing, and use high-contrast visual anchors to counter daydreaming drift.",
      activities: [
        "Pair bright ambient lighting and brisk start-up cues ('5-minute low-friction warm-up step') to overcome hypoactive initiation inertia."
      ],
      goal: "Initiate independent tasks within 3 minutes of cueing with reduced mental fatigue."
    },
    pragmatic_lang: {
      domain: "3. Language (Pragmatics)",
      title: "Peer-Mediated Pragmatic Language & Conversational Turn-Taking",
      evidence: "Cordier et al., 2013, 2018; Green et al., 2014",
      protocol:
        "Clinician-guided social-communication practice targeting turn-taking balance, topic maintenance, reading listener boredom/confusion cues, and non-disruptive conversational repair ('Wait—let me back up to clarify').",
      activities: [
        "Video self-modeling / role-play of natural peer conversations focusing on 'Ask–Listen–Link' cycles.",
        "Establish discreet partner/teacher visual cue for topic drift or interrupting."
      ],
      goal: "Demonstrate >=3 balanced turn-taking exchanges and on-topic follow-up questions per 5-minute conversation."
    },
    narrative_discourse: {
      domain: "3. Language (Discourse & Writing)",
      title: "Narrative Macrostructure & Written Discourse Scaffolding",
      evidence: "Korrel et al., 2017; Mueller & Tomblin, 2012",
      protocol:
        "Use visual story-grammar/essay graphic organizers (Setting -> Problem -> Plan -> Action -> Resolution, or Claim -> Evidence -> Link) to offload working memory before speaking or writing.",
      activities: [
        "Separate 'Brain Dump' (idea generation) from 'Sequencing' and 'Editing' into distinct timed stages to prevent executive freeze."
      ],
      goal: "Produce organized spoken/written narratives containing all 5 core structural elements with clear cohesive links."
    },
    receptive_dld: {
      domain: "3. Language (Receptive / DLD)",
      title: "Chunked Receptive Processing & Comprehension Verification",
      evidence: "Mueller & Tomblin, 2012; Korrel et al., 2017",
      protocol:
        "Obtain joint eye/auditory attention prior to instructions; deliver directives in <=2 syntactic steps paired with written/visual checklists; train the patient to use 'Teach-Back' paraphrasing.",
      activities: [
        "Full Speech-Language Pathologist (SLP) differential assessment for co-occurring Developmental Language Disorder (morphosyntax/vocabulary)."
      ],
      goal: "Accurately execute 3-step instructions using written/teach-back supports on 4 of 5 opportunities."
    },
    cluttering: {
      domain: "5. Speech (Cluttering & Rate)",
      title: "Speech Rate Pacing, Phrasing & Intelligibility Monitoring",
      evidence: "Ward, 2006; Engelhardt et al., 2010; Clinical SLP Fluency Literature",
      protocol:
        "Target tachylalia and syllable collapse through metacognitive speech monitoring: visual pacing cues, deliberate breath-group pausing at clause boundaries, over-articulation of multisyllabic words, and delayed auditory feedback (DAF) or metronome pacing in clinic.",
      activities: [
        "Record 60-second spontaneous monologues; jointly score intelligibility and syllable clarity to build self-awareness.",
        "Use a 'Pause–Organize–Speak' micro-routine before answering complex questions."
      ],
      goal: "Maintain an intelligible speaking rate (approx. 150–180 syllables/min) with >=85% listener intelligibility in spontaneous speech."
    },
    disfluencies: {
      domain: "5. Speech (Repair Disfluencies)",
      title: "Pre-Speech Formulation & Fluency Stabilization",
      evidence: "Engelhardt et al., 2010, 2012; Memory & Cognition",
      protocol:
        "Reduce mid-utterance restarts and repair disfluencies driven by impulsive lexical launch: teach brief pre-utterance silent planning (1–2 seconds), starter phrase buffers, and coordinated SLP fluency shaping if childhood-onset stuttering co-occurs.",
      activities: [
        "Practice completing one syntactic clause before launching the next thought, reducing competing lexical interference."
      ],
      goal: "Decrease mid-utterance repair disfluencies by >=35% during structured conversational/presentation tasks."
    },
    prosody_volume: {
      domain: "5. Speech (Prosody & Voice)",
      title: "Prosodic Stress & Vocal Volume Calibration",
      evidence: "Bellani et al., 2011; Green et al., 2014",
      protocol:
        "Explicitly train contrastive stress, intonation contours for questions vs. statements, and a 1–5 'Voice Volume Meter' calibrated to room distance and social setting.",
      activities: [
        "Playback audio recordings so the patient compares intended emotional tone against perceived vocal delivery."
      ],
      goal: "Modulate vocal volume and contrastive stress appropriately across 4 of 5 clinic/classroom probes."
    },
    ran_retrieval: {
      domain: "5. Speech (Lexical Retrieval / RAN)",
      title: "Lexical Retrieval & Processing-Speed Buffering",
      evidence: "Tannock, 1998; Engelhardt et al., 2012",
      protocol:
        "Teach semantic-feature circumlocution and structured word-finding bridges to replace stalled filled pauses ('um/uh') when rapid naming bottlenecks occur under time pressure.",
      activities: [
        "Pre-load domain vocabulary word banks before oral presentations or timed classroom discussions."
      ],
      goal: "Use functional retrieval strategies (category + attribute cueing) to resolve word-finding pauses within 3 seconds."
    },
    emotional_dysreg: {
      domain: "4. Emotional Regulation",
      title: "Affective De-escalation & Frustration Tolerance Protocol",
      evidence: "Barkley, 2015; Shaw et al., 2014",
      protocol:
        "Map early physiological 'heat' signals (jaw tension, racing speech, urge to quit); deploy a 90-second physiological reset (paced breathing, cold water, brief step-away) before problem-solving.",
      activities: [
        "Cognitive reappraisal scripts for all-or-nothing frustration ('This step is hard right now, not impossible')."
      ],
      goal: "De-escalate acute frustration episodes using planned coping resets without task abandonment in >=75% of logged triggers."
    },
    anxiety_mood: {
      domain: "4. Emotional & Self-Efficacy",
      title: "Strengths-Based CBT & Shame-Reduction Reframing",
      evidence: "Safren et al., 2010; NICE NG87",
      protocol:
        "Target secondary anxiety and perfectionism-procrastination loops through behavioral activation, graded exposure to avoided tasks (5-minute 'ugly first draft'), and neurodiversity-affirming psychoeducation.",
      activities: [
        "Separate moral self-worth from executive performance glitches."
      ],
      goal: "Decrease task-avoidance anxiety ratings and increase self-initiated start rate on avoided tasks."
    }
  };

  const PRESETS = {
    child_cluttering: {
      patientLabel: "Case L.K. (7 yrs)",
      ageGroup: "child",
      presentation: "combined",
      severity: "moderate",
      medStatus: "open_multimodal",
      primarySetting: "home_school",
      deliveryFormat: "individual",
      traits: ["dcd_motor", "hyperactivity_restless", "working_memory", "inhibition", "pragmatic_lang", "cluttering", "disfluencies", "emotional_dysreg"],
      customGoal: "Improve classroom turn-taking, reduce rapid cluttered speech so peers understand him, and reduce handwriting meltdowns."
    },
    teen_inattentive: {
      patientLabel: "Case M.R. (15 yrs)",
      ageGroup: "adolescent",
      presentation: "inattentive",
      severity: "moderate",
      medStatus: "on_meds",
      primarySetting: "home_school",
      deliveryFormat: "individual",
      traits: ["sleep_circadian", "working_memory", "time_blindness", "metacognition", "cds_slow", "narrative_discourse", "receptive_dld", "ran_retrieval", "anxiety_mood"],
      customGoal: "Fix late-night sleep delay, organize multi-paragraph essays without freezing, and stop losing homework deadlines."
    },
    adult_exec: {
      patientLabel: "Case D.S. (28 yrs)",
      ageGroup: "adult",
      presentation: "combined",
      severity: "moderate",
      medStatus: "on_meds",
      primarySetting: "university_work",
      deliveryFormat: "individual",
      traits: ["sleep_circadian", "working_memory", "inhibition", "time_blindness", "metacognition", "pragmatic_lang", "prosody_volume", "emotional_dysreg"],
      customGoal: "Stop arriving late to morning standups, reduce interrupting colleagues in meetings, and finish quarterly reports on schedule."
    }
  };

  function buildFoundation(input) {
    const { ageGroup, severity, medStatus, deliveryFormat } = input;
    const foundations = [];

    if (ageGroup === "preschool") {
      foundations.push({
        heading: "Primary Guideline Anchor — Preschool (Ages 4–5)",
        detail:
          "Per AAP Clinical Practice Guidelines (Wolraich et al., 2019) and Pelham's behavioral framework, <strong>evidence-based Behavioral Parent Training (BPT)</strong> and behavioral classroom management are <strong>first-line</strong> before considering pharmacotherapy. Medication is reserved only for severe impairment unresponsive to behavioral intervention.",
        cite: "Wolraich et al., 2019 (Pediatrics); Pelham & Fabiano, 2008"
      });
    } else if (ageGroup === "child") {
      foundations.push({
        heading: "Primary Guideline Anchor — School-Age Child (Ages 6–11)",
        detail:
          "The NIMH MTA Study (1999) and AAP Guidelines (2019) support <strong>multimodal treatment</strong>: structured Behavioral Parent Training + Classroom Behavioral Management (Daily Report Card), combined with medical evaluation for stimulant pharmacotherapy (methylphenidate generally preferred first-choice in youth; Cortese et al., 2018) when severity is moderate-to-severe.",
        cite: "MTA Cooperative Group, 1999; Wolraich et al., 2019; Cortese et al., 2018"
      });
    } else if (ageGroup === "adolescent") {
      foundations.push({
        heading: "Primary Guideline Anchor — Adolescent (Ages 12–17)",
        detail:
          "Adolescent care shifts toward collaborative autonomy: motivational interviewing, teen-owned organizational/metacognitive systems (STAND / Solanto-style TOP skills), academic accommodations, and carefully titrated pharmacotherapy (if clinically indicated and consented) with driving/sleep monitoring.",
        cite: "Wolraich et al., 2019; NICE NG87; Sibley et al."
      });
    } else {
      foundations.push({
        heading: "Primary Guideline Anchor — Adult (Ages 18+)",
        detail:
          "Per NICE NG87 and landmark RCTs (Safren et al., 2010 JAMA; Solanto et al., 2010 Am. J. Psychiatry), adult care pairs individualized <strong>CBT for Adult ADHD</strong> and/or <strong>Metacognitive Therapy (MCT)</strong> with workplace/university accommodations. When pharmacotherapy is part of care, amphetamines/methylphenidate show highest short-term efficacy (Cortese et al., 2018), while CBT builds skills medication alone does not teach.",
        cite: "Safren et al., 2010; Solanto et al., 2010; Cortese et al., 2018; NICE NG87"
      });
    }

    if (medStatus === "non_pharm") {
      foundations.push({
        heading: "Non-Pharmacological Preference Honored",
        detail:
          "Plan prioritizes high-density behavioral structuring, environmental externalization, sleep/aerobic optimization, and targeted SLP/OT skill training. Note: if severe impairment persists after 8–12 weeks of faithful psychosocial care, revisit medical consultation per NICE NG87.",
        cite: "NICE NG87; Faraone et al., 2021"
      });
    } else if (medStatus === "on_meds") {
      foundations.push({
        heading: "Skill-Building Augmentation on Stable Medication",
        detail:
          "Directly mirrors Safren et al. (2010) eligibility: pharmacotherapy reduces core neurochemical noise, creating a therapeutic window to consolidate executive habits, pragmatic communication, and speech pacing.",
        cite: "Safren et al., 2010 (JAMA)"
      });
    } else {
      foundations.push({
        heading: "Multimodal Evaluation Pathway",
        detail:
          `Severity (${severity}) + ${deliveryFormat} delivery supports parallel psychoeducation, environmental structuring, and physician consultation (pediatrician/psychiatrist) to evaluate risk-benefit of medication alongside skill therapy.`,
        cite: "MTA Cooperative Group, 1999; Cortese et al., 2018"
      });
    }

    return foundations;
  }

  function buildAccommodations(input) {
    const items = [];
    if (input.primarySetting === "home_school") {
      items.push("Classroom seating near instruction source / away from high-traffic distraction zones; discrete non-verbal teacher check-in cue.");
      items.push("Written + visual 1–2 step task checklists on desk; chunked assignments with interim checkpoints rather than single distant deadlines.");
      items.push("Section 504 / IEP consideration: extended test time (1.5x), quiet testing room, movement breaks, and keyboarding/speech-to-text if motor/written expression is impacted.");
      items.push("Home: 'Launch Pad' by front door for backpack/keys, visual evening routine chart, and immediate positive reinforcement ratios (4:1 praise-to-correction).");
    } else if (input.primarySetting === "university_work") {
      items.push("Workplace/University ADA / NICE adjustments: written meeting agendas & action-item recaps, noise-canceling headphones or quiet focus blocks.");
      items.push("Recorded lectures / AI-assisted meeting transcripts to offset working-memory and receptive encoding drops.");
      items.push("Asynchronous check-ins with supervisor/academic coach twice weekly to break long projects into visible milestones.");
    } else {
      items.push("Structured peer-group playdates or communication clubs with clear turn-taking games and adult/clinician coaching fades.");
      items.push("Home & clinic visual pacing boards, predictable transitions with 5-minute countdown warnings, and strengths-based feedback.");
    }
    return items;
  }

  function generatePlan(input) {
    const selectedTraits = input.traits.length ? input.traits : ["working_memory"];
    const modules = selectedTraits.map((key) => TRAIT_MODULES[key]).filter(Boolean);
    const foundations = buildFoundation(input);
    const accommodations = buildAccommodations(input);

    const hasSpeechOrLang = selectedTraits.some((t) =>
      ["pragmatic_lang", "narrative_discourse", "receptive_dld", "cluttering", "disfluencies", "prosody_volume", "ran_retrieval"].includes(t)
    );
    const hasMotorOrSleep = selectedTraits.some((t) => ["dcd_motor", "sleep_circadian"].includes(t));

    const team = ["Behavioral Therapist / Psychologist (ADHD-trained)"];
    if (input.medStatus !== "non_pharm" && input.ageGroup !== "preschool") {
      team.push("Prescribing Physician (Psychiatrist / Developmental Pediatrician)");
    }
    if (hasSpeechOrLang) team.push("Speech-Language Pathologist (SLP — Pragmatics & Fluency/Cluttering)");
    if (selectedTraits.includes("dcd_motor")) team.push("Occupational Therapist (OT — CO-OP / Fine & Gross Motor)");
    if (input.primarySetting === "home_school") team.push("Parents / Caregivers + School Teacher / SEN Coordinator");
    if (hasMotorOrSleep && selectedTraits.includes("sleep_circadian")) team.push("Sleep / Primary Care Review (DLMO / RLS Ferritin Check)");

    const roadmap = [
      {
        phase: "Weeks 1–3: Foundation & Externalization",
        focus:
          "Psychoeducation (destigmatizing neurobiology), baseline tracking, environmental setup (visual timers, planner, sleep anchor), and caregiver/teacher or workplace alignment."
      },
      {
        phase: "Weeks 4–8: Targeted Skill Acquisition",
        focus:
          `Active weekly sessions across ${modules.length} selected domain module(s)${hasSpeechOrLang ? " including SLP pragmatic/fluency practice" : ""}${selectedTraits.includes("dcd_motor") ? " and OT motor strategies" : ""}. High-frequency reinforcement & cueing.`
      },
      {
        phase: "Weeks 9–12: Generalization & Metacognitive Calibration",
        focus:
          "Fade external prompts toward self-monitoring checklists, stress-test skills in real classrooms/meetings/social settings, measure SMART targets, and establish relapse-prevention maintenance."
      }
    ];

    const citationsUsed = Array.from(
      new Set([
        ...foundations.map((f) => f.cite),
        ...modules.map((m) => m.evidence)
      ])
    );

    return {
      input,
      foundations,
      team,
      modules,
      accommodations,
      roadmap,
      citationsUsed
    };
  }

  function toMarkdown(plan) {
    const { input, foundations, team, modules, accommodations, roadmap, citationsUsed } = plan;
    const lines = [
      `# Customized Evidence-Based ADHD Therapy Program`,
      `- **Patient:** ${input.patientLabel || "Unspecified Case"}`,
      `- **Developmental Stage:** ${input.ageGroup} | **Presentation:** ${input.presentation} | **Severity:** ${input.severity}`,
      `- **Setting:** ${input.primarySetting} | **Format:** ${input.deliveryFormat} | **Pharmacotherapy Status:** ${input.medStatus}`,
      input.customGoal ? `- **Patient/Family Goal:** ${input.customGoal}` : "",
      "",
      `## 1. Clinical Guideline Anchor`,
      ...foundations.map((f) => `- **${f.heading}:** ${f.detail.replace(/<[^>]+>/g, "")} *(${f.cite})*`),
      "",
      `## 2. Recommended Multidisciplinary Team`,
      ...team.map((t) => `- ${t}`),
      "",
      `## 3. Tailored Intervention Modules (${modules.length})`,
      ...modules.flatMap((m, i) => [
        `### ${i + 1}. ${m.title} [${m.domain}]`,
        `- **Evidence Base:** ${m.evidence}`,
        `- **Protocol:** ${m.protocol}`,
        ...m.activities.map((a) => `  - Activity: ${a}`),
        `- **Measurable Goal:** ${m.goal}`,
        ""
      ]),
      `## 4. 12-Week Phased Roadmap`,
      ...roadmap.map((r) => `- **${r.phase}:** ${r.focus}`),
      "",
      `## 5. Environmental & Accommodation Toolkit`,
      ...accommodations.map((a) => `- ${a}`),
      "",
      `## 6. Evidence Citations Supporting This Plan`,
      ...citationsUsed.map((c) => `- ${c}`),
      "",
      `> *Educational clinical-planning synthesis only; finalize diagnosis and medical decisions with licensed clinicians.*`
    ];
    return lines.filter((l) => l !== "").join("\n");
  }

  return {
    PRESETS,
    generatePlan,
    toMarkdown
  };
})();
