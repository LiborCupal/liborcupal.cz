export const profile = {
  name: 'Libor Cupal',
  headline: 'Building on the web — personal site reboot',
  location: 'Czech Republic',
  summary:
    'Placeholder intro while content is refined. This site will grow into a clean personal homepage for Libor Cupal — projects, notes, and ways to get in touch.',
  email: null as string | null,
  links: {
    linkedin: 'https://www.linkedin.com/in/libor-cupal-b0333b405/',
    github: 'https://github.com/LiborCupal',
    website: 'https://liborcupal.cz',
  },
  experience: [
    {
      title: 'Experience placeholder',
      org: 'Update from LinkedIn / CV',
      period: 'Present',
      description:
        'LinkedIn blocked automated reads (login wall). Replace this with real roles, companies, and highlights when you are ready.',
    },
  ],
  skills: ['TypeScript', 'React', 'TanStack Start', 'Cloudflare', 'Tailwind CSS'],
} as const
