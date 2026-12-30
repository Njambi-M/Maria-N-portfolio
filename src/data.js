// All the portfolio's content lives here, so updating it never means touching layout code.
import blood_aid from './assets/blood_aid.png';
import chatbot from './assets/chatbot.png';
import contxt from './assets/Context diagram.png';
import easy_leave from './assets/easy_leave.jpeg';
import marz_place from "./assets/Marz'_Place.png";
import nlp from './assets/nlp.png';
import nextlocationfinder from './assets/nextlocationfinder.jpg';
import philanthrolink from './assets/philanthrolink.jpg';

export const profile = {
  name: 'Maria Njambi Muthiore',
  shortName: 'Maria Muthiore',
  role: 'Technology & Innovation Consultant · Software Developer',
  location: 'Nairobi, Kenya',
  tagline:
    'I build AI-powered and full-stack products, and help organisations adopt AI responsibly.',
  email: 'mmuthiore@gmail.com',
  phone: '+254115226052',
  linkedin: 'https://www.linkedin.com/in/maria-muthiore',
  github: 'https://github.com/Njambi-M',
};

export const about = [
  'I am a curious, hands-on technologist with a strong foundation in AI, software development and digital solutions. I currently work as a Technology and Innovation Consultant at KPMG Advisory Services in Nairobi, where I design and deliver practical AI training, build internal AI tools, and support large digital transformation programmes.',
  'Before that I built NLP pipelines for text categorisation, a mental health chatbot for mobile well-being support, facial recognition models for road safety, and AI tooling that helps teachers generate curriculum-aligned content. I enjoy working where AI, technology and the human experience meet, and I thrive in collaborative teams.',
];

export const highlights = [
  { value: 'First Class', label: 'Honours, BSc Informatics & Computer Science' },
  { value: '3×', label: "Dean's List, Strathmore University" },
  { value: '4', label: 'Roles across AI, software & consulting' },
];

export const experience = [
  {
    period: 'Oct 2024 – Present',
    role: 'Technology and Innovation Consultant',
    company: 'KPMG Advisory Services Limited',
    place: 'Nairobi, Kenya',
    points: [
      'Designed and delivered multi-day, hands-on AI training covering AI fundamentals, responsible AI, prompt engineering, output validation and Microsoft 365 Copilot across core workflows.',
      'Contributed to building and rolling out internal AI-driven tools, including a Microsoft 365 Copilot agent for contract review, policy compliance checks and risk assessment.',
      'Led stakeholder engagement and data profiling, and iteratively built interactive dashboards that drive strategic decisions.',
      'Provided end-to-end QA on core system selection and implementation engagements, and managed incident, bug and change tracking in Jira and Remedy for public sector and enterprise projects.',
    ],
  },
  {
    period: 'Aug 2024 – Sep 2024',
    role: 'Software Developer',
    company: 'Risk Africa Innovatis LTD',
    place: 'Nairobi, Kenya',
    points: ["Unit tested backend processes across the company's ongoing projects."],
  },
  {
    period: 'Mar 2024 – Jul 2024',
    role: 'Software Developer Intern',
    company: 'Tallinn University, School of Educational Sciences',
    place: 'Tallinn, Estonia',
    points: [
      'Led user research for an AI tool that helps teachers generate educational content, such as quizzes, aligned with the Estonian curriculum.',
      "Interviewed teachers across grades, turned the findings into product requirements, and helped build the tool's AI integration.",
    ],
  },
  {
    period: 'Mar 2024 – Jul 2024',
    role: 'AI Intern',
    company: 'AMT Technologies LTD',
    place: 'Nairobi, Kenya',
    points: [
      'Worked on AI models for road safety in Kenya that were deployed in fleet vehicles.',
      'Labelled training data, trained and deployed a facial recognition system, and contributed to a road mapping project.',
    ],
  },
];

export const education = {
  period: 'Sep 2020 – Jun 2024',
  degree: 'BSc Informatics and Computer Science',
  school: 'Strathmore University, Nairobi',
  notes: "First Class Honours · Dean's List 2020–21, 2021–22, 2022–23",
};

export const skills = [
  {
    group: 'AI & Data',
    items: ['AI model training', 'NLP', 'Prompt engineering', 'Microsoft 365 Copilot', 'Responsible AI', 'Data analysis', 'Dashboards'],
  },
  {
    group: 'Front-end',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS'],
  },
  {
    group: 'Back-end & Cloud',
    items: ['Python', 'PHP', 'Java', 'C#', 'SQL', 'Supabase', 'Azure Fundamentals'],
  },
  {
    group: 'Mobile',
    items: ['Flutter', 'Kotlin', 'Android Studio'],
  },
  {
    group: 'Delivery & Tools',
    items: ['Project management', 'Quality assurance', 'Jira', 'Remedy', 'Git & GitHub', 'Figma'],
  },
  {
    group: 'Other',
    items: ['Networking & cybersecurity (CCNA)', 'User research', 'Leadership'],
  },
];

// A project with `website` links to the live site (button text: `label`, default "View website"); otherwise to `repo`.
// `fit: 'contain'` shows the whole image (for logos and diagrams) instead of cropping it.
export const projects = [
  {
    title: 'NextLocationFinder',
    image: nextlocationfinder,
    text: 'Find restaurants, cafés, parks and more near any spot in Nairobi, with filters, a synced map view and saved favourites.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Google Maps API'],
    website: 'https://next-location-finder.vercel.app/',
    repo: 'https://github.com/Njambi-M/NextLocationFinder',
  },
  {
    title: 'PhilanthroLink',
    image: philanthrolink,
    text: 'Team project: a crowdfunding platform that connects donors with verified charitable causes they care about.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    repo: 'https://github.com/Njambi-M/philanthro-link',
  },
  {
    title: 'Mental Health Chatbot',
    image: chatbot,
    text: 'A mobile chatbot that supports the mental well-being of its users.',
    tags: ['Flutter', 'AI', 'Mobile'],
    repo: 'https://github.com/Njambi-M/Mental-health-chatbot',
  },
  {
    title: 'NLP Classification Pipeline',
    image: nlp,
    text: 'NLP pipelines that categorise text by topic.',
    tags: ['Python', 'NLP', 'Jupyter'],
    website: 'https://nbviewer.org/github/Njambi-M/NLP-model/blob/main/NLP.ipynb',
    label: 'View notebook',
    repo: 'https://github.com/Njambi-M/NLP-model',
  },
  {
    title: 'Restaurant Website',
    image: marz_place,
    fit: 'contain',
    text: 'An online restaurant where customers order food and staff accept and dispatch the orders.',
    tags: ['PHP', 'Web'],
    repo: 'https://github.com/Njambi-M/online-resturant',
  },
  {
    title: 'Blood Donation Website',
    image: blood_aid,
    fit: 'contain',
    text: 'A website that automates the blood donation process.',
    tags: ['PHP', 'Web'],
    repo: 'https://github.com/Njambi-M/Blood-Donation-System',
  },
  {
    title: 'System Analysis Project',
    image: contxt,
    fit: 'contain',
    text: 'Systems analysis and design for an online thrift store.',
    tags: ['Systems analysis'],
  },
  {
    title: 'Leave Request Website',
    image: easy_leave,
    text: 'A website that automates the leave request process.',
    tags: ['Web'],
  },
];
