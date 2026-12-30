export const LINKEDIN = 'https://www.linkedin.com/in/initmahesh/';
export const BOOK_CALL = 'https://calendly.com/d/dtdk-7jq-xwm/1-1';

// Titles and topics are copied from each Maven lesson page; summaries are shortened from it.
export const LESSONS = [
  {
    id: 'multi-agents',
    day: 'Mon, Jan 4',
    time: '9:00 AM PST',
    short: 'Multi-agent workflows',
    nav: '10x with Multi-Agents',
    title: '2027: Claude Mastery and 10x Productivity Using Multi-Agents',
    accent: 'Multi-Agents', // last words of the title, shown in blue
    url: 'https://maven.com/p/5a2cce/2027-claude-mastery-and-10x-productivity-using-multi-agents',
    summary: "Split one task across parallel Claude agents and stitch the results into a workflow you can reuse, turning a week of work into an afternoon.",
    included: ['Productivity Skills', 'Labs'],
    topics: [
      ['Split one task across specialized Claude agents', 'Break one real task into sub-tasks each agent can own end to end.'],
      ['Run Claude agents in parallel on real work', 'Set up and launch multiple agents at once instead of one after another.'],
      ['Orchestrate multiple Claude agents without the chaos', "Coordinate handoffs, context, and order so agents don't step on each other."],
      ['Build your own 10x multi-agent workflow with Claude', 'Package the workflow as something you reuse on your own backlog this week.'],
    ],
  },
  {
    id: 'learning-path',
    day: 'Wed, Jan 6',
    time: '9:00 AM PST',
    short: 'Certification learning path',
    nav: 'Certification Path',
    title: '2027: Map Your Learning Path to Claude Certification',
    accent: 'Claude Certification', // last words of the title, shown in blue
    url: 'https://maven.com/p/7dc97a/2027-map-your-learning-path-to-claude-certification',
    summary: "There's no single path to Claude certification. Pick the track that fits your role, build a 90-day plan and turn the certificate into CV proof.",
    included: ['Roadmap', 'Guide'],
    topics: [
      ['Know the different Claude certification tracks', 'See the certification tracks available and which one fits your current role.'],
      ['Build a 90-day plan toward certification', 'Turn your chosen track into a 90-day plan with real milestones and checkpoints.'],
      ['Set a weekly study routine that actually sticks', "Build a weekly routine sized to your schedule, not an ideal week you'll skip."],
      ['Turn certification into proof for your CV', 'Decide how to present the certification on your CV, LinkedIn, and in interviews.'],
    ],
  },
  {
    id: 'certified',
    day: 'Fri, Jan 8',
    time: '9:00 AM PST',
    short: '100 students certified',
    nav: '100 Students Certified',
    title: '2027: How I Got 100 Students Claude Certified',
    accent: '100 Students Claude Certified', // last words of the title, shown in blue
    url: 'https://maven.com/p/d02b0d/2027-how-i-got-100-students-claude-certified',
    summary: "Most cohorts lose half their students. See the structure, weekly habit and feedback loop that got 100 students from one cohort Claude certified.",
    included: ['Pro Tips', 'Partner Support'],
    topics: [
      ['See the exact structure behind 100 certifications', 'See the cohort structure, pacing, and milestones that got 100 students certified.'],
      ['Learn the weekly habits that drove 100 completions', 'Break down the weekly rhythm and feedback loop that kept students moving.'],
      ['Spot the drop-off points before they lose students', 'Know where cohorts typically lose people, and what catches them before they quit.'],
      ['Turn this playbook into your own certification plan', 'Adapt the playbook for your own team, cohort, or personal certification goal.'],
    ],
  },
];
