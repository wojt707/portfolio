import { GitHubIcon, LinkedInIcon } from '@/components/icons'

export const RESUME_DATA = {
  name: 'Wojciech Dolibóg',
  initials: 'WD',
  location: 'Katowice, Poland, CET',
  locationLink: 'https://www.google.com/maps/place/Katowice',
  about: 'Full-Stack Software Developer · MSc in Data Science',
  summary: (
    <>
      Full-stack software developer with an MSc in Data Science (conducted in
      English), building reliable web applications and AI-powered systems across
      both greenfield products and mature enterprise platforms. Experienced
      working end-to-end in distributed international Agile teams, from API and
      database design through frontend dashboards, cloud deployments, and CI/CD.
      Focused on clean architecture, maintainable code, and solving practical
      engineering problems.
    </>
  ),
  avatarUrl: 'https://avatars.githubusercontent.com/u/52101387?v=4',
  personalWebsiteUrl: '',
  pdfName: 'wojciech_dolibog_resume.pdf',
  contact: {
    email: 'dolibog.wojtek@gmail.com',
    tel: '+48534336807',
    social: [
      {
        name: 'GitHub',
        url: 'https://github.com/wojt707',
        icon: GitHubIcon,
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/wdolibog/',
        icon: LinkedInIcon,
      },
    ],
  },
  education: [
    {
      school: 'Silesian University of Technology',
      location: 'Gliwice, Poland, CET',
      locationLink: 'https://www.google.com/maps/place/Gliwice',
      link: 'https://www.polsl.pl',
      degree: 'Master of Science in Data Science (conducted in English)',
      thesis:
        'Thesis: "Comparative Analysis of Deep Learning Methods for Symbolic Music Generation"',
      start: '2025',
      monthStart: 'Feb',
      end: '2026',
      monthEnd: 'Nov',
    },
    {
      school: 'University of Porto',
      location: 'Porto, Portugal, WET',
      locationLink: 'https://www.google.com/maps/place/Porto',
      link: 'https://www.up.pt/portal/en/',
      degree:
        'International mobility program, Data Science',
      start: '2025',
      monthStart: 'Sep',
      end: '2026',
      monthEnd: 'Feb',
    },
    {
      school: 'Silesian University of Technology',
      location: 'Gliwice, Poland, CET',
      locationLink: 'https://www.google.com/maps/place/Gliwice',
      link: 'https://www.polsl.pl',
      degree: 'Bachelor of Science in Informatics (conducted in English)',
      thesis: 'Thesis: "Music Composition with AI" (MIDI Forge)',
      start: '2021',
      monthStart: 'Oct',
      end: '2025',
      monthEnd: 'Feb',
    },
  ],
  work: [
    {
      company: 'EY GDS',
      location: 'Katowice, Poland, CET',
      locationLink: 'https://www.google.pl/maps/place/Katowice',
      link: 'https://www.ey.com/en_gl',
      type: 'Hybrid',
      badges: [
        'React',
        'TypeScript',
        'Python',
        'FastAPI',
        'PostgreSQL',
        'Azure',
        'Docker',
        'Kubernetes',
      ],
      title: 'Software Developer',
      start: '2025',
      monthStart: 'May',
      end: '',
      monthEnd: '',
      description: (
        <>
          <ul className="list-inside list-disc text-justify space-y-1">
            <li>
              Built frontend dashboards and backend services across greenfield
              client applications — including an LLM-powered document extraction
              platform (React, TypeScript, FastAPI, PostgreSQL, Redis, Azure
              Blob Storage) and a document risk assessment system — leveraging
              Azure OpenAI, RAG, and OCR pipelines.
            </li>
            <li>
              Contributed to a mature (10+ year) enterprise manufacturing
              improvement platform, executing OData migrations, refactoring
              legacy frontend code to newer React versions, and resolving
              security vulnerabilities.
            </li>
            <li>
              Designed REST API endpoints and PostgreSQL schemas, implemented
              SSO (Azure AD) and JWT authentication, wrote Pytest unit tests,
              and authored GitHub Actions CI/CD workflows deploying to Microsoft
              Azure alongside Docker and Kubernetes.
            </li>
            <li>
              Collaborated in distributed international Agile teams (2-week
              sprints), mentored 2 interns, conducted code reviews, and
              participated in technical investigations and sprint planning in
              Azure DevOps.
            </li>
          </ul>
        </>
      ),
    },
    {
      company: 'Fagor Arrasate',
      location: 'Lawrenceburg, TN, US, CST',
      locationLink:
        'https://www.google.pl/maps/place/Lawrenceburg,+Tennessee,+Stany+Zjednoczone',
      link: 'https://fagorarrasate.com',
      type: 'On-site',
      badges: ['SCADA', 'Siemens TIA Portal', 'Beckhoff TwinCAT'],
      title: 'Automation Engineer',
      start: '2024',
      monthStart: 'Jul',
      end: '2024',
      monthEnd: 'Sep',
      description: (
        <>
          <ul className="list-inside list-disc text-justify space-y-1">
            <li>
              Installed and commissioned control systems on-site at a customer
              manufacturing facility, working directly with English-speaking
              clients on the factory floor under time pressure.
            </li>
            <li>
              Programmed PLCs, HMIs, and SCADA systems, supporting customers
              on-site and upgrading production solutions.
            </li>
          </ul>
        </>
      ),
    },
    {
      company: 'O&S Computer-Soft',
      location: 'Radzionków, Poland, CET',
      locationLink: 'https://www.google.com/maps/place/Radzionków',
      link: 'https://oands.com.pl',
      type: 'On-site',
      badges: ['Java', 'Spring Boot', 'MySQL', 'Angular', 'TypeScript'],
      title: 'Software Developer',
      start: '2023',
      monthStart: 'Jul',
      end: '2023',
      monthEnd: 'Jul',
      description: (
        <>
          <ul className="list-inside list-disc text-justify space-y-1">
            <li>
              Built core modules of an ERP web system using Java (Spring Boot),
              Angular, and MySQL.
            </li>
            <li>
              Collaborated in an agile team to deliver stable, maintainable
              software through iterative improvements.
            </li>
          </ul>
        </>
      ),
    },
    {
      company: 'Queris',
      location: 'Piekary Śląskie, Poland, CET',
      locationLink: 'https://www.google.com/maps/place/Piekary+Śląskie',
      link: 'https://queris.pl',
      type: 'On-site',
      badges: ['Angular', 'TypeScript', 'CSS', 'HTML'],
      title: 'Frontend Developer',
      start: '2019',
      monthStart: 'Jul',
      end: '2019',
      monthEnd: 'Aug',
      description: (
        <>
          <ul className="list-inside list-disc text-justify space-y-1">
            <li>
              Developed a production optimization web dashboard using Angular,
              TypeScript, HTML, and CSS, aimed at improving efficiency of
              manufacturing processes.
            </li>
            <li>
              Participated in code reviews, contributing to overall code quality
              and maintainability.
            </li>
          </ul>
        </>
      ),
    },
  ],
  skills: [
    'Python (FastAPI, Flask, SQLAlchemy, Pydantic, asyncio)',
    'React / Vite / TypeScript',
    'TanStack Query / Zustand / Zod / shadcn/ui',
    'Angular / TailwindCSS / HTML / CSS',
    'PostgreSQL / MySQL / Redis / SQL',
    'REST APIs / OData / SSO (Azure AD) / JWT',
    'PyTorch / Scikit-learn / NumPy / Pandas',
    'Deep Learning (Transformers, LLMs, LSTM)',
    'Microsoft Azure (App Service, Static Web Apps, Blob Storage)',
    'Docker / Kubernetes',
    'GitHub Actions (CI/CD) / Linux / Bash',
    'Unit Testing (Pytest)',
    'Java (Spring Boot)',
    'Clean Architecture / Design Patterns',
    'Agile (Scrum) / Azure DevOps / GitHub Copilot',
  ],
  projects: [
    {
      title: 'Symbolic Music Generation (MSc Thesis)',
      techStack: [
        'Python',
        'PyTorch',
        'Transformers',
        'LLaMA 3.2',
        'Moonbeam',
        'RoBERTa',
        'PLGrid HPC',
      ],
      description:
        'Comparative study of four deep learning paradigms (RNN, Transformer, crossmodal-adapted LLM, and native MIDI foundation model) on solo piano and multi-instrument GigaMIDI data. Designed an artist-disjoint partitioning pipeline to prevent data leakage and evaluated steerability and novelty via musicological descriptors, memorization tests, and a neural reverse classifier — showing pre-trained LLM attention transfers effectively to symbolic music.',
      link: {
        href: 'https://github.com/wojt707/music_gen',
      },
    },
    {
      title: 'Music DSL',
      techStack: ['Java', 'Gradle', 'DSL Design', 'JSON / YAML / XML', 'MIDI'],
      description:
        'Multi-format external DSL (JSON, YAML, XML, plain text) and fluent Java internal DSL with an immutable domain model, validation engine, and MIDI playback supporting up to 16 tracks, chords, key signatures, and time signatures.',
    },
    {
      title: 'MIDI Forge (BSc Thesis)',
      techStack: [
        'React',
        'TypeScript',
        'TailwindCSS',
        'shadcn/ui',
        'Python',
        'PyTorch',
        'Flask',
      ],
      description:
        "Bachelor's thesis web application for AI-powered piano music generation. Uses a custom-trained LSTM model to generate MIDI compositions based on user-specified genre, tempo, length, and randomness.",
      link: {
        href: 'https://midiforge.onrender.com',
      },
    },
    {
      title: 'Clinic Management',
      techStack: [
        'React',
        'TypeScript',
        'TailwindCSS',
        'shadcn/ui',
        'Java',
        'JWT',
      ],
      description:
        'Role-based clinic management web app with authentication and dynamic UI across five user roles (receptionist, doctor, lab assistant, lab supervisor, admin), covering patient registration, visit scheduling, physical examinations, and lab test processing.',
      link: {
        href: 'https://github.com/allmindproject',
      },
    },
    {
      title: 'Driver in the Loop',
      techStack: ['Python', 'ROS', 'Raspberry Pi', 'Carla Simulator', 'Ubuntu'],
      description:
        'Vehicle motion simulation system linking a physical test stand with a virtual environment. Uses Carla Simulator to capture vehicle dynamics and control a scaled model via servos and DC motors for real-time driver interaction.',
      link: {
        href: 'https://github.com/Kakub02/PBL_DriverInTheLoop',
      },
    },
    {
      title: 'Bipedal Walker TD3',
      techStack: ['Python', 'PyTorch', 'Gymnasium', 'TD3'],
      description:
        'Reinforcement learning project training a Bipedal Walker agent using Twin Delayed DDPG (TD3) in Gymnasium to improve stability and motion.',
      link: {
        href: 'https://github.com/wojt707/bipedal-walker-td3',
      },
    },
    {
      title: 'Escape the Maze',
      techStack: ['C++', 'SFML', 'Finite State Machine'],
      description:
        'Maze escape game built with C++ and SFML using a finite state machine for game logic across progressively larger levels.',
      link: {
        href: 'https://github.com/wojt707/maze',
      },
    },
  ],
} as const
