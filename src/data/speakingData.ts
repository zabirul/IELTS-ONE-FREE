import { SpeakingPartData } from '../types';

export const SPEAKING_SETS: {
  topic: string;
  part1: SpeakingPartData;
  part2: SpeakingPartData;
  part3: SpeakingPartData;
}[] = [
  {
    topic: 'Technology & Urban Living',
    part1: {
      partNumber: 1,
      title: 'Part 1: Everyday Life & Digital Tools',
      topic: 'Technology & Daily Routine',
      instructions: 'The examiner will introduce themselves and ask you questions about familiar everyday topics.',
      questions: [
        'Could you tell me a little bit about what you do—do you work or are you a student?',
        'How much time do you spend using digital technology or smartphones during a normal day?',
        'Do you think technology makes it easier or harder to relax in your free time?',
        'What is one technological device you couldn’t live without?',
      ],
    },
    part2: {
      partNumber: 2,
      title: 'Part 2: Individual Long Turn (Cue Card)',
      topic: 'Describe an environmental initiative in your community',
      instructions: 'You will have 1 minute to make notes and 2 minutes to speak on this topic.',
      cueCard: {
        topic: 'Describe an environmental or conservation project you know about',
        bulletPoints: [
          'What the project or initiative is',
          'Where and when it was established',
          'How local people or organizations participate',
          'And explain why you think this initiative is beneficial or important',
        ],
        prepTimeSeconds: 60,
        speakingTimeSeconds: 120,
      },
    },
    part3: {
      partNumber: 3,
      title: 'Part 3: Two-Way Discussion (Abstract Analysis)',
      topic: 'Environmental Responsibility & Societal Change',
      instructions: 'The examiner will ask broader, more abstract questions linked to the Part 2 theme.',
      questions: [
        'To what extent should individual citizens be held accountable for climate mitigation compared to multinational corporations?',
        'How can educational institutions effectively instill environmental consciousness in young learners?',
        'Some argue that economic growth and environmental preservation are inherently incompatible. What is your view?',
        'Do you believe international global summits produce tangible ecological progress?',
      ],
    },
  },
  {
    topic: 'Education & Lifelong Learning',
    part1: {
      partNumber: 1,
      title: 'Part 1: Studies, Reading & Memory',
      topic: 'Education & Hobbies',
      instructions: 'Answer naturally and concisely with reasons and examples.',
      questions: [
        'What subjects did you find most enjoyable during your primary school years?',
        'Do you prefer reading printed physical books or digital e-books?',
        'How often do you visit a public library or quiet study space?',
        'Do you find it easy to remember names and numbers?',
      ],
    },
    part2: {
      partNumber: 2,
      title: 'Part 2: Individual Long Turn (Cue Card)',
      topic: 'Describe a skill you learned outside formal schooling',
      instructions: 'Take 1 minute to plan notes. Speak continuously for up to 2 minutes.',
      cueCard: {
        topic: 'Describe a useful skill you learned independently outside of school or university',
        bulletPoints: [
          'What the skill is and why you decided to learn it',
          'How you went about learning and practicing it',
          'What difficulties or hurdles you encountered along the way',
          'And explain how this skill has helped you in your everyday or professional life',
        ],
        prepTimeSeconds: 60,
        speakingTimeSeconds: 120,
      },
    },
    part3: {
      partNumber: 3,
      title: 'Part 3: The Future of Global Education',
      topic: 'Pedagogy & Digital Transformation',
      instructions: 'Explore deeper concepts and speculate on societal trends.',
      questions: [
        'Will artificial intelligence and automated tutoring systems ever completely replace human teachers?',
        'Why do many employers prioritize soft skills like emotional intelligence over technical credentials today?',
        'Is higher university education accessible enough to candidates from low-income socioeconomic backgrounds?',
      ],
    },
  },
];
