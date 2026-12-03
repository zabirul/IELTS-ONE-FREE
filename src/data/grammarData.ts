import { GrammarLesson } from '../types';

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: 'gram-1',
    title: 'Inversion for Emphasis & Formal Register',
    category: 'Advanced Sentence Structures',
    bandImpact: 'Pushes Grammatical Range to Band 8.0+',
    explanation: 'Inversion involves placing the auxiliary verb before the subject when a negative or restrictive adverbial begins the clause. It creates dramatic emphasis and signals sophisticated academic register in Writing Task 2 and Speaking Part 3.',
    formula: 'Negative/Restrictive Adverb + Auxiliary Verb + Subject + Main Verb',
    correctExamples: [
      'Not only does renewable energy curb carbon emissions, but it also creates high-skilled employment.',
      'Rarely have global societies witnessed such exponential technological disruption.',
      'Under no circumstances should public healthcare funding be privatized without regulatory safeguards.',
    ],
    commonMistakes: [
      {
        mistake: 'Not only renewable energy curbs emissions, but also it creates jobs.',
        correction: 'Not only does renewable energy curb emissions, but it also creates jobs.',
        reason: 'Failed to invert the auxiliary verb "does" before the subject "renewable energy".',
      },
      {
        mistake: 'Never society has seen such rapid changes.',
        correction: 'Never has society seen such rapid changes.',
        reason: 'Subject-verb word order must be reversed after fronted negative adverbials like "Never".',
      },
    ],
    quizQuestions: [
      {
        id: 'gq-1',
        question: 'Select the grammatically correct inverted sentence:',
        options: [
          'Seldom individuals question the authenticity of digital news feeds.',
          'Seldom do individuals question the authenticity of digital news feeds.',
          'Seldom individuals do question the authenticity of digital news feeds.',
          'Seldom are questioning individuals the authenticity of digital news feeds.',
        ],
        correctIndex: 1,
        explanation: 'Fronting "Seldom" requires subject-auxiliary inversion with "do".',
      },
    ],
  },
  {
    id: 'gram-2',
    title: 'Passive Voice in Academic Task 1 & Reports',
    category: 'Academic Writing & Objectivity',
    bandImpact: 'Essential for Task 1 Band 7.0+ Process & Trends',
    explanation: 'Passive structures shift focus from the agent/actor onto the action, data trend, or manufacturing process itself, providing objective, impersonal academic tone.',
    formula: 'Subject + form of "to be" + Past Participle (+ by agent optional)',
    correctExamples: [
      'In the first stage, saline seawater is desalinated through reverse osmosis membranes.',
      'A notable upward trajectory was witnessed in electric vehicle registrations between 2018 and 2022.',
      'Raw botanical materials are subsequently packaged and dispatched to retail hubs.',
    ],
    commonMistakes: [
      {
        mistake: 'The factory workers heat the mixture and then they filter it.',
        correction: 'The mixture is heated and subsequently filtered.',
        reason: 'Academic process descriptions should prioritize the product/steps rather than conversational "they" pronouns.',
      },
    ],
    quizQuestions: [
      {
        id: 'gq-2',
        question: 'Which sentence best exemplifies formal Academic Task 1 process reporting?',
        options: [
          'Then they put the purified water in big steel bottles.',
          'Subsequently, the purified water is transferred into stainless steel reservoirs.',
          'After that, somebody transfers the purified water into bottles.',
          'The water gets put into bottles next.',
        ],
        correctIndex: 1,
        explanation: 'Uses formal connective "Subsequently" and passive voice "is transferred".',
      },
    ],
  },
  {
    id: 'gram-3',
    title: 'Mixed & Unreal Conditionals for Speculative Analysis',
    category: 'Complex Sentence Structures',
    bandImpact: 'Demonstrates high grammatical range in Speaking Part 3 and Task 2',
    explanation: 'Conditionals allow you to evaluate hypothetical policies, past decisions with present consequences, and counterfactual arguments.',
    formula: 'If + Past Perfect, Subject + would/could + Bare Infinitive (Past condition with present outcome)',
    correctExamples: [
      'Had municipal planners invested in light rail twenty years ago, traffic congestion would not be so acute today.',
      'If governments were to subsidize sustainable agriculture, food prices would stabilize globally.',
    ],
    commonMistakes: [
      {
        mistake: 'If the government would invest more money, the problems will disappear.',
        correction: 'If the government invested more money, the problems would disappear.',
        reason: 'Never place "would" in the "if" conditional clause.',
      },
    ],
    quizQuestions: [
      {
        id: 'gq-3',
        question: 'Which conditional clause correctly expresses an inverted unreal hypothesis?',
        options: [
          'If had the authorities acted sooner, the crisis could have been avoided.',
          'Had the authorities acted sooner, the crisis could have been avoided.',
          'Did the authorities act sooner, the crisis could have been avoided.',
          'Would the authorities act sooner, the crisis was avoided.',
        ],
        correctIndex: 1,
        explanation: '"Had the authorities acted sooner" is the correct inverted third conditional form omitting "if".',
      },
    ],
  },
];
