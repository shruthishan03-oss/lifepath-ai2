export const defaultProfile = {
  name: 'Avery Lee',
  grade: '11th Grade',
  gpa: '3.9',
  interests: ['AI', 'Design', 'Product Strategy'],
  skills: ['Visual Design', 'User Research', 'Python', 'Product Thinking'],
  extracurriculars: ['Robotics Club', 'Design Sprint', 'Volunteer Mentor'],
  budget: '$22,000',
  countries: ['United States', 'Canada'],
  careers: ['UX/UI Designer', 'Product Manager'],
};

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Profile', path: '/onboarding' },
  { label: 'AI Analysis', path: '/analysis' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Timeline', path: '/timeline' },
  { label: 'Insights', path: '/insights' },
  { label: 'Settings', path: '/settings' },
];

export const futurePaths = [
  {
    title: 'UX/UI Designer',
    salary: '$110k',
    matchScore: 86,
    roadmap: ['Design Bootcamp', 'Portfolio Projects', 'Product Studio'],
    skills: ['User Research', 'Figma', 'Interaction Design'],
    colleges: ['Parsons', 'RISD', 'Carnegie Mellon'],
    outlook: 'Strong',
    growth: 'High',
    chart: [
      { year: 2026, value: 58 },
      { year: 2027, value: 72 },
      { year: 2028, value: 88 },
      { year: 2029, value: 102 },
      { year: 2030, value: 110 },
    ],
    accent: 'from-indigo-500 to-purple-500',
    demand: [12, 18, 26, 34, 42],
    strengths: ['Visual Design', 'User Empathy', 'Prototyping'],
    weaknesses: ['Advanced Algorithms'],
    recommendedCerts: ['UX Design Fundamentals', 'Figma Professional'],
    pros: ['High salary potential', 'Strong design demand', 'Remote work flexibility'],
    cons: ['Competitive hiring market', 'Requires design proof-of-work', 'Needs user research depth'],
    fitReason: 'Your creativity and visual problem-solving skills indicate strong potential in user experience design.',
  },
  {
    title: 'Product Manager',
    salary: '$125k',
    matchScore: 79,
    roadmap: ['Business Minor', 'Startup Internship', 'Leadership Lab'],
    skills: ['Roadmapping', 'Stakeholder Strategy', 'Data Fluency'],
    colleges: ['UCLA', 'NYU Stern', 'University of Michigan'],
    outlook: 'Very Strong',
    growth: 'Very High',
    chart: [
      { year: 2026, value: 62 },
      { year: 2027, value: 78 },
      { year: 2028, value: 95 },
      { year: 2029, value: 114 },
      { year: 2030, value: 125 },
    ],
    accent: 'from-cyan-500 to-indigo-500',
    demand: [16, 22, 32, 44, 58],
    strengths: ['Product Thinking', 'Communication'],
    weaknesses: ['Advanced Coding'],
    recommendedCerts: ['Product Strategy Bootcamp', 'Data Analytics Bootcamp'],
    pros: ['Broad career flexibility', 'Strong leadership track', 'High strategic visibility'],
    cons: ['Requires stakeholder coordination', 'Rapidly changing market priorities', 'Needs data fluency'],
    fitReason: 'Leadership experience and communication strengths support product management responsibilities.',
  },
  {
    title: 'Software Engineer',
    salary: '$135k',
    matchScore: 92,
    roadmap: ['CS Degree', 'Open Source', 'Technical Internship'],
    skills: ['Algorithms', 'React', 'System Design'],
    colleges: ['MIT', 'Stanford', 'Georgia Tech'],
    outlook: 'Exceptional',
    growth: 'Explosive',
    chart: [
      { year: 2026, value: 68 },
      { year: 2027, value: 84 },
      { year: 2028, value: 103 },
      { year: 2029, value: 120 },
      { year: 2030, value: 135 },
    ],
    accent: 'from-purple-500 to-cyan-500',
    demand: [22, 34, 48, 66, 80],
    strengths: ['Coding Fundamentals', 'Problem Solving'],
    weaknesses: ['Public Speaking'],
    recommendedCerts: ['Data Structures & Algorithms', 'System Design Primer'],
    pros: ['Highest technical salary growth', 'Strong demand in AI and cloud', 'Clear technical career ladder'],
    cons: ['Competitive hiring market', 'Requires continuous technical study', 'Intense interview preparation'],
    fitReason: 'Your strong analytical skills, high STEM performance, and technical certifications align closely with software engineering success patterns.',
  },
];

export const statsCards = [
  { label: 'Simulation Scenarios', value: '9,800+' },
  { label: 'Student Journeys Modeled', value: '3.2M' },
  { label: 'Decision Confidence Lift', value: '78%' },
];

export const portfolioDocuments = [
  { id: 'transcript', type: 'High School Transcript', fileName: 'Transcript.pdf', uploaded: 'June 2026', status: 'Academic Record ✓', category: 'Transcript' },
  { id: 'sat', type: 'SAT / ACT Scores', fileName: 'SAT_Scores.pdf', uploaded: 'June 2026', status: 'Verified Scores ✓', category: 'Scores' },
  { id: 'ap', type: 'AP Exam Scores', fileName: 'AP_Exam_Report.pdf', uploaded: 'May 2026', status: 'Advanced Credit ✓', category: 'AP Scores' },
  { id: 'cert', type: 'Certifications', fileName: 'Certifications.pdf', uploaded: 'April 2026', status: 'Technical Initiative ✓', category: 'Certifications' },
  { id: 'resume', type: 'Resume', fileName: 'Resume.pdf', uploaded: 'March 2026', status: 'Profile Ready ✓', category: 'Resume' },
  { id: 'volunteer', type: 'Volunteer Hours Documentation', fileName: 'Volunteer_Hours.pdf', uploaded: 'February 2026', status: 'Community Impact ✓', category: 'Volunteer' },
  { id: 'awards', type: 'Awards & Achievements', fileName: 'Awards.pdf', uploaded: 'April 2026', status: 'Recognition Verified ✓', category: 'Awards' },
  { id: 'letters', type: 'Letters of Recommendation', fileName: 'Recommendations.pdf', uploaded: 'June 2026', status: 'Endorsed ✓', category: 'Letters' },
];

export const documentAnalysis = [
  {
    title: 'Transcript Analysis',
    insights: ['Strong STEM performance', 'High mathematics proficiency', 'Consistent academic improvement'],
  },
  {
    title: 'Certification Analysis',
    insights: ['Demonstrates technical initiative', 'Supports software engineering pathway', 'Reinforces product strategy readiness'],
  },
  {
    title: 'Extracurricular Analysis',
    insights: ['Strong leadership indicators', 'High collaboration potential', 'Community engagement adds credibility'],
  },
];

export const testimonials = [
  {
    name: 'Maya Patel',
    title: 'High School Innovator',
    quote: 'LifePath AI helped me lock in the right major before I applied to colleges. The pathways felt real and inspiring.',
  },
  {
    name: 'Jordan Kim',
    title: 'Future Product Leader',
    quote: 'The platform made every decision visual. I could compare jobs, salaries, and growth before choosing my direction.',
  },
];

export const timelineEvents = [
  { year: '2026', title: 'High School Graduation', description: 'Finish AP projects, choose a major focus, and align college applications.', achievement: 'AP Computer Science Passed' },
  { year: '2027', title: 'College Entry', description: 'Begin major classes, join research labs, and start mentorship circles.', achievement: 'Google UX Certificate Earned' },
  { year: '2029', title: 'Internship Season', description: 'Secure summer internship, build portfolio assets, and strengthen networks.', achievement: 'Summer Internship Completed' },
  { year: '2031', title: 'First Job', description: 'Launch your career in design, product, or engineering with real-world impact.', achievement: 'Bachelor\'s Degree Completed' },
  { year: '2035', title: 'Senior Position', description: 'Move into leadership with a clear roadmap and measurable growth results.', achievement: 'Leadership Role Secured' },
];

export const skillGapData = [
  { skill: 'Design Systems', gap: 18 },
  { skill: 'Product Strategy', gap: 12 },
  { skill: 'Machine Learning', gap: 24 },
  { skill: 'Public Speaking', gap: 15 },
  { skill: 'Coding Fundamentals', gap: 10 },
];

export const insightsSummary = {
  readiness: 84,
  certifications: ['UX Design Fundamentals', 'Data Analytics Bootcamp', 'AI Ethics Microcredential'],
  scholarships: ['Future Leaders Grant', 'Women in Tech Award', 'Creative Scholars Program'],
  internships: ['Design Studio Internship', 'Startup PM Fellowship', 'AI Research Assistant'],
  suggestions: ['Build a portfolio project for product discovery', 'Join a student accelerator program', 'Run three customer interviews before summer'],
  credentialImpact: [
    { label: 'Transcript', value: 18 },
    { label: 'AP Scores', value: 12 },
    { label: 'Certifications', value: 15 },
    { label: 'Leadership Activities', value: 10 },
  ],
  readinessFactors: [
    { label: 'Academic Strength', current: 84, target: 92 },
    { label: 'Technical Skills', current: 78, target: 92 },
    { label: 'Leadership', current: 72, target: 88 },
    { label: 'Experience', current: 66, target: 82 },
    { label: 'Certifications', current: 70, target: 86 },
  ],
};
