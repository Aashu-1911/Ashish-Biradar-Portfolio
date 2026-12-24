// Edit the public profile and project details here.
export const profile = {
  name: 'Ashish Biradar',
  email: 'ashishbiradar.1911@gmail.com',
  github: 'https://github.com/Aashu-1911',
  linkedin: 'https://www.linkedin.com/in/ashish-biradar-8390b6354/',
  resume:
    'https://drive.google.com/file/d/19Tx1oT6NZQ5pdHrbWpSDLFfFR7jhH3p7/view?usp=sharing',
  availability: 'Open to work',
  portrait: './images/ashish.webp',
}

export const experience = {
  company: 'Street Up',
  role: 'Full Stack Developer Intern',
  dates: 'Sep 2026 – Present',
  location: 'Pune, India · Hybrid',
  certificate:
    'https://drive.google.com/file/d/1FgNLR3FDtXrXg1OPeyhuxx5WL6-lwVNA/view?usp=sharing',
  items: [
    {
      title: 'Divine Aura',
      description:
        'Built the storefront and admin dashboard. Deployed on a Linux VPS.',
      image: './images/divine-aura.webp',
      live: 'https://divine-aura.street-up.in/',
    },
    {
      title: 'Veer Furniture Mall',
      description:
        'Built a digital showroom with product galleries and WhatsApp enquiries.',
      image: './images/veer-furniture.jpg',
      live: 'https://veerfuniturestudio-lohegaon.street-up.in/',
      repo: '',
    },
    {
      title: 'Product testing',
      description: 'Tested two existing Street Up products.',
      icon: 'testing',
    },
  ],
}

// Each item has its own expandable detail view. Provide an optional demo URL when available.
export const projects = [
  {
    id: 'speech',
    name: 'SwarSetu',
    type: 'Android · Team project',
    summary:
      'Offline voice messaging across languages. I led text-to-speech and audio playback on Android.',
    tools: ['Kotlin', 'Jetpack Compose', 'Android TTS'],
    repo: profile.github + '/SwarSetu',
    details: [
      [
        'Problem',
        'Rescue teams and residents may speak different languages when mobile networks are down. Our team used nearby phones to relay messages over a local mesh.',
      ],
      [
        'My contribution',
        'I worked on turning translated text into speech on the receiving phone. That involved checking local voice availability, managing playback and handling interruptions.',
      ],
      [
        'Engineering constraint',
        'A language can appear in a device’s settings even when its voice data is unavailable offline. Testing without a network is essential for each device and language.',
      ],
    ],
  },
  {
    id: 'code',
    name: 'CodeSync',
    type: 'Desktop · Developer tools',
    summary:
      'A desktop companion that syncs LeetCode solutions to a personal GitHub repository.',
    tools: ['LeetCode', 'GitHub', 'Automation'],
    repo: profile.github + '/CodeSync-',
    details: [
      [
        'Problem',
        'Saving a solution by hand means switching tabs, creating a file and committing the code after every problem.',
      ],
      [
        'My contribution',
        'I built a desktop workflow to transfer solutions to a personal repository, keeping practice history together in GitHub.',
      ],
    ],
  },
  {
    id: 'market',
    name: 'SkillHire',
    type: 'Web · Marketplace',
    summary:
      'A freelance marketplace connecting projects, applications, contracts, payments and reviews.',
    tools: ['React', 'Express', 'PostgreSQL', 'Prisma'],
    repo: profile.github + '/FreeLancers_Market_Place',
    details: [
      [
        'Data model',
        'I used Prisma to model the relationships between a job, its applicants, the accepted contract and the reviews that follow.',
      ],
      [
        'API design',
        'I built REST endpoints across more than ten resources, with role-based access, input validation, rate limits and consistent errors.',
      ],
    ],
  },
  {
    id: 'nova',
    name: 'N.O.V.A.',
    type: 'AI · Personal assistant',
    summary:
      'A local assistant that turns spoken or typed requests into tasks using a language model running on my machine.',
    tools: ['Python', 'FastAPI', 'Ollama', 'SQLite'],
    repo: profile.github + '/N.O.V.A',
    details: [
      [
        'How it works',
        'I connected speech input and playback to a FastAPI backend. Ollama runs the model locally and SQLite stores the task list.',
      ],
      [
        'Design choice',
        'I separated interpreting requests from executing them so I can test what the assistant understood before changing a task.',
      ],
    ],
  },
]

export const achievements = [
  {
    label: 'Open source',
    title: 'htmx · PR #4150',
    body: 'My merged fix preserves HTML comments in the v4 parser and adds regression tests.',
    href: 'https://github.com/bigskysoftware/htmx/pull/4150',
  },
  {
    label: 'Competition',
    title: 'Datathon 2025 winner',
    body: 'Won a national-level hackathon. View the award certificate.',
    href: 'https://drive.google.com/file/d/1Ml1lmiQ0G9WjhZdgtlMP2octGbnN4_cr/view?usp=sharing',
  },
  {
    label: 'Coursework',
    title: 'Harvard CS50x',
    body: 'Completed CS50x and built HackX, a public health and urban risk dashboard, as my final project.',
    href: 'https://certificates.cs50.io/f8aec8f9-2e72-4985-bf91-1196cc0b4927.pdf?size=letter',
  },
  {
    label: 'Competitive programming',
    title: 'CodeChef 2★',
    body: 'Solved 200+ data structures and algorithms problems across platforms.',
    href: 'https://codolio.com/profile/ashish_1911',
  },
]

export const skills = [
  ['Systems & tools', 'Linux, Nginx, Git'],
  ['Web', 'React, JavaScript, TypeScript, Node.js, Express'],
  ['Data', 'MongoDB, PostgreSQL, Prisma, SQLite'],
  ['Mobile & AI', 'Kotlin, Jetpack Compose, Python, Ollama'],
  ['Languages', 'C++, JavaScript, Python, Kotlin'],
]
