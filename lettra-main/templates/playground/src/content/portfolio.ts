/** Single source of truth for portfolio content. Editing copy, projects,
 * achievements, stack or links happens here — never in component logic. */

export const OWNER = {
  name: 'Santoshi Hajare',
  title: 'Developer & Creative Technologist',
  tag: 'portfolio',
  intro:
    'I build things at the intersection of technology, creativity and experimentation. From AI-powered applications and agentic systems to interactive experiences and IoT projects, I enjoy turning ambitious ideas into working products.',
}

export const ABOUT: { lead: string; body: string }[] = [
  {
    lead: 'The journey.',
    body: "I started out in Electronics and Computer Engineering, where breadboards and compilers shared the same desk. That mix stuck with me: I'm as comfortable wiring a sensor as I am training a model, and the space between the two is where my best work happens.",
  },
  {
    lead: 'The interests.',
    body: 'AI and agentic systems, software development and creative technology. I am drawn to tools that feel alive — interfaces that respond, systems that reason, hardware that senses the world and reacts to it.',
  },
  {
    lead: 'The approach.',
    body: 'Build the smallest working version, then keep experimenting. Hackathons taught me to ship under pressure; side projects taught me to polish without one. Both habits shape how I turn ambitious ideas into products people can actually use.',
  },
]

export type Project = {
  name: string
  kind: string
  description: string
  tags: string[]
}

export const PROJECTS: Project[] = [
  {
    name: 'CodeChrono',
    kind: 'genai · hackathon winner',
    description:
      'A GenAI-powered project built for a hackathon and taken to 1st place — an AI assistant that turns ideas into structured, working output in minutes.',
    tags: ['GenAI', 'LLMs', 'React'],
  },
  {
    name: 'Starto',
    kind: 'agentic ai',
    description:
      'An agentic AI workspace where autonomous agents plan, delegate and execute tasks together, turning a prompt into a completed workflow.',
    tags: ['Agents', 'Orchestration', 'TypeScript'],
  },
  {
    name: 'Trusha',
    kind: 'concept · sustainability',
    description:
      'An adaptive algae-based air purification concept — living filters that respond to air quality, prototyped as a sustainable response to urban pollution.',
    tags: ['Biodesign', 'Sustainability', 'Hardware'],
  },
  {
    name: 'PuCheck',
    kind: 'iot · environmental monitoring',
    description:
      'An IoT pollution monitoring device that senses air quality in real time and reports it through a connected dashboard.',
    tags: ['IoT', 'Sensors', 'Embedded C'],
  },
  {
    name: 'AgriSight',
    kind: 'agtech',
    description:
      'An agriculture technology project bringing computer vision and sensor data to the field, helping farmers see what their crops need.',
    tags: ['Computer Vision', 'Python', 'IoT'],
  },
]

export const EXPERIENCE: { award: string; org: string; note: string }[] = [
  {
    award: 'Co-founder',
    org: 'TechVerse',
    note: 'Founded and grew a tech community — organizing events, mentoring members and leading project teams.',
  },
  {
    award: '1st Prize',
    org: 'GDG GenAI Hackathon',
    note: 'Won first place with CodeChrono, built end to end under hackathon time pressure.',
  },
  {
    award: '1st Prize',
    org: 'Design X — UI/UX Competition',
    note: 'First place for interface design: clarity, hierarchy and motion working together.',
  },
  {
    award: '2nd Prize',
    org: 'Trae AI International Hackathon',
    note: 'Second place on an international stage, competing against teams from around the world.',
  },
]

export const STACK: { label: string; items: string[] }[] = [
  { label: 'languages', items: ['TypeScript', 'Python', 'JavaScript', 'C/C++', 'SQL'] },
  { label: 'ai / ml', items: ['LLMs', 'Agentic frameworks', 'RAG', 'PyTorch', 'Hugging Face'] },
  { label: 'web', items: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'Three.js / WebGL'] },
  { label: 'iot & hardware', items: ['Arduino', 'ESP32', 'Raspberry Pi', 'Sensor networks'] },
  { label: 'creative', items: ['Figma', 'p5.js', 'Blender'] },
]

export const CONTACT = {
  blurb:
    'I am open to collaborations, interesting projects and full-time opportunities. If you are building something ambitious at the edge of technology and creativity, I would love to hear about it.',
  email: 'santoshi.hajare@example.com',
  links: [
    { label: 'github', href: 'https://github.com/santoshi-hajare', note: 'code, experiments and project repos' },
    { label: 'linkedin', href: 'https://www.linkedin.com/in/santoshi-hajare', note: 'experience and professional updates' },
    { label: 'email', href: 'mailto:santoshi.hajare@example.com', note: 'the fastest way to reach me' },
  ],
}
