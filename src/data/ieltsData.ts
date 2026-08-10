import { IeltsPart, BandCriterion } from '../types';

export const IELTS_PARTS: IeltsPart[] = [
  {
    id: 'part-1',
    partNumber: 1,
    title: 'Part 1: Introduction & Personal Questions',
    subtitle: 'Warm-up conversational phase on familiar, everyday topics',
    duration: '4 – 5 minutes',
    url: 'https://ielts-speaking-part-1-1.vercel.app/',
    badge: 'Warm-Up & Personal',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    summary: 'Part 1 begins with ID verification followed by general questions about yourself, your life, work, study, family, hobbies, hometown, daily routines, or preferences. Answers should be natural, expanded slightly beyond simple "yes/no", typically 2–3 full sentences per question.',
    formatOverview: [
      'Examiner verifies candidate ID and introduces themselves.',
      'Includes 2 to 3 topic sets (e.g., Hometown, Work/Studies, Music, Snacks).',
      'Each topic consists of 3 to 4 direct questions.',
      'Requires rapid, fluent answers without long hesitation.'
    ],
    keyObjectives: [
      'Demonstrate immediate fluency and natural response speed.',
      'Show range of present, past, and basic preference tenses.',
      'Avoid short one-word answers by adding reasons or examples.'
    ],
    skillsEvaluated: [
      'Basic Conversational Speed',
      'Personal Expressiveness',
      'Natural Intonation',
      'Everyday Vocabulary'
    ],
    proTips: [
      'Use the "Direct Answer + Reason/Detail" structure for every response.',
      'Avoid memorized full scripts—examiners notice unnatural rhythm.',
      'Vary your sentence beginnings (e.g., "To be honest...", "As a matter of fact...").'
    ],
    sampleQuestions: [
      'Do you work or are you a student?',
      'What do you like most about your hometown?',
      'How often do you listen to music during the week?',
      'Do you prefer spending time indoors or outdoors on weekends?'
    ],
    commonTopics: ['Work/Studies', 'Hometown', 'Accommodation', 'Music', 'Food & Cooking', 'Weather & Seasons', 'Technology'],
    preparationStrategy: 'Practice expanding 2-sentence answers into 3 sentences by explaining *why* or giving a quick specific memory/example.'
  },
  {
    id: 'part-2',
    partNumber: 2,
    title: 'Part 2: Individual Long Turn (Cue Card)',
    subtitle: '1-minute preparation followed by a 1 to 2-minute monologue',
    duration: '3 – 4 minutes',
    url: 'https://ielts-speaking-part-2-simulator.vercel.app/',
    badge: 'Cue Card & Speech',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    summary: 'You receive a cue card with a main topic and 3–4 bullet points to guide your talk. You have 1 minute to take written notes using paper and pencil, then you speak continuously for up to 2 minutes until the examiner stops you. Afterward, 1 or 2 quick follow-up questions may be asked.',
    formatOverview: [
      '1 minute preparation time with paper and pencil provided.',
      'Cue card outlines topic: What/Who/Where/When, Why, and how you feel about it.',
      '1 to 2 minute continuous speech without examiner interruption.',
      '1 or 2 optional rounding-off questions from the examiner.'
    ],
    keyObjectives: [
      'Structure a coherent narrative with smooth chronological flow.',
      'Maintain continuous speech for the full 2 minutes without mid-speech pauses.',
      'Use descriptive adjectives, past tenses, and narrative linking words.'
    ],
    skillsEvaluated: [
      'Extended Discourse Coherence',
      'Narrative & Descriptive Range',
      'Time Management under pressure',
      'Topic Relevance'
    ],
    proTips: [
      'Use your 1-minute prep to note keywords and bullet points in chronological order.',
      'Structure your talk: Introduction -> Background -> Main Event/Details -> Feelings/Reflection.',
      'Don’t panic if the examiner stops you at 2 minutes—it means you filled the time well!'
    ],
    sampleQuestions: [
      'Describe a memorable trip you took with friends or family.',
      'Describe a person who has greatly influenced your life or career.',
      'Describe a skill or activity you learned recently.',
      'Describe a traditional festival or celebration in your culture.'
    ],
    commonTopics: ['People & Role Models', 'Places & Travel', 'Events & Celebrations', 'Objects & Belongings', 'Activities & Experiences'],
    preparationStrategy: 'Use the 1-minute planning technique: write 1 key idea word per bullet point plus 3 transition connectors.'
  },
  {
    id: 'part-3',
    partNumber: 3,
    title: 'Part 3: In-Depth Analytical Discussion',
    subtitle: 'Abstract thematic debate connected to the Part 2 topic',
    duration: '4 – 5 minutes',
    url: 'https://ielts-speaking-part-3-simulator-1.vercel.app/',
    badge: 'Abstract Discussion',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
    summary: 'Part 3 shifts from personal experiences to general, abstract ideas. The examiner asks probing questions based on the broad topic of Part 2. You are evaluated on your ability to analyze issues, speculate about future trends, evaluate pros and cons, express nuanced agreement/disagreement, and justify opinions.',
    formatOverview: [
      'Dynamic back-and-forth academic/formal discussion with examiner.',
      'Questions focus on society, global trends, technology, education, and human behavior.',
      'Requires extended answers (3 to 5 well-developed sentences per prompt).',
      'Examiner may challenge your statements to test your linguistic range.'
    ],
    keyObjectives: [
      'Discuss general societal views rather than personal "I/me" stories.',
      'Use sophisticated academic discourse markers (e.g., "From a broader perspective...").',
      'Speculate using modal verbs and conditional sentence structures.'
    ],
    skillsEvaluated: [
      'Abstract Reasoning & Justification',
      'Advanced Lexical Resource',
      'Complex Grammar Structures',
      'Cohesive Discourse Markers'
    ],
    proTips: [
      'Avoid talking about yourself—speak about people in general, society, or age groups.',
      'Use the A.R.E.A. method: Answer, Reason, Example/Elaboration, Alternative view.',
      'If you need a moment to think, use natural fillers like "That is an intriguing question..."'
    ],
    sampleQuestions: [
      'How has modern technology changed the way people maintain friendships?',
      'Do you think governments should invest more in public transport or green spaces?',
      'What impact does social media advertising have on consumer behavior?',
      'How might work-life balance evolve over the next twenty years?'
    ],
    commonTopics: ['Technology & AI', 'Education & Career', 'Tourism & Environment', 'Culture & Globalization', 'Social Media & Communication'],
    preparationStrategy: 'Practice structuring responses with point, reason, counter-perspective, and future prediction modal verbs.'
  }
];

export const BAND_CRITERIA: BandCriterion[] = [
  {
    title: 'Fluency & Coherence',
    shortCode: 'FC',
    description: 'Speaks smoothly without long hesitation, uses range of cohesive devices, and organizes thoughts logically.',
    highBandTips: [
      'Minimize self-correction and hesitation for vocabulary.',
      'Use natural connectors (e.g. "Consequently", "On the flip side", "Having said that").',
      'Develop ideas fully without short incomplete thoughts.'
    ]
  },
  {
    title: 'Lexical Resource',
    shortCode: 'LR',
    description: 'Uses a flexible, precise range of vocabulary, idiomatic expressions, and topic-specific collocations.',
    highBandTips: [
      'Use topic-tailored collocations naturally.',
      'Avoid overusing basic adjectives like "good", "bad", "nice", or "big".',
      'Paraphrase effectively when trying to recall specific words.'
    ]
  },
  {
    title: 'Grammatical Range & Accuracy',
    shortCode: 'GRA',
    description: 'Uses complex sentence structures (conditionals, relative clauses, passive voice) with high accuracy.',
    highBandTips: [
      'Mix simple, compound, and complex sentence patterns.',
      'Utilize conditionals (e.g., "If governments were to invest...").',
      'Maintain subject-verb agreement and tense consistency.'
    ]
  },
  {
    title: 'Pronunciation',
    shortCode: 'P',
    description: 'Speaks clearly with natural rhythm, stress, intonation, and easy-to-understand articulation.',
    highBandTips: [
      'Emphasize key content words through sentence stress.',
      'Use rising and falling intonation for questions and statements.',
      'Ensure individual phonemes are articulated distinctly.'
    ]
  }
];
