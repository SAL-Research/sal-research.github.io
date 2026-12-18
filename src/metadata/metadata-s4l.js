// Metadata specific to the s4l.html template
// This file demonstrates how to have separate metadata for different templates

module.exports = {
    title: 'Secure and Sustainable System Scaling Lab',
    name: 'Secure and Sustainable System Scaling Lab',
    short_name: 'Systems 4 Life',
    description: 'Our research enables secure and sustainable scaling of computing systems. We tackle the security, sustainability, dependability, and performance challenges of modern and future systems across the system stack with a special focus on computer architecture. We help design fundamentally better systems leveraging security-oriented hardware-software co-design, data-centric security, and testing principles. In addition, our group is interested in building health-oriented systems with a focus on agent-based simulations and genome analysis.',
    email: '',
    groupfacts: {
    'social': `<a href="https://dblp.org/pid/147/4019.html"><i class="fa fa-graduation-cap fact-icon" aria-hidden="true"></i></a>
    <a href="https://github.com/SAL-Research"><i class="fa-brands fa-github fact-icon"></i></a>
    <a href="https://www.youtube.com/@S4L-Talks"><i class="fa-brands fa-youtube fact-icon"></i></a>`,
    'join': `<a href="https://forms.gle/WJwrxu6dcakuKiQbA" style="display:inline-block;
            text-decoration:none;
            color:#ff0a0a;
            font-weight:800;"><i class="fa fa-up-right-from-square fact-icon" style="color:#ff0a0a;"></i>Join the Team!</a>`
  },
  // Team members. `role` must be one of the TEAM_SECTIONS roles below; it decides the section.
  // Contact fields are optional; an icon appears only for the fields that are filled in:
  //   email, web (personal or CISPA page), linkedin, github, scholar, dblp, orcid (bare ID, e.g. 0000-0002-1825-0097)
  members: [
    {
      name: 'Abdullah Giray Yağlıkçı',
      role: 'Group Leader',
      photo: 'photos/team/abdullah-giray-yaglikci.jpg',
      email: 'giray@cispa.de',
      web: 'https://agyaglikci.github.io',
      linkedin: 'https://www.linkedin.com/in/agyaglikci/',
      github: 'https://github.com/agyaglikci',
      dblp: 'https://dblp.org/pid/147/4019.html',
      scholar: 'https://scholar.google.com/citations?user=mt15O64AAAAJ',
      orcid: '0000-0002-9333-6077',
    },
    {
      name: 'Namhun Kim',
      role: 'Researcher',
      photo: 'photos/team/namhun-kim.jpg',
      email: 'namhun.kim@cispa.de',
      web: 'https://cispa.de/en/people/c01naki',
      linkedin: 'https://www.linkedin.com/in/namhun-kim-b03035317/',
      github: 'https://github.com/namu00',
      orcid: '0009-0003-2263-8283',
    },
    {
      name: 'Sena Filiz',
      role: 'Researcher',
      photo: 'photos/team/sena-filiz.jpg',
      email: 'sena.filiz@cispa.de',
      web: 'https://cispa.de/en/people/c01safi',
      linkedin: 'https://www.linkedin.com/in/sena-filiz-8b6632252/',
      github: 'https://github.com/senafiliz',
    },
    {
      name: 'Sooraj Suresh Beeja',
      role: 'Student Assistant',
      photo: 'photos/team/sooraj-suresh-beeja.jpg',
      email: 'sooraj.suresh-beeja@cispa.de',
      web: 'https://cispa.de/en/people/c01sosu',
    },
    {
      name: 'Daniyal Hussain',
      role: 'Student Assistant',
      photo: 'photos/team/daniyal-hussain.jpg',
      email: 'daniyal.hussain@cispa.de',
      web: 'https://cispa.de/en/people/c01dahu',
    },
    {
      name: 'Zeynep Hüma Karapınar',
      role: 'Affiliated Researcher',
      photo: 'photos/team/zeynep-huma-karapinar.jpg',
      linkedin: 'https://www.linkedin.com/in/zeynep-hüma-karapınar/',
      github: 'https://github.com/humakrpnr13',
    },
    {
      name: 'Betül Aydeğer',
      role: 'Affiliated Researcher',
      photo: 'photos/team/betul-aydeger.jpg',
      web: 'https://betulaydeger.github.io/',
      linkedin: 'https://www.linkedin.com/in/betül-aydeğer-262793298/',
      github: 'https://github.com/betulaydeger',
      orcid: '0009-0003-9117-4750',
    },
    {
      name: 'Amina Sokoli',
      role: 'Affiliated Researcher',
      photo: 'photos/team/amina-sokoli.jpg',
      web: 'https://aminatpwk.github.io/',
      linkedin: 'https://www.linkedin.com/in/amina-sokoli-a34554247',
      github: 'https://github.com/aminatpwk',
    },
  ],
  research_areas: [
    {area: "Computer architecture", icon: "microchip"},
    {area: "Hardware security", icon: "shield-alt"},
    {area: "Memory systems", icon: "memory"},
    {area: "Dependability", icon: "check-circle"},
    {area: "Hardware-Software Co-Design", icon: "cogs"},
    {area: "Data-Centric Security", icon: "database"},
    {area: "Testing and Verification", icon: "magnifying-glass"},
  ],

  // YouTube playlist embedded on the home page
  youtube_playlist: 'PLR2v9CSXd9Q934pbj01xEDpfqBtpgvzBO', // Research Talks
};

// Team page sections, in display order. A section with no members is not shown.
const TEAM_SECTIONS = [
  { role: 'Group Leader',          singular: 'Group Leader',          plural: 'Group Leaders' },
  { role: 'Postdoc',               singular: 'Postdoc',               plural: 'Postdocs' },
  { role: 'PhD Student',           singular: 'PhD Student',           plural: 'PhD Students' },
  { role: 'Researcher',            singular: 'Researcher',            plural: 'Researchers' },
  { role: 'Student Assistant',     singular: 'Student Assistant',     plural: 'Student Assistants' },
  { role: 'Research Intern',       singular: 'Research Intern',       plural: 'Research Interns' },
  { role: 'Affiliated Researcher', singular: 'Affiliated Researcher', plural: 'Affiliated Researchers' },
];

const CONTACT_LINKS = [
  { key: 'email',    label: 'Email',          icon: 'fa-solid fa-envelope', href: v => `mailto:${v}` },
  { key: 'web',      label: 'Website',        icon: 'fa-solid fa-globe' },
  { key: 'linkedin', label: 'LinkedIn',       icon: 'fa-brands fa-linkedin' },
  { key: 'github',   label: 'GitHub',         icon: 'fa-brands fa-github' },
  { key: 'scholar',  label: 'Google Scholar', icon: 'ai ai-google-scholar' },
  { key: 'dblp',     label: 'dblp',           icon: 'ai ai-dblp' },
  { key: 'orcid',    label: 'ORCID',          icon: 'ai ai-orcid', href: v => `https://orcid.org/${v}` },
];

const unknownRoles = module.exports.members
  .map(m => m.role)
  .filter(r => !TEAM_SECTIONS.some(s => s.role === r));
if (unknownRoles.length) {
  throw new Error(`metadata-s4l.js: unknown team role(s): ${[...new Set(unknownRoles)].join(', ')}`);
}

module.exports.team_sections = TEAM_SECTIONS
  .map(section => {
    const members = module.exports.members
      .filter(m => m.role === section.role)
      .map(m => ({
        ...m,
        contacts: CONTACT_LINKS
          .filter(c => m[c.key])
          .map(c => ({
            label: c.key === 'email' ? m.email : c.label,
            icon: c.icon,
            href: c.href ? c.href(m[c.key]) : m[c.key],
          })),
      }));
    return { title: members.length === 1 ? section.singular : section.plural, members };
  })
  .filter(section => section.members.length > 0);

