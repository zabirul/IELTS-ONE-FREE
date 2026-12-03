import { WritingTaskData } from '../types';

export const WRITING_TASKS: WritingTaskData[] = [
  {
    id: 'acad-task1-01',
    taskType: 'task-1',
    examType: 'academic',
    title: 'Global Renewable Energy Investment by Sector (2015-2025)',
    prompt: 'The chart below shows global investments (in billions of USD) across three renewable energy sectors: Solar, Wind, and Hydroelectric power between 2015 and 2025.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    timeLimitMinutes: 20,
    minWords: 150,
    chartType: 'bar',
    chartDetails: {
      labels: ['2015', '2018', '2021', '2024', '2025 (Proj.)'],
      datasets: [
        { label: 'Solar PV (Billion $)', data: [140, 185, 260, 390, 450], color: '#F5A623' },
        { label: 'Wind Power (Billion $)', data: [110, 130, 175, 230, 260], color: '#36C6D9' },
        { label: 'Hydroelectric (Billion $)', data: [65, 68, 62, 58, 55], color: '#477BFA' },
      ],
      notes: 'Values are indicated in billions of US Dollars ($). Data compiled from International Energy Agency benchmarks.',
    },
  },
  {
    id: 'gt-task1-01',
    taskType: 'task-1',
    examType: 'general',
    title: 'Formal Letter to Municipal District Council',
    prompt: 'You recently learned that your local municipal council plans to curtail the operating hours of your neighbourhood public library.\n\nWrite a formal letter to the Council Director. In your letter:\n• Explain how you and your community utilize the library facilities\n• Describe the negative repercussions of reduced opening hours\n• Propose viable alternatives or compromises to keep the facility open\n\nWrite at least 150 words. Begin your letter with: "Dear Sir or Madam,"',
    timeLimitMinutes: 20,
    minWords: 150,
    chartType: 'letter',
    letterGuidelines: [
      'Maintain an appropriately formal and respectful tone throughout.',
      'Cover all three bullet points evenly with concrete examples.',
      'Use formal sign-off: "Yours faithfully," followed by your name.',
    ],
  },
  {
    id: 'task2-01',
    taskType: 'task-2',
    examType: 'academic',
    title: 'Artificial Intelligence & Modern Workforce',
    prompt: 'Some people argue that rapid advancements in artificial intelligence will eliminate millions of careers and trigger unprecedented social inequality. Others maintain that AI will generate superior employment opportunities and unprecedented productivity.\n\nDiscuss both these views and give your own reasoned opinion. Give reasons for your answer and include any relevant examples from your knowledge or experience. Write at least 250 words.',
    timeLimitMinutes: 40,
    minWords: 250,
  },
  {
    id: 'task2-02',
    taskType: 'task-2',
    examType: 'academic',
    title: 'Space Exploration vs Earth Conservation',
    prompt: 'Governments spend vast financial resources on deep-space exploration and lunar missions. However, critics argue that these funds should be directed entirely toward addressing immediate terrestrial crises, such as climate change and poverty.\n\nTo what extent do you agree or disagree with this statement? Write at least 250 words.',
    timeLimitMinutes: 40,
    minWords: 250,
  },
];
