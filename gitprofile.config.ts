// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'RobertoReale',
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/',
  bio: 'Computer Engineering student at Politecnico di Milano. I build tools for productivity, networking, and automation — from browser extensions to desktop apps.',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: ['RobertoReale/RobertoReale.github.io'], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: ['RobertoReale/phasekit', 'RobertoReale/polimi-oracle-kaggle-2026', 'RobertoReale/Voice-Message-Transcriber', 'RobertoReale/real-estate-search', 'RobertoReale/polimi-manifesti-orari-aule'], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: '',
      // To hide the `External Projects` section, keep it empty.
      projects: [],
    },
  },
  seo: {
    title: 'Portfolio of Roberto Reale',
    description: '',
    imageURL: '',
  },
  social: {
    linkedin: 'roberto-reale',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: 'robertoreale',
    dev: 'roberto_reale',
    stackoverflow: '',
    skype: '',
    telegram: '',
    website: 'https://blog-roberto-reale.vercel.app',
    phone: '',
    email: 'robertoreale2006@gmail.com',
  },
  resume: {
    fileUrl: '/cv.pdf',
  },
  skills: [
    'Assembly',
    'Astro',
    'Bash',
    'Batchfile',
    'C',
    'C#',
    'CSS',
    'Docker',
    'Dockerfile',
    'Git',
    'HTML',
    'Java',
    'JavaScript',
    'LaTeX',
    'Linux',
    'Lua',
    'Makefile',
    'Mako',
    'MATLAB',
    'MDX',
    'PHP',
    'PowerShell',
    'Python',
    'Raspberry Pi',
    'Shell',
    'TeX',
    'TypeScript'
  ],
  certifications: [
    {
      name: 'Claude Code in Action',
      body: 'Anthropic Education',
      year: 'July 2026',
      link: '/Claude_Code_in_Action.pdf',
    },
    {
      name: 'EF SET Certificate (C1 Advanced)',
      body: 'EF Standard English Test (EF SET)',
      year: 'January 2024',
      link: 'https://cert.efset.org/LUvhTT',
    },
    {
      name: 'Introduction to IoT',
      body: 'Cisco Networking Academy',
      year: 'November 2023',
      link: '',
    },
    {
      name: 'Udemy - LPI Linux Essentials',
      body: 'Udemy',
      year: 'July 2021',
      link: 'https://www.udemy.com/certificate/UC-3345de27-9a75-4832-bbd5-692fb4192f50/',
    },
  ],
  educations: [
    {
      institution: 'Politecnico di Milano',
      degree: 'BSc in Computer Engineering',
      from: '2024',
      to: '2027',
    },
    {
      institution: 'Liceo Scientifico Francesco Saverio Nitti',
      degree: 'High School Diploma (100/100)',
      from: '2019',
      to: '2024',
    },
  ],
  publications: [],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'custom', // medium | dev | custom
    username: 'https://blog-roberto-reale.vercel.app/rss.xml', // to hide blog section, keep it empty
    limit: 3, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // empty on purpose: a script loaded here could read what the other pages at this address keep in the browser
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: {
    id: '',
    snippetVersion: 6,
  },
  themeConfig: {
    defaultTheme: 'light',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: true,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: false,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'procyon',
    ],

    // Custom theme, applied to `procyon` theme
    customTheme: {
      primary: '#fc055b',
      secondary: '#219aaf',
      accent: '#e8d03a',
      neutral: '#2A2730',
      'base-100': '#E3E3ED',
      '--rounded-box': '3rem',
      '--rounded-btn': '3rem',
    },
  },

  enablePWA: true,
};

export default CONFIG;
