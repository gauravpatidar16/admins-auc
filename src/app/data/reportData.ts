export const reportData = {
  user: {
    name: 'John Doe',
    email: 'john.doe@example.com',
    completedAt: 'April 6, 2026',
  },
  overallType: 'HUMANITARIAN',
  overallDescription:
    'You are a Humanitarian — someone who leads with heart, builds bridges between people, and creates environments where everyone feels valued. You are deeply empathetic, relationship-oriented, and motivated by harmony and genuine human connection. You excel at bringing people together and making them feel understood.',

  quadrants: [
    {
      id: 'professional-typical',
      title: 'Professional Typical',
      type: 'Affiliate',
      shortCode: 'PT',
      scores: { control: 42, affiliate: 78, retreat: 55, awareness: 61 },
      color: '#6366f1',
    },
    {
      id: 'professional-stressful',
      title: 'Professional Stressful',
      type: 'Retreat',
      shortCode: 'PS',
      scores: { control: 35, affiliate: 60, retreat: 72, awareness: 58 },
      color: '#f43f5e',
    },
    {
      id: 'personal-typical',
      title: 'Personal Typical',
      type: 'Affiliate',
      shortCode: 'PeT',
      scores: { control: 38, affiliate: 82, retreat: 48, awareness: 55 },
      color: '#10b981',
    },
    {
      id: 'personal-stressful',
      title: 'Personal Stressful',
      type: 'Retreat',
      shortCode: 'PeS',
      scores: { control: 30, affiliate: 65, retreat: 75, awareness: 50 },
      color: '#f59e0b',
    },
  ],

  deepDive: {
    'professional-typical': {
      description:
        'In your typical professional environment, you operate as a natural connector. You thrive in collaborative settings and are most energized when working alongside others toward a shared vision. You lead through inspiration and genuine care.',
      strengths: [
        'Outstanding interpersonal and relational skills',
        'Exceptional ability to build trust and psychological safety',
        'Strong collaborative and consensus-building abilities',
        'Natural empathy that drives team cohesion',
        'Effective communicator who adapts to different audiences',
      ],
      needs: [
        'Harmony and positive team relationships',
        'Recognition of your contributions to team culture',
        'Time to build relationships before diving into tasks',
        'Collaborative decision-making processes',
        'A supportive manager who values people-first leadership',
      ],
      likes: [
        'Brainstorming sessions and collaborative workshops',
        'Mentoring and developing others',
        'Social recognition and shared celebrations',
        'Creative and people-centered projects',
      ],
      dislikes: [
        'Conflict and interpersonal tension',
        'Being micromanaged or working in isolation',
        'Highly competitive or cut-throat environments',
        'Rapid change without adequate team consultation',
      ],
      workPreferences: [
        'Team-oriented and collaborative work cultures',
        'Open, transparent communication from leadership',
        'Flexible roles that involve both people and task work',
        'Environments with a strong sense of purpose and mission',
      ],
      warningSignals: [
        'Avoiding necessary difficult conversations',
        'Over-accommodating at the expense of personal boundaries',
        'Seeking excessive approval before acting independently',
        'Becoming emotionally overwhelmed by team conflict',
      ],
    },
    'professional-stressful': {
      description:
        'Under workplace stress, your natural relational warmth tends to contract inward. You may become quieter, more withdrawn, and prone to internalizing issues rather than raising them. You can struggle with setting boundaries when pressured.',
      strengths: [
        'Remain calm and non-reactive even under pressure',
        'Able to absorb team tension without escalating conflicts',
        'Maintain loyalty and commitment during difficult periods',
        'Effective at de-escalating tense interpersonal situations',
      ],
      needs: [
        'Emotional support from trusted colleagues or manager',
        'Time and space to process before responding',
        'Clarity and reassurance during uncertain periods',
        'A safe outlet to express concerns without judgment',
      ],
      likes: [
        'One-on-one check-ins during high-pressure periods',
        'Being given latitude to work at a considered pace',
        'Predictability and structured expectations when stressed',
      ],
      dislikes: [
        'Being publicly criticized or singled out under pressure',
        'Sudden, unexplained changes during already stressful times',
        'Being pushed to make rapid decisions without reflection',
      ],
      workPreferences: [
        'Clear expectations during high-pressure projects',
        'A manager who checks in and genuinely listens',
        'Team cultures where stress is shared, not siloed',
      ],
      warningSignals: [
        'Shutting down emotionally without communicating needs',
        'Becoming passive-aggressive or emotionally distant',
        'Holding onto resentment rather than addressing issues',
        'People-pleasing to avoid conflict at the cost of wellbeing',
      ],
    },
    'personal-typical': {
      description:
        'In your personal life, you are the heart of your social circle. You invest deeply in relationships, remember what matters to others, and show up with warmth and generosity. Your home and friendships are your sanctuary.',
      strengths: [
        'Deep, meaningful long-term relationships',
        'Highly empathetic and emotionally attuned to loved ones',
        'Natural nurturer who brings joy and warmth to relationships',
        'Strong sense of community and belonging',
        'Excellent listener who makes others feel truly heard',
      ],
      needs: [
        'Mutual emotional investment in relationships',
        'Feeling appreciated and valued by loved ones',
        'Environments of warmth, laughter, and connection',
        'Time together rather than parallel or isolated activities',
      ],
      likes: [
        'Hosting gatherings and creating memorable experiences',
        'Deep, heartfelt conversations',
        'Acts of kindness and thoughtful gestures',
        'Shared experiences over individual achievements',
      ],
      dislikes: [
        'Feeling taken for granted or overlooked',
        'Coldness, emotional unavailability, or indifference',
        'Relationships that feel transactional or one-sided',
        'Social situations dominated by competition or conflict',
      ],
      workPreferences: [],
      warningSignals: [
        'Neglecting your own needs to keep everyone else happy',
        'Difficulty saying no, even when overwhelmed',
        'Over-identifying with others\' emotional states',
        'Allowing others to define your self-worth',
      ],
    },
    'personal-stressful': {
      description:
        'Under personal stress, you may retreat into yourself, withdrawing from the very relationships that sustain you. You may struggle to ask for help and instead internalize pain, becoming emotionally depleted before seeking support.',
      strengths: [
        'Resilient and able to endure significant personal hardship',
        'Protective of loved ones even when personally struggling',
        'Avoids burdening others with your personal difficulties',
      ],
      needs: [
        'Permission to acknowledge and express your own pain',
        'A trusted person to confide in without judgment',
        'Time alone to process and reset emotionally',
        'Practical and emotional reassurance from loved ones',
      ],
      likes: [
        'Quiet time in nature or comforting familiar environments',
        'Simple, predictable routines that provide stability',
        'Gestures of love and check-ins from trusted people',
      ],
      dislikes: [
        'Feeling like a burden to others when struggling',
        'Emotionally charged or chaotic home environments',
        'Being pushed to "just get over it" or "toughen up"',
      ],
      workPreferences: [],
      warningSignals: [
        'Complete emotional withdrawal and isolation',
        'Suppressing needs until reaching a breaking point',
        'Difficulty accepting help even when it is offered',
        'Loss of self in relationships during times of stress',
      ],
    },
  },

  communicationInsights: [
    {
      type: 'Control (Red)',
      icon: '🔴',
      howToInteract: [
        'Be direct and get to the point quickly',
        'Focus on results and outcomes, not process',
        'Give them autonomy and decision-making authority',
        'Avoid over-explaining or emotional appeals',
      ],
    },
    {
      type: 'Affiliate (Green)',
      icon: '🟢',
      howToInteract: [
        'Build rapport and personal connection first',
        'Show genuine interest in them as a person',
        'Use collaborative language — "we" not "you"',
        'Acknowledge feelings before jumping to solutions',
      ],
    },
    {
      type: 'Retreat (Gray)',
      icon: '⚫',
      howToInteract: [
        'Give them time and space before expecting a response',
        'Be patient and avoid rushing their decision-making',
        'Provide stability and consistent expectations',
        'Avoid public confrontation or singling them out',
      ],
    },
    {
      type: 'Awareness (Blue)',
      icon: '🔵',
      howToInteract: [
        'Back up your points with data and logical reasoning',
        'Give them time to analyze before asking for decisions',
        'Be precise and specific — avoid vague generalities',
        'Respect their need for accuracy and high standards',
      ],
    },
  ],

  stressManagement: [
    {
      title: 'Recognize Your Withdrawal Triggers',
      description:
        'Notice when you begin to pull back socially or emotionally. Identify the specific situations or people that cause you to retreat, and build early-warning awareness.',
      steps: ['Journal about stress triggers weekly', 'Share your triggers with one trusted person', 'Create a personal "stress signal" checklist'],
    },
    {
      title: 'Develop Assertive Communication',
      description:
        'Practice expressing your needs clearly and confidently without guilt. Assertiveness is not aggression — it is healthy, necessary self-advocacy.',
      steps: ['Practice "I feel / I need" statements daily', 'Role-play difficult conversations with a coach', 'Learn to say no without over-explaining'],
    },
    {
      title: 'Build Emotional Boundaries',
      description:
        'Your empathy is a superpower, but absorbing everyone else\'s emotions without boundary will deplete you. Boundaries protect your energy and strengthen your relationships.',
      steps: ['Identify where your boundaries are currently weak', 'Communicate one boundary this week to a loved one', 'Seek professional coaching support if needed'],
    },
  ],

  colorModel: [
    { color: 'Red', label: 'Control', traits: ['Decisive', 'Bold', 'Results-driven', 'Direct'], hex: '#ef4444' },
    { color: 'Green', label: 'Affiliate', traits: ['Warm', 'Collaborative', 'Empathetic', 'Social'], hex: '#10b981' },
    { color: 'Gray', label: 'Retreat', traits: ['Steady', 'Patient', 'Loyal', 'Reserved'], hex: '#6b7280' },
    { color: 'Blue', label: 'Awareness', traits: ['Analytical', 'Precise', 'Logical', 'Thorough'], hex: '#3b82f6' },
  ],

  nextSteps: [
    { title: 'Book a Coaching Session', description: 'Work 1:1 with Dr. John Mlinarcik to deepen your self-awareness and create a personalized growth plan.', cta: 'Schedule Now' },
    { title: 'Join a BSP Workshop', description: 'Learn to apply BSP insights in team dynamics, communication, and leadership through our live workshops.', cta: 'Explore Workshops' },
    { title: 'Share Your Report', description: 'Share your behavioral profile with your manager, coach, or team to improve collective understanding.', cta: 'Share Report' },
  ],
};
