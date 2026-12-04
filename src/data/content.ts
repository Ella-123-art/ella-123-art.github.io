/**
 * All site copy lives in this file. Edit the values, save, and the page updates.
 * Do not add phone numbers, a home address, date of birth, or ID numbers.
 *
 * Projects are her public GitHub repositories (https://github.com/Ella-123-art).
 * Forks, empty repos, and trivial exercises are omitted. Descriptions come from
 * each repo's description or README. `liveUrl` is set only when that README
 * publishes a live app. GitHub's homepage field is empty on every repo.
 */

export const profile = {
  name: 'Emmanuella Martey Odetsi',
  shortName: 'Emmanuella',
  headline: 'Cloud & DevSecOps Engineer',
  location: 'Tema, Ghana',
  email: 'ellamartey1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/emmanuella-martey-odetsi',
  github: 'https://github.com/Ella-123-art',
  /** File served from public/Emmanuella_Martey_Odetsi_CV.pdf */
  cvUrl: '/Emmanuella_Martey_Odetsi_CV.pdf',
  intro:
    'I work with data, cloud infrastructure and Linux — SQL reporting and KPI dashboards on one side, AWS and Google Cloud on the other. I am based in Tema, Ghana.',
}

export const about = {
  paragraphs: [
    'I am an early-career data and cloud professional. I hold a BSc in Economics from the University of Cape Coast (Second Class Lower, 2021–2025) and an Associate Degree in Computer Science from the University of the People (2023–2025). In April 2026 I started an MSc in Financial Engineering at WorldQuant University.',
    'At Namibra I used SQL for analysis and automated reporting, built executive KPI dashboards, and worked on AWS and Google Cloud with Terraform, CloudFormation, CloudWatch, Prometheus and Grafana. I have mapped networks with the Maxim Nyansa Foundation, practised Linux at Akwanya Hub, and documented issues with Knowledge-Centered Service methods during the AWS re/Start programme at AmaliTech.',
    'Before that cloud work, I was an administrative assistant at the Volta River Authority and digitized records at the New Juaben Municipal Assembly. I also completed a Python internship during university. At the University of Cape Coast I was Vice President of Coding Ladies, helping run workshops for women in tech.',
  ],
}

export const skillGroups = [
  {
    id: 'data',
    title: 'Data',
    items: [
      'SQL',
      'Python',
      'Excel',
      'Automated reporting',
      'KPI dashboards',
      'pandas',
      'NumPy',
      'statsmodels',
      'scikit-learn',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud / DevOps',
    items: [
      'AWS',
      'Google Cloud',
      'Terraform',
      'CloudFormation',
      'CloudWatch',
      'Prometheus',
      'Grafana',
      'AWS SAM',
      'GitHub Actions',
      'Docker',
      'Kubernetes',
    ],
  },
  {
    id: 'it',
    title: 'IT support / Linux',
    items: [
      'Linux command line',
      'Bash',
      'Shell scripting',
      'Knowledge-Centered Service',
      'Microsoft Word',
      'PowerPoint',
      'Records and filing',
    ],
  },
  {
    id: 'security',
    title: 'Security',
    items: ['Network mapping', 'EXIN Cyber & IT Security Foundation (preparing)'],
  },
  {
    id: 'design',
    title: 'Design',
    items: ['UI/UX', 'Heuristic evaluation', 'Design systems', 'HTML and CSS'],
  },
] as const

export const experience = [
  {
    role: 'Linux labs',
    org: 'Akwanya Hub',
    period: 'Oct 2026 – Present',
    location: 'Accra, Ghana',
    points: [
      'Completed hands-on Linux modules on open source, the command line, getting help, and navigating the filesystem.',
      'Documented each lab with command explanations and screenshots, and published the write-ups on GitHub.',
    ],
  },
  {
    role: 'Network mapping',
    org: 'Maxim Nyansa Foundation',
    period: 'Sep 2026 – Nov 2026',
    location: 'Accra, Ghana',
    points: ['Carried out network mapping as part of the foundation’s technology programme.'],
  },
  {
    role: 'Data analyst',
    org: 'Namibra',
    period: 'May 2025 – May 2026',
    location: 'Ghana',
    points: [
      'Supported project teams with SQL analysis, automated reporting and executive KPI dashboards.',
      'Worked with AWS and Google Cloud using Terraform and CloudFormation, and with CloudWatch, Prometheus and Grafana for monitoring.',
      'Joined strategy meetings and client briefings, and helped with research and administrative tasks around the technical work.',
    ],
  },
  {
    role: 'AWS re/Start trainee',
    org: 'AmaliTech',
    period: '2025',
    location: 'Ghana',
    points: [
      'Completed the AWS re/Start programme, covering core cloud concepts and the AWS global infrastructure.',
      'Used Knowledge-Centered Service documentation so issues and solutions could be reused.',
    ],
  },
  {
    role: 'Records support',
    org: 'New Juaben Municipal Assembly',
    period: 'Sep 2024 – Oct 2024',
    location: 'Koforidua, Ghana',
    points: [
      'Digitized records for the Culture and Tourism department.',
      'Collected data, prepared reports, and supported documentation for cultural programmes.',
    ],
  },
  {
    role: 'Administrative assistant',
    org: 'Volta River Authority',
    period: 'Oct 2023 – Nov 2023',
    location: 'Tema, Ghana',
    points: [
      'Internship placement: record keeping, filing of receipts, and general accounting support.',
      'Helped with accounts receivable and presented a final internship project.',
    ],
  },
] as const

export const education = [
  {
    credential: 'MSc Financial Engineering',
    school: 'WorldQuant University',
    period: 'Apr 2026 – Present',
    detail: 'Ongoing.',
  },
  {
    credential: 'Associate Degree in Computer Science',
    school: 'University of the People',
    period: '2023 – 2025',
    detail: 'Coursework included programming and data structures and algorithms.',
  },
  {
    credential: 'BSc Economics',
    school: 'University of Cape Coast',
    period: '2021 – 2025',
    detail:
      'Second Class Honours (Lower Division). Awarded 15 August 2025. Coursework included econometrics, mathematical models for economists, and research methods.',
  },
] as const

export const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    period: 'November 2026',
    status: 'Earned',
  },
  {
    name: 'UI/UX certificate',
    issuer: 'DTEN',
    period: 'September – October 2026',
    status: 'Earned',
  },
  {
    name: 'Cyber & IT Security Foundation',
    issuer: 'EXIN',
    period: 'In preparation',
    status: 'Preparing',
  },
] as const

export type Project = {
  /** Heading shown on the card. */
  name: string
  /** GitHub repository name, used only as a stable id. */
  repo: string
  url: string
  /** Short description taken from the repo description or README. */
  description: string
  /** Languages from the GitHub languages API, plus tools named in the README. */
  tech: string[]
  /** Set only when the README itself publishes a live app. */
  liveUrl?: string
  area: 'Data' | 'Cloud' | 'IT' | 'Design'
}

/**
 * Shown in this order: data and cloud first, then IT, then design.
 * To add a project, copy a block. To hide one, delete its block.
 */
export const projects: Project[] = [
  {
    name: 'Event Registration & Ticketing System',
    repo: 'event-ticketing-system',
    url: 'https://github.com/Ella-123-art/event-ticketing-system',
    description:
      'A serverless REST API that replaces Microsoft Forms and Excel for event registration, built on AWS managed services. Capstone project for the Azubi Africa AWS Cloud Engineering programme. The API registers participants, lists events, looks up registrations by email, and cancels a registration.',
    tech: [
      'Python',
      'HTML',
      'AWS Lambda',
      'API Gateway',
      'DynamoDB',
      'SNS',
      'CloudWatch',
      'AWS SAM',
      'GitHub Actions',
      'S3',
      'CloudFront',
    ],
    liveUrl: 'https://d2xxupubh9fm1w.cloudfront.net',
    area: 'Cloud',
  },
  {
    name: 'FX Macro Regression Toolkit',
    repo: 'fx-macro-regression-toolkit',
    url: 'https://github.com/Ella-123-art/fx-macro-regression-toolkit',
    description:
      'Coursework toolkit of regression diagnostics on daily FX log-returns against macroeconomic predictors. It covers heteroskedasticity detection with weighted least squares, Huber and Bisquare robust regression, Lasso with cross-validation, and LOWESS.',
    tech: ['Python', 'pandas', 'NumPy', 'statsmodels', 'scikit-learn'],
    area: 'Data',
  },
  {
    name: 'Kumasi job board',
    repo: 'drupal-kumasi-job-board',
    url: 'https://github.com/Ella-123-art/drupal-kumasi-job-board',
    description:
      'Drupal 11 portfolio project: a custom theme, an SDC card component, a custom block plugin, and a Kumasi job board with Views filters and an apply form.',
    tech: ['Drupal 11', 'PHP', 'Twig', 'CSS', 'Docker'],
    area: 'IT',
  },
  {
    name: 'NetAcad Linux: navigating the filesystem',
    repo: 'netacad-linux-module-7',
    url: 'https://github.com/Ella-123-art/netacad-linux-module-7',
    description:
      'Hands-on lab documentation for Module 7 (Navigating the Filesystem) of the Cisco NetAcad Linux course, with a command write-up, screenshots, and a read-only replay script.',
    tech: ['Linux', 'Shell'],
    area: 'IT',
  },
  {
    name: 'NetAcad Linux: command line and getting help',
    repo: '-netacad-linux-modules5-6',
    url: 'https://github.com/Ella-123-art/-netacad-linux-modules5-6',
    description:
      'Write-up of Module 5 (Command Line Skills) and Module 6 (Getting Help) from a NetAcad Linux course at Akwanya Hub, with command explanations and terminal screenshots.',
    tech: ['Linux', 'Shell'],
    area: 'IT',
  },
  {
    name: 'Linux Essentials, modules 1–3',
    repo: 'linux-essentials-reflection',
    url: 'https://github.com/Ella-123-art/linux-essentials-reflection',
    description:
      'A reflection on the first three modules of Linux Essentials at Akwanya Hub: what Linux is, open source and distributions, operating systems, and working on the command line.',
    tech: ['Linux'],
    area: 'IT',
  },
  {
    name: 'Bolt Food checkout usability study',
    repo: 'DTEN_BoltFoodUsabilityCaseStudy',
    url: 'https://github.com/Ella-123-art/DTEN_BoltFoodUsabilityCaseStudy',
    description:
      'Usability case study of Bolt Food’s checkout: a live order walkthrough and a heuristic evaluation using Nielsen’s 10 heuristics, followed by a redesign of three screens.',
    tech: ['UX research', 'Heuristic evaluation'],
    area: 'Design',
  },
  {
    name: 'Mini design system',
    repo: 'DTEN_CocaColaDesignSystem',
    url: 'https://github.com/Ella-123-art/DTEN_CocaColaDesignSystem',
    description:
      'Coursework design system inspired by Coca-Cola’s public brand colours: a palette, an eight-step type scale, eight reusable UI components, and two sample screens. It does not use Coca-Cola’s official logo or proprietary assets.',
    tech: ['HTML', 'CSS'],
    area: 'Design',
  },
]

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
] as const
