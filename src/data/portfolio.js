// Apni portfolio details isi file mein edit karo. Content resume se liya gaya hai.
export const portfolio = {
  name: 'Abhishek Kumar',
  role: 'Software Development Engineer Intern candidate',
  roles: ['Python developer', 'AI application developer', 'Software developer'],
  headline: 'Building AI-powered applications and reliable software.',
  headlineAccent: 'AI-powered applications',
  introduction:
    'I’m Abhishek Kumar, a Computer Science Engineering (AIML) student seeking a Software Development Engineer internship. I build AI-powered applications, integrate APIs, and enjoy solving practical problems.',
  availability: 'Open to SDE and AI/ML internships',
  profilePhoto: '/images/profile.jpg',

  about: [
    'I’m pursuing a B.Tech in Computer Science Engineering (AIML) at IES College of Technology, Bhopal. I enjoy building practical software and AI-powered applications, and I’m looking for an SDE and AI/ML internship where I can contribute my skills and keep learning.',
  ],

  socials: [
    {
      label: 'LinkedIn',
      short: 'in',
      url: 'https://www.linkedin.com/in/abhishek-kumar-513213316?',
    },
    {
      label: 'GitHub',
      short: 'GH',
      url: 'https://github.com/theabhishek11',
    },
    {
      label: 'LeetCode',
      short: 'LC',
      url: 'https://leetcode.com/u/Abhishekkck11/',
    },
  ],

  email: 'kumarabhishekkck11@gmail.com',
  location: 'Bhopal, India',
  resumeUrl: '',

  // Skills listed in the résumé.
  skills: [
    {
      category: 'Programming languages',
      description: 'Languages used for software development and problem solving.',
      items: [
        { title: 'Core languages', technologies: ['C', 'Python', 'Java', 'JavaScript'] },
      ],
    },
    {
      category: 'Web development',
      description: 'Frontend, backend, and API integration technologies.',
      items: [
        { title: 'Frameworks and APIs', technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'React', 'Next.js', 'FastAPI', 'Streamlit', 'REST APIs'] },
      ],
    },
    {
      category: 'Machine learning',
      description: 'Model development and evaluation topics from the résumé.',
      items: [
        { title: 'ML workflow', technologies: ['Supervised learning', 'Unsupervised learning', 'Data preprocessing', 'Feature engineering', 'Model training', 'Evaluation'] },
      ],
    },
    {
      category: 'Data and analytics',
      description: 'Libraries and tools for working with data and reports.',
      items: [
        { title: 'Data tools', technologies: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Power BI'] },
      ],
    },
    {
      category: 'Tools, databases and APIs',
      description: 'Development tools, data stores, and APIs listed in the résumé.',
      items: [
        { title: 'Developer tools', technologies: ['GitHub', 'VS Code', 'Anaconda'] },
        { title: 'Databases and APIs', technologies: ['MySQL', 'Supabase', 'Google Gemini API', 'Groq API', 'Supadata API'] },
      ],
    },
  ],

  // Project details are summarized from the résumé. Add repo or demo URLs when available.
  projects: [
    {
      title: 'YouTube Summarizer AI',
      category: 'AI application',
      period: 'Oct 2026 – Nov 2026',
      description: 'A Streamlit app that extracts YouTube video transcripts through the Supadata API and creates clear summaries, notes, and key takeaways with Google Gemini.',
      role: 'Built the transcript-to-summary workflow and presented the generated notes in a user-friendly interface.',
      technologies: ['Python', 'Streamlit', 'Google Gemini API', 'Supadata API'],
      image: '',
      githubUrl: 'https://github.com/theabhishek11/YT_Summarizer',
      liveDemoUrl: '',
    },
    {
      title: 'Jarvis AI Assistant',
      category: 'AI application',
      period: 'Jun 2026 – Aug 2026',
      description: 'A locally hosted AI assistant with a web interface for conversational queries, voice interaction, and task support.',
      role: 'Integrated AI chat, real-time web search, image generation and analysis, text-to-speech, and persistent personal memory.',
      technologies: ['Python', 'FastAPI', 'JavaScript', 'Groq API'],
      image: '',
      githubUrl: 'https://github.com/theabhishek11/jarvis-ai-assistant',
      liveDemoUrl: '',
    },
    {
      title: 'Demo Portfolio',
      category: 'Personal website',
      period: '',
      description: 'A personal portfolio showcasing my frontend and AI/ML interests, education, skills, and projects. The repository describes a responsive design with simple navigation between sections.',
      role: 'Created the portfolio website and organized its content into About, Skills, Education, and Projects sections.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript'],
      image: '',
      githubUrl: 'https://github.com/theabhishek11/My-Portfolio',
      liveDemoUrl: 'https://port-folio-8c92a2.tiiny.site',
    },
  ],

  // Work experience is not listed in the résumé, so keep this empty.
  experience: [],
  education: [
    {
      featured: true,
      period: '2024 – 2028',
      level: "Bachelor's degree",
      title: 'B.Tech in Computer Science Engineering (AIML)',
      institution: 'IES College of Technology, Bhopal',
      metricLabel: 'Current CGPA',
      metric: '7.91',
    },
    {
      level: 'Senior secondary',
      title: 'Class 12',
      metricLabel: 'Percentage',
      metric: '76.2%',
    },
    {
      level: 'Secondary',
      title: 'Class 10',
      metricLabel: 'Percentage',
      metric: '86.2%',
    },
  ],
  certifications: [
    { title: 'Fundamentals of Artificial Intelligence', institution: 'NPTEL (IIT)' },
    { title: 'Soft Skills Development', institution: 'NPTEL (IIT)' },
    { title: 'Fundamentals of Object-Oriented Programming', institution: 'NPTEL (IIT)' },
    { title: 'Data Structures & Algorithms', institution: 'GeeksforGeeks' },
    { title: 'Generative AI for All', institution: 'Physics Wallah (PW)' },
    { title: 'Fundamentals of Business Intelligence & Analytics', institution: 'Lumenore' },
  ],
  achievements: [],
  // LeetCode stats supplied by Abhishek; update these whenever your profile changes.
  codingPractice: {
    platform: 'LeetCode',
    url: 'https://leetcode.com/u/Abhishekkck11/',
    difficulty: [
      { label: 'Easy', solved: 28, total: 980, color: '#34d399' },
      { label: 'Medium', solved: 11, total: 2162, color: '#fbbf24' },
      { label: 'Hard', solved: 2, total: 1000, color: '#fb7185' },
    ],
  },
};
