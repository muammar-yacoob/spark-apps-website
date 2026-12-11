/**
 * The Spark Games team roster and its open positions, moved here from
 * spark-games.co.uk when that site was retired in December 2026. It was
 * `team.json` plus a hand-written `careers.html` there, which meant the
 * vacancy existed twice and could disagree with itself.
 *
 * One source now: a member with `vacancy` set is an open position, and the
 * same object feeds the team card, the "we're hiring" pill, the careers
 * listing and the apply form's subject line.
 */

export interface JobPosting {
  /** Shown on the card, the pill and in the application email. */
  type: string;
  summary: string;
  requirements: string[];
  niceToHave: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  /**
   * Rotated on hover, one per hover, typed out a character at a time. The
   * first is the one rendered on the server so the card is never empty.
   */
  quotes: string[];
  /** The cartoon the quotes are lifted from. Half the joke is the credit. */
  show: string;
  avatar: string;
  skills: string[];
  /** Present only on an open position. */
  vacancy?: JobPosting;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'environment-artist',
    name: 'Could Be You!',
    role: 'Intern Environment Artist',
    quotes: [
      'Mathematical! My worlds are algebraic!',
      'What time is it? ENVIRONMENT TIME!',
      'Oh my glob! These terrains are lumpy space amazing!',
      'Unacceptable level design? UNACCEPTABLE!',
      "Come on grab your brushes, we'll go to very distant lands!",
    ],
    show: 'Adventure Time',
    avatar: '/imgs/gaming/team/environment-artist.png',
    skills: ['Unity', 'Blender', 'World Building'],
    vacancy: {
      type: 'Unpaid Internship • Remote',
      summary:
        "We're offering an unpaid internship for an aspiring Environment Artist to get hands-on game development experience. You'll work alongside the team designing and building immersive environments while developing your skills on a real project.",
      requirements: [
        'Proficiency in Unity and environment design',
        'Strong skills in Blender or similar 3D software',
        'Experience with world building and level design',
        'Portfolio showcasing environment art (student work acceptable)',
        'Must appreciate Adventure Time references',
      ],
      niceToHave: [
        'Experience with procedural generation',
        'Knowledge of optimization techniques',
        'Shader programming skills',
        'Mathematical! Algebraic! (If you know, you know)',
      ],
    },
  },
  {
    id: 'lead-developer',
    name: 'Muammar Yacoob',
    role: 'Lead Developer',
    quotes: [
      'Wubba lubba dub dub! (I am in great coding pain)',
      'Get your sh*t together... get it all together and put it in a backlog.',
      "I'm Pickle Rick! I turned myself into a developer, Morty!",
      'Nobody exists on purpose, nobody codes for a reason, come debug.',
      "And that's the waaaaay the code goes!",
    ],
    show: 'Rick and Morty',
    avatar: '/imgs/gaming/team/lead-developer.png',
    skills: ['Unity', 'C#', 'Dad Jokes'],
  },
  {
    id: 'artist-3d',
    name: 'Maya Rodriguez',
    role: '3D Artist',
    quotes: [
      "Omelette du fromage! (It's all I can model)",
      'Dee Dee! Get out of my laboratory! These renders are delicate!',
      'What does THIS button do? *crashes Blender*',
      'By my calculations, this mesh needs more polygons!',
      'Oh the things I do for art!',
    ],
    show: "Dexter's Laboratory",
    avatar: '/imgs/gaming/team/artist-3d.png',
    skills: ['Blender', 'Unity', 'Texture Wizard'],
  },
  {
    id: 'unity-developer',
    name: 'Jordan Kim',
    role: 'Unity Developer',
    quotes: [
      'OOOOOOHHHHH! That code worked perfectly!',
      'You know who else writes Unity scripts? MY MOM!',
      'Good show! Jolly good show! *after fixing a bug*',
      'WOOOOOAAAHHH! This shader is so cool!',
      'Hmm hmm hmm hmm hmm! *debugging intensifies*',
    ],
    show: 'The Regular Show',
    avatar: '/imgs/gaming/team/unity-developer.png',
    skills: ['Unity', 'Shader Graph', 'Bug Hunter'],
  },
  {
    id: 'project-manager',
    name: 'Sam Patel',
    role: 'Project Manager',
    quotes: [
      'You know who else manages projects? MY MOM!',
      'OOOOOOHHHHH! We shipped on time!',
      'Jolly good show! That sprint went perfectly!',
      'Hmm hmm hmm hmm hmm! *organizing tasks*',
      'Stop talking! We have a standup to run!',
    ],
    show: 'The Regular Show',
    avatar: '/imgs/gaming/team/project-manager.png',
    skills: ['Jira Jedi', 'Gantt Charts', 'Deadline Whisperer'],
  },
  {
    id: 'social-media-wizard',
    name: 'Casey Rivers',
    role: 'Social Media Wizard',
    quotes: [
      'Sugar, spice, and everything nice! Plus viral content!',
      'Fighting trolls and spam by bedtime!',
      'So once again, the algorithm is saved!',
      'The city of Townsville needs more followers!',
      'Using my ultra superpowers... of social media!',
    ],
    show: 'Powerpuff Girls',
    avatar: '/imgs/gaming/team/social-media.png',
    skills: ['Social Media', 'Analytics', 'Meme Lord'],
  },
];

/** Reasons to join, shown on the careers page. */
export const whyJoin: string[] = [
  'Work on exciting game projects with creative freedom',
  'Fully remote position - work from anywhere',
  'Collaborative team that loves TV show references',
  'Valuable learning experience and portfolio development opportunities',
];

export interface Vacancy extends TeamMember {
  vacancy: JobPosting;
}

export function isVacancy(member: TeamMember): member is Vacancy {
  return member.vacancy !== undefined;
}

export function openVacancies(): Vacancy[] {
  return teamMembers.filter(isVacancy);
}

/** Vacancies first, so the roster leads with what someone can act on. */
export function rosterVacanciesFirst(): TeamMember[] {
  return [...teamMembers].sort((a, b) => Number(isVacancy(b)) - Number(isVacancy(a)));
}

/** The `job_position` string the application email is titled with. */
export function positionLabel(vacancy: Vacancy): string {
  return `${vacancy.role} (${vacancy.vacancy.type})`;
}
