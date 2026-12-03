// All site text lives here. Edit wording in this file; the components only handle layout.
// Text wrapped in [[double brackets]] is shown highlighted.
import {
  Bot,
  BrainCircuit,
  Code,
  Database,
  FlaskConical,
  Gamepad2,
  Globe,
  GraduationCap,
  HardHat,
  Smartphone,
  Users,
  Wrench,
} from 'lucide-react'

export const profile = {
  name: 'Min Khant Zaw',
  cvTitle: 'Full-Stack Developer | React, Node.js, QA',
  email: 'khantzawkz23@gmail.com',
  phone: '+358 415 783 825',
  location: 'Tampere, Finland',
  linkedin: 'https://www.linkedin.com/in/minzaw',
  linkedinLabel: 'linkedin.com/in/minzaw',
  github: 'https://www.github.com/mkzaw25101999',
  githubLabel: 'github.com/mkzaw25101999',
  status: 'Open to software developer & full-stack roles',
  roles: ['Full-Stack Developer', 'React & Node.js Engineer', 'QA Tester', 'AI Integration Builder'],
  intro:
    "Software Engineering student at [[Tampere University of Applied Sciences]]. I build [[full-stack web apps with AI integration]] and test them properly before they reach users. I've shipped production software for clients in Greece and Finland.",
}

// PDFs in public/resume/. `saveAs` is the file name visitors get when downloading.
export const documents = [
  { label: 'Résumé', file: 'resume/MinZaw_Resume_Form.pdf', saveAs: 'Min_Khant_Zaw_Resume.pdf' },
  { label: 'CV', file: 'resume/MinZaw_CV_Form.pdf', saveAs: 'Min_Khant_Zaw_CV.pdf' },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  title: 'About me',
  // Each string is one paragraph
  text: [
    "I'm a full-stack developer and QA tester from Myanmar, now based in Finland. I first studied civil engineering in Yangon, and I'm finishing my Bachelor of Software Engineering at TAMK in December 2026.",
    "Over three internships I've built an AI-powered platform with React, Node.js and MongoDB that publishes articles to 10+ client WordPress sites, run 30+ test cases on iOS and Android releases at Superhood Oy, and built a Unity mini-game for an EdTech platform at Outloud Oy. I like working directly with clients and taking a project from first idea to delivery. Right now I'm building my skills in AI engineering.",
  ],
  stats: [
    { value: 10, suffix: '+', label: 'WordPress sites published to from one AI platform' },
    { value: 30, suffix: '+', label: 'test cases run per mobile release' },
    { value: 15, suffix: '+', label: 'user stories delivered in Scrum sprints' },
    { value: 3, suffix: '', label: 'languages spoken: Burmese, English, Finnish' },
  ],
}

export const experience = {
  title: 'Work experience',
  sub: 'Internships in full-stack development, QA and game development.',
  jobs: [
    {
      role: 'Full-Stack Developer',
      company: 'The Factory Music Group',
      when: 'Feb 2026 – Present',
      where: 'Athens, Greece (Remote) · Internship',
      current: true,
      bullets: [
        'Built an AI publishing platform that posts articles to [[10+ client WordPress sites]] at once',
        'Owned the full stack: React, Node.js, Express, MongoDB, REST APIs',
        'Integrated an AI model ([[DeepSeek]]) with custom writing prompts for each site',
        'Secured the app with [[AES-256 encryption]], route authentication and role-based access',
        'Built an image processing pipeline (Sharp) for automatic thumbnails and watermarks',
        'Added responsive design and SEO metadata to every published article',
        'Fixed production issues across client sites and handled deployment on Hostinger',
        'Worked directly with the client from requirements to deployment',
      ],
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'DeepSeek', 'Sharp', 'Hostinger'],
    },
    {
      role: 'QA Tester (Mobile & Web)',
      company: 'Superhood Oy',
      when: 'Jul 2026 – Oct 2026',
      where: 'Finland (Remote) · Internship',
      bullets: [
        'Ran [[30+ test cases]] on iOS and Android builds before each production release',
        'Signed off the referral system for production: [[all 9/9 test cases passed]]',
        'Tested an AI feature across [[21 cases and 5 languages]], including offline and edge cases',
        'Found and re-tested critical bugs on web and mobile, working directly with developers',
        'Measured page load and API performance with Chrome DevTools',
        'Wrote structured bug reports (steps, expected vs. actual) for every build',
      ],
      tags: ['iOS', 'Android', 'TestFlight', 'Regression testing', 'Chrome DevTools'],
    },
    {
      role: 'Game Developer Intern',
      company: 'OutLoud Oy',
      when: 'May 2025',
      where: 'Tampere, Finland · Summer internship',
      bullets: [
        'Shipped a [[Unity mini-game]] for the Wanderwild platform in an Agile/Scrum team',
        'Delivered [[15+ user stories]] within sprint deadlines',
        'Took part in daily stand-ups, code reviews and sprint retrospectives',
      ],
      tags: ['Unity', 'Agile/Scrum', 'Code review'],
    },
  ],
}

export const projects = {
  title: 'Featured work',
  sub: 'Highlights from my work experience.',
  items: [
    {
      icon: Bot,
      featured: true,
      kicker: 'Full-stack · AI',
      title: 'AI Multi-Site Publishing Platform',
      text: 'A React + Node.js platform that writes articles with DeepSeek, using a separate prompt for each site, and publishes them to 10+ WordPress sites at once. Includes AES-256 encryption, role-based access, SEO metadata and automatic image thumbnails and watermarks.',
      tags: ['React', 'Express', 'MongoDB', 'LLM APIs', 'Sharp'],
    },
    {
      icon: Smartphone,
      kicker: 'QA · Mobile',
      title: 'Release Testing for a Mobile App',
      text: 'Planned and ran test passes on iOS and Android before each production release, signed off a referral system (9/9 passing), and checked an AI feature in 5 languages, including offline cases.',
      tags: ['Test design', 'TestFlight', 'Bug reporting'],
    },
    {
      icon: Gamepad2,
      kicker: 'Game dev',
      title: 'Wanderwild Mini-Game',
      text: 'A Unity mini-game shipped on the Wanderwild platform, built in an Agile/Scrum team with sprints, stand-ups and code reviews.',
      tags: ['Unity', 'Scrum'],
    },
  ],
}

export const skills = {
  title: 'Skills',
  sub: 'What I use day to day.',
  groups: [
    { icon: Code, name: 'Languages', items: ['JavaScript', 'Python', 'Java', 'SQL'] },
    { icon: Globe, name: 'Web Development', items: ['React', 'Node.js', 'Express', 'REST APIs', 'HTML', 'CSS'] },
    { icon: Database, name: 'Databases', items: ['MongoDB', 'PostgreSQL'] },
    { icon: BrainCircuit, name: 'AI Integration', items: ['LLM APIs (DeepSeek)', 'Prompt design'] },
    {
      icon: FlaskConical,
      name: 'Testing & QA',
      items: ['Manual testing', 'Regression testing', 'Test case design', 'Bug reporting', 'TestFlight', 'Chrome DevTools', 'pytest'],
    },
    { icon: Wrench, name: 'Tools & Ways of Working', items: ['Git/GitHub', 'Linux', 'Unity', 'Hostinger', 'Agile/Scrum'] },
    { icon: Users, name: 'Soft Skills', items: ['Problem solving', 'Teamwork', 'Client communication'] },
  ],
}

export const education = {
  title: 'Education & languages',
  sub: 'From civil engineering to software engineering.',
  schools: [
    {
      icon: GraduationCap,
      when: '2023 – Dec 2026 (Expected)',
      degree: 'Bachelor of Software Engineering',
      school: 'Tampere University of Applied Sciences (TAMK)',
    },
    {
      icon: HardHat,
      when: '2018 – 2022',
      degree: 'Higher National Diploma in Civil Engineering',
      school: 'City University Yangon',
    },
  ],
  languages: [
    { name: 'Burmese', level: 'Native', percent: 100 },
    { name: 'English', level: 'Excellent', percent: 90 },
    { name: 'Finnish', level: 'Advanced beginner', percent: 35 },
  ],
}

// Content of the CV (MinZaw_CV_Form.pdf), shown in the popup's "CV" tab
export const cv = {
  title: 'Software Developer | Full-Stack, AI Integration & EdTech',
  summary:
    "Software developer from Myanmar, based in Finland and fluent in Burmese and English. Focused on EdTech and AI-powered tools, with hands-on experience in full-stack development and QA. Developed an educational Unity game for Outloud Oy, a learning and rehabilitation app company, and managed the company's WordPress website. Led a React and Node.js platform that auto-publishes LLM-generated content to 14 WordPress sites. Experienced in testing AI features across languages and working in Agile teams from requirements to deployment.",
  education: [
    {
      school: 'Tampere University of Applied Sciences (TAMK)',
      when: '2023 – 2026',
      degree: 'Bachelor of Software Engineering',
      notes: ['Thesis: AI-assisted multi-site publishing platform', 'Relevant courses: Modern AI Systems, Mobile Application Development'],
    },
    { school: 'City University Yangon', when: '2018 – 2022', degree: 'Higher National Diploma in Civil Engineering', notes: [] },
  ],
  jobs: [
    {
      role: 'Full-Stack Developer',
      company: 'The Factory Music Group',
      where: 'Greece (Remote)',
      when: 'Feb 2026 – Present',
      bullets: [
        'Led a React and Node.js app that auto-publishes AI-generated articles to 14 client WordPress sites',
        'Integrated the DeepSeek LLM API with 6 writing styles and multiple article types per site',
        'Secured the app with AES-256-GCM encryption, JWT authentication and role-based access',
        'Deployed on Hostinger Cloud and worked directly with the client from requirements to launch',
      ],
    },
    {
      role: 'QA Tester (Mobile & Web)',
      company: 'Superhood Oy',
      where: 'Finland (Remote)',
      when: 'Jul 2026 – Oct 2026',
      bullets: [
        'Ran 30+ test cases on iOS and Android builds before each production release',
        'Tested an AI feature across 21 cases and 5 languages, including offline and edge cases',
        'Approved the referral system for production launch with all 9/9 test cases passing',
        'Reported critical bugs with structured reports and re-tested fixes before release',
      ],
    },
    {
      role: 'Game Developer Intern',
      company: 'Outloud Oy',
      where: 'Tampere (EdTech)',
      when: 'May 2025 · University Internship',
      bullets: [
        'Built an educational Unity mini-game for Wanderwild, supporting learners with speech, language and learning needs',
        "Managed and updated the company's bilingual WordPress website (outloud.fi)",
        'Delivered 15+ user stories on time in an Agile/Scrum team',
      ],
    },
  ],
  skills: [
    'JavaScript, Python, Java',
    'React, Node.js, Express, TypeScript',
    'REST APIs, HTML, CSS',
    'Flutter, Unity',
    'MongoDB, PostgreSQL',
    'WordPress (REST API)',
    'Hostinger, Linux, Git',
    'Agile/Scrum',
    'LLM APIs (DeepSeek)',
    'Prompt Engineering',
    'Test Case Design, QA',
    'TestFlight, pytest',
  ],
}

export const contact = {
  title: "Let's work together",
  text: "I'm looking for software developer and full-stack roles in Finland or remote. If you're hiring or have a project in mind, send me a message.",
}
