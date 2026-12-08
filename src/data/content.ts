/**
 * All site copy lives in this file. Edit the values, save, and the page updates.
 * Do not add phone numbers, a home address, date of birth, or ID numbers.
 *
 * Projects are her public GitHub repositories (https://github.com/Ella-123-art).
 * Forks, empty repos, and trivial exercises are omitted. The words come from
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
    'I split my time between SQL reporting and the systems that host it. At Namibra that meant KPI dashboards plus AWS and Google Cloud. I also study interfaces: I hold a DTEN UI/UX certificate, and I would rather walk a real checkout than invent a persona.',
}

export const about = {
  paragraphs: [
    'I finished a BSc in Economics at the University of Cape Coast (2021–2025) and an Associate Degree in Computer Science at the University of the People (2023–2025). In April 2026 I started an MSc in Financial Engineering at WorldQuant University.',
    'At Namibra I used SQL for analysis and automated reporting, built executive KPI dashboards, and worked on AWS and Google Cloud with Terraform, CloudFormation, CloudWatch, Prometheus and Grafana. I mapped networks with the Maxim Nyansa Foundation, practised Linux at Akwanya Hub, and wrote Knowledge-Centered Service notes during the AWS re/Start programme at AmaliTech.',
    'Before the cloud work I was an administrative assistant at the Volta River Authority and digitized records at the New Juaben Municipal Assembly. I also completed a Python internship during university. At Cape Coast I was Vice President of Coding Ladies, and I helped run workshops for women in tech.',
  ],
}

export const story = {
  paragraphs: [
    'I studied economics at the University of Cape Coast. While I was still on campus, a neighbor took me on for a Python internship. That was the first time the work was code rather than a course.',
    'Data engineering was not on offer. After I graduated I joined a cloud programme, including cloud security, because that was the way into the systems side of the work.',
    'At Cape Coast I was Vice President of Coding Ladies, and I helped run workshops for women in tech. I later went through AWS re/Start at AmaliTech. I earned the AWS Certified Cloud Practitioner in November 2026, and the DTEN UI/UX certificate in September and October 2026.',
    'I am now on the MSc in Financial Engineering at WorldQuant University, and I am preparing for the EXIN Cyber & IT Security Foundation.',
  ],
}

export const principles = [
  {
    title: 'Write the command down',
    text: 'At Akwanya Hub each Linux lab has a write-up: the command, what it did, and a screenshot. At AmaliTech I used Knowledge-Centered Service so the next ticket does not start from a blank page.',
  },
  {
    title: 'Use the real screen',
    text: 'For the Bolt Food study I placed an order at Basilissa in Community 25 and kept the screenshots. The redesign follows that walkthrough, not a flow I sketched from memory.',
  },
  {
    title: 'Keep the system small enough to explain',
    text: 'The event API is four Lambda functions, two DynamoDB tables, and one SNS topic, deployed with AWS SAM. GitHub Actions authenticates to AWS with OIDC, so the repo does not store a long-lived key.',
  },
  {
    title: 'Fix the tokens before the screens',
    text: 'In the coursework design system I set the palette and the type scale first, then eight components, then two screens that only use those components. Nothing on the sample screens was drawn once and thrown away.',
  },
] as const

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
      'I finished the hands-on modules on open source, the command line, getting help, and navigating the filesystem.',
      'I documented each lab with command explanations and screenshots, and published the write-ups on GitHub.',
    ],
  },
  {
    role: 'Network mapping',
    org: 'Maxim Nyansa Foundation',
    period: 'Sep 2026 – Nov 2026',
    location: 'Accra, Ghana',
    points: ['I carried out network mapping as part of the foundation’s technology programme.'],
  },
  {
    role: 'Data analyst',
    org: 'Namibra',
    period: 'May 2025 – May 2026',
    location: 'Ghana',
    points: [
      'I supported project teams with SQL analysis, automated reporting and executive KPI dashboards.',
      'I worked with AWS and Google Cloud using Terraform and CloudFormation, and with CloudWatch, Prometheus and Grafana for monitoring.',
      'I joined strategy meetings and client briefings, and helped with research and administrative tasks around the technical work.',
    ],
  },
  {
    role: 'AWS re/Start trainee',
    org: 'AmaliTech',
    period: '2025',
    location: 'Ghana',
    points: [
      'I completed the AWS re/Start programme, covering core cloud concepts and the AWS global infrastructure.',
      'I used Knowledge-Centered Service documentation so issues and solutions could be reused.',
    ],
  },
  {
    role: 'Records support',
    org: 'New Juaben Municipal Assembly',
    period: 'Sep 2024 – Oct 2024',
    location: 'Koforidua, Ghana',
    points: [
      'I digitized records for the Culture and Tourism department.',
      'I collected data, prepared reports, and supported documentation for cultural programmes.',
    ],
  },
  {
    role: 'Administrative assistant',
    org: 'Volta River Authority',
    period: 'Oct 2023 – Nov 2023',
    location: 'Tema, Ghana',
    points: [
      'Internship placement: record keeping, filing of receipts, and general accounting support.',
      'I helped with accounts receivable and presented a final internship project.',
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
      'Awarded 15 August 2025. Coursework included econometrics, mathematical models for economists, and research methods.',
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

export type StudyStep = {
  label: string
  text: string
}

export type Project = {
  name: string
  /** GitHub repository name, used only as a stable id. */
  repo: string
  url: string
  problem: string
  did: string
  outcome: string
  /** Languages from the GitHub languages API, plus tools named in the README. */
  tech: string[]
  /** Set only when the README itself publishes a live app. */
  liveUrl?: string
  area: 'Data' | 'Cloud' | 'IT' | 'Design'
  /** Present for the UI/UX studies, in the order research → wireframes → decisions. */
  steps?: readonly StudyStep[]
}

/**
 * Shown in this order: data and cloud first, then IT, then design.
 * To add a project, copy a block. To hide one, delete its block.
 */
export const projects: Project[] = [
  {
    name: 'Event registration and ticketing',
    repo: 'event-ticketing-system',
    url: 'https://github.com/Ella-123-art/event-ticketing-system',
    problem:
      'Registration was a Microsoft Form and a spreadsheet. There was no live capacity, no confirmation email, no audit trail, and no way to look up one person’s registrations.',
    did: 'For the Azubi Africa AWS Cloud Engineering capstone I replaced that with a serverless REST API. Four Python Lambda functions register a participant, list events, look up registrations by email, and cancel one. DynamoDB holds events and registrations. A cancel is a status change to CANCELLED, not a deleted row. SNS sends the confirmation. GitHub Actions runs the tests, then deploys with AWS SAM through OIDC. The static page sits on S3 and CloudFront.',
    outcome:
      'The API is live. It can register someone, list events, fetch registrations by email, and cancel a registration. Unit tests mock DynamoDB and SNS with moto.',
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
    name: 'FX macro regression toolkit',
    repo: 'fx-macro-regression-toolkit',
    url: 'https://github.com/Ella-123-art/fx-macro-regression-toolkit',
    problem:
      'Coursework asked for regression diagnostics on daily foreign-exchange log-returns, with macroeconomic predictors, not a trading app.',
    did: 'I wrote a toolkit that checks heteroskedasticity and fits weighted least squares, then Huber and Bisquare robust regression, Lasso with cross-validation, and LOWESS.',
    outcome:
      'The notebook and scripts are in the repository. They are diagnostics for the course, not a forecast I would trade.',
    tech: ['Python', 'pandas', 'NumPy', 'statsmodels', 'scikit-learn'],
    area: 'Data',
  },
  {
    name: 'Kumasi job board',
    repo: 'drupal-kumasi-job-board',
    url: 'https://github.com/Ella-123-art/drupal-kumasi-job-board',
    problem:
      'I needed a Drupal 11 site with a real content model, not a theme dropped onto the default front page.',
    did: 'I built a custom theme, a Single-Directory Component card, a custom block plugin, and a Kumasi job board: Views filters plus an apply form. Docker runs it locally.',
    outcome: 'The theme, component, block, and job board are in the repository.',
    tech: ['Drupal 11', 'PHP', 'Twig', 'CSS', 'Docker'],
    area: 'IT',
  },
  {
    name: 'NetAcad Linux: navigating the filesystem',
    repo: 'netacad-linux-module-7',
    url: 'https://github.com/Ella-123-art/netacad-linux-module-7',
    problem:
      'Module 7 of the Cisco NetAcad Linux course is easier to forget than it is to click through. I wanted a record I could reread.',
    did: 'I wrote up the filesystem lab: the commands, screenshots, and a read-only replay script.',
    outcome: 'The write-up is public, so the lab is not trapped in a course portal.',
    tech: ['Linux', 'Shell'],
    area: 'IT',
  },
  {
    name: 'NetAcad Linux: command line and getting help',
    repo: '-netacad-linux-modules5-6',
    url: 'https://github.com/Ella-123-art/-netacad-linux-modules5-6',
    problem:
      'Modules 5 and 6 cover the command line and how to ask the system for help. I took them at Akwanya Hub and needed notes that still made sense a week later.',
    did: 'I wrote the command explanations and kept the terminal screenshots next to them.',
    outcome: 'The two modules share one repository, with the write-up beside the screenshots.',
    tech: ['Linux', 'Shell'],
    area: 'IT',
  },
  {
    name: 'Linux Essentials, modules 1–3',
    repo: 'linux-essentials-reflection',
    url: 'https://github.com/Ella-123-art/linux-essentials-reflection',
    problem:
      'The first three Linux Essentials modules are mostly definitions: what Linux is, open source, distributions, and the command line. I wanted them in my own words.',
    did: 'I wrote a short reflection after the labs at Akwanya Hub.',
    outcome: 'The reflection is the repository. It is notes, not a tool.',
    tech: ['Linux'],
    area: 'IT',
  },
  {
    name: 'Bolt Food checkout',
    repo: 'DTEN_BoltFoodUsabilityCaseStudy',
    url: 'https://github.com/Ella-123-art/DTEN_BoltFoodUsabilityCaseStudy',
    problem:
      'I could not tell, from the checkout itself, whether delivery was actually available, whether a payment error belonged on the menu, or whether a failed order had taken the money.',
    did: 'I placed a real Bolt Food order and evaluated the checkout with Nielsen’s ten heuristics, then redesigned the three screens that caused the most trouble.',
    outcome:
      'Six problems are scored in the repository, severity 2 to 4. The failure screen, which did not say whether the money was taken, is a 4. Three redesigned screens sit beside the original screenshots.',
    tech: ['UX research', 'Heuristic evaluation'],
    area: 'Design',
    steps: [
      {
        label: 'Research',
        text: 'I built a cart at Basilissa in Community 25: a spicy chicken order and a crispy chicken combo, then tried to check out. Delivery still looked tappable after a banner said it was unavailable. The same “no couriers” notice came back on the cart without a new action from me. A payment-authorisation error appeared while I was only scrolling the menu. The mobile-money PIN step opened on an unbranded page whose top-left mark was a check, in the spot every other screen uses for back. The processing state was a small mark on a blank screen. The order ended on “Something went wrong, please try again,” with no word on whether the money had been deducted.',
      },
      {
        label: 'Wireframes',
        text: 'I did not redraw the app. I redrew three frames, each paired with the screenshot it answers: delivery or pickup, the PIN step, and the payment failure. The before-and-after pairs are in the repository, with the eight evidence screenshots in order.',
      },
      {
        label: 'Decisions',
        text: 'Delivery is greyed out, the radio is replaced with a disabled marker, and the reason sits on the same row. Pickup is pre-selected, so the “no couriers” toast has no reason to return. The PIN step uses Bolt’s usual back arrow and a running timer, instead of a checkmark and a blank wait. The failure screen answers three questions: what failed, whether the money is safe, and what to do next. A second payment method is as easy to reach as “try again.”',
      },
    ],
  },
  {
    name: 'Coursework design system',
    repo: 'DTEN_CocaColaDesignSystem',
    url: 'https://github.com/Ella-123-art/DTEN_CocaColaDesignSystem',
    problem:
      'The brief was a small design system, not a poster. I needed tokens, a type scale, and components that could build a screen without one-off drawing.',
    did: 'I made a system inspired by Coca-Cola’s public red and a plain, energetic tone: a palette, an eight-step type scale, eight components, and two sample screens. It does not use the official logo, the brand typeface, or other proprietary assets.',
    outcome:
      'Home and Redeem a code are built only from those eight components. The palette and scale are documented in the repository, with a Canva sheet of the colours.',
    tech: ['HTML', 'CSS'],
    area: 'Design',
    steps: [
      {
        label: 'Research',
        text: 'I treated Coca-Cola as a public reference, not a client. I took the familiar red and the direct tone, and I left the script logo and the proprietary type alone. The note in the repository says the work is not affiliated with or endorsed by The Coca-Cola Company.',
      },
      {
        label: 'Wireframes',
        text: 'Palette first, then type, then components, then screens. Display runs from 40px to 18px in Poppins. Body, caption, and button labels are Inter, from 16px down to 12px. That pairing belongs to this coursework kit; it is not the type on this portfolio. The components are a primary button, a secondary button, an input, a product card, a badge, bottom navigation, a toggle, and a promo banner.',
      },
      {
        label: 'Decisions',
        text: 'Coke Red #DB0007 is the primary action. Pressed is #A6050B. Ink is #101010. Greys cover background (#F2F2F2), borders (#D6D6D6), and muted text (#9C9C9C). A red tint, #FDE8E9, marks focus. The two screens — Home, and Redeem a code — were not allowed any shape that was not already a component.',
      },
    ],
  },
]

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#story', label: 'Story' },
  { href: '#practice', label: 'Practice' },
  { href: '#experience', label: 'Work' },
  { href: '#study', label: 'Study' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
] as const
