export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
}

export interface Section {
  id: string;
  key: string;
  title: string;
  subtitle: string;
  color: string;
  questions: Question[];
}

const optionSets = {
  leadership: [
    { id: 'a', text: 'Take charge and direct the team decisively' },
    { id: 'b', text: 'Motivate others through enthusiasm and energy' },
    { id: 'c', text: 'Provide steady, consistent support to my team' },
    { id: 'd', text: 'Ensure accuracy and quality in every detail' },
  ],
  problemSolving: [
    { id: 'a', text: 'Act swiftly and decisively to find solutions' },
    { id: 'b', text: 'Brainstorm openly with others to generate ideas' },
    { id: 'c', text: 'Follow established methods that have proven reliable' },
    { id: 'd', text: 'Analyze the situation thoroughly before responding' },
  ],
  communication: [
    { id: 'a', text: 'Direct and to the point — I say what I mean' },
    { id: 'b', text: 'Engaging and expressive — I love telling stories' },
    { id: 'c', text: 'Patient and attentive — I listen more than I speak' },
    { id: 'd', text: 'Precise and factual — I back up what I say with data' },
  ],
  conflict: [
    { id: 'a', text: 'Confront the issue head-on and resolve it quickly' },
    { id: 'b', text: 'Talk it through and find a way to maintain relationships' },
    { id: 'c', text: 'Avoid confrontation and give it time to settle down' },
    { id: 'd', text: 'Gather all the facts before addressing the conflict' },
  ],
  goals: [
    { id: 'a', text: 'Set ambitious targets and push hard to achieve them' },
    { id: 'b', text: 'Inspire others to join me in reaching shared goals' },
    { id: 'c', text: 'Work steadily and reliably toward long-term objectives' },
    { id: 'd', text: 'Plan meticulously to ensure goals are achievable and realistic' },
  ],
  decisions: [
    { id: 'a', text: 'Make quick decisions based on intuition and results' },
    { id: 'b', text: 'Involve others and make decisions collaboratively' },
    { id: 'c', text: 'Take time to weigh all options before deciding' },
    { id: 'd', text: 'Rely on data and logic to guide my decisions' },
  ],
  change: [
    { id: 'a', text: 'Drive change — I see it as an opportunity to gain ground' },
    { id: 'b', text: 'Embrace change and get others excited about new possibilities' },
    { id: 'c', text: 'Accept change gradually when I understand its purpose' },
    { id: 'd', text: 'Carefully evaluate change to minimize risks and errors' },
  ],
  teamwork: [
    { id: 'a', text: 'Lead with a clear direction and hold the team accountable' },
    { id: 'b', text: 'Foster team spirit and celebrate everyone\'s contributions' },
    { id: 'c', text: 'Be the dependable backbone that others can count on' },
    { id: 'd', text: 'Keep the team organized, compliant, and focused on quality' },
  ],
  motivation: [
    { id: 'a', text: 'Winning, achieving results, and overcoming challenges' },
    { id: 'b', text: 'Recognition, fun, and building meaningful relationships' },
    { id: 'c', text: 'Stability, security, and a harmonious environment' },
    { id: 'd', text: 'Accuracy, correctness, and producing high-quality work' },
  ],
  feedback: [
    { id: 'a', text: 'Give direct, blunt feedback focused on results' },
    { id: 'b', text: 'Give positive, uplifting feedback that inspires improvement' },
    { id: 'c', text: 'Give gentle, considerate feedback to avoid hurting feelings' },
    { id: 'd', text: 'Give detailed, specific feedback to help them improve' },
  ],
  stress: [
    { id: 'a', text: 'Become more demanding and push through with force' },
    { id: 'b', text: 'Talk to someone or find a distraction to lift my mood' },
    { id: 'c', text: 'Withdraw quietly and need time alone to recharge' },
    { id: 'd', text: 'Become overly critical of myself and others around me' },
  ],
  pace: [
    { id: 'a', text: 'Fast-paced — I get impatient with delays and slowness' },
    { id: 'b', text: 'Dynamic — I like variety and hate monotony' },
    { id: 'c', text: 'Steady — I prefer a consistent, predictable rhythm' },
    { id: 'd', text: 'Methodical — I want to do things right, not just fast' },
  ],
  creativity: [
    { id: 'a', text: 'Innovate boldly — I push boundaries to get results' },
    { id: 'b', text: 'Generate exciting ideas and rally people around them' },
    { id: 'c', text: 'Improve existing methods in a practical, reliable way' },
    { id: 'd', text: 'Apply structured creativity grounded in research and logic' },
  ],
  authority: [
    { id: 'a', text: 'Comfortable challenging authority to achieve better outcomes' },
    { id: 'b', text: 'Persuade authority through charm and positive influence' },
    { id: 'c', text: 'Respect authority and follow rules unless they seem wrong' },
    { id: 'd', text: 'Question authority through facts, data, and careful reasoning' },
  ],
  recognition: [
    { id: 'a', text: 'Acknowledge results — what was accomplished matters most' },
    { id: 'b', text: 'Public praise and recognition in front of others' },
    { id: 'c', text: 'Sincere, private appreciation for my loyalty and effort' },
    { id: 'd', text: 'Acknowledgment of the quality and precision of my work' },
  ],
};

function makeQuestions(topicKeys: (keyof typeof optionSets)[], prompts: string[]): Question[] {
  return topicKeys.map((key, i) => ({
    id: `q${i + 1}`,
    text: prompts[i],
    options: optionSets[key],
  }));
}

const professionalTypicalPrompts = [
  'When leading a project at work, I tend to...',
  'When faced with a work problem, my first response is to...',
  'In professional conversations, my communication style is typically...',
  'When a conflict arises at work, I prefer to...',
  'When setting professional goals, I usually...',
  'When I need to make an important work decision, I...',
  'When my organization introduces major change, I...',
  'When working in a team on a professional project, I...',
  'What drives me most at work is...',
  'When giving colleagues feedback on their performance, I...',
  'When I face pressure or tight deadlines at work, I...',
  'My preferred work pace is typically...',
  'In a professional context, my approach to creativity is to...',
  'My natural response to authority figures at work is to...',
  'The type of recognition I value most at work is...',
];

const professionalStressfulPrompts = [
  'Under high work pressure, my leadership style shifts to...',
  'When a crisis hits at work, I typically...',
  'When stressed at work, my communication tends to become more...',
  'When conflict escalates in a professional setting, I...',
  'When my work goals are blocked or threatened, I...',
  'Under extreme time pressure at work, I make decisions by...',
  'When forced into unwanted change at work, I...',
  'When the team is under stress, my role tends to be...',
  'Under work stress, what drives me most is...',
  'When stressed, my feedback to colleagues becomes...',
  'Under heavy work stress, I cope by...',
  'When deadlines pile up, my work pace becomes...',
  'In a high-stakes professional situation, my creativity...',
  'When authority makes poor decisions under pressure, I...',
  'When stressed at work, the recognition I crave most is...',
];

const personalTypicalPrompts = [
  'In my personal life, when organizing activities, I tend to...',
  'When a personal problem arises, my first instinct is to...',
  'In personal relationships, my communication style is usually...',
  'When conflict occurs in my personal life, I prefer to...',
  'When setting personal goals, I typically...',
  'When making important personal decisions, I...',
  'When my personal routines or plans are disrupted, I...',
  'In group social settings, my natural role is to...',
  'In my personal life, what motivates me most is...',
  'When giving feedback to friends or family, I...',
  'When I feel personally stressed or overwhelmed, I...',
  'My preferred pace in personal life is...',
  'In personal projects or hobbies, my approach to creativity is...',
  'In personal relationships, my response to rules or norms is...',
  'The recognition I value most from loved ones is...',
];

const personalStressfulPrompts = [
  'When personal life becomes very demanding, my approach to organizing is...',
  'In a personal crisis, my instinctive reaction is to...',
  'When personally stressed, my communication with loved ones tends to...',
  'When personal conflict becomes intense, I...',
  'When my personal goals face major setbacks, I...',
  'When under personal stress and needing to decide quickly, I...',
  'When major unwanted change disrupts my personal life, I...',
  'When loved ones around me are in distress, I...',
  'When personally depleted, what I need most is...',
  'When stressed, I tend to give personal feedback that is...',
  'My primary stress-coping behavior in personal life is...',
  'Under personal stress, my pace and energy levels...',
  'When personally overwhelmed, my creative thinking...',
  'When personal norms or expectations feel suffocating, I...',
  'When I\'m at my lowest personally, the recognition I desperately need is...',
];

function buildSection(
  id: string,
  key: string,
  title: string,
  subtitle: string,
  color: string,
  prompts: string[]
): Section {
  const topicOrder: (keyof typeof optionSets)[] = [
    'leadership', 'problemSolving', 'communication', 'conflict', 'goals',
    'decisions', 'change', 'teamwork', 'motivation', 'feedback',
    'stress', 'pace', 'creativity', 'authority', 'recognition',
  ];
  return {
    id,
    key,
    title,
    subtitle,
    color,
    questions: makeQuestions(topicOrder, prompts),
  };
}

export const assessmentSections: Section[] = [
  buildSection(
    'professional-typical',
    'PT',
    'Professional Typical',
    'How you naturally behave in your work environment',
    'indigo',
    professionalTypicalPrompts
  ),
  buildSection(
    'professional-stressful',
    'PS',
    'Professional Stressful',
    'How your behavior shifts under workplace pressure',
    'rose',
    professionalStressfulPrompts
  ),
  buildSection(
    'personal-typical',
    'PeT',
    'Personal Typical',
    'How you naturally behave in your personal life',
    'emerald',
    personalTypicalPrompts
  ),
  buildSection(
    'personal-stressful',
    'PeS',
    'Personal Stressful',
    'How your behavior shifts under personal pressure',
    'amber',
    personalStressfulPrompts
  ),
];
