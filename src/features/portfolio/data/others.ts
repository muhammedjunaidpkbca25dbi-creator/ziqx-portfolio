import type { PortfolioEntry } from '../types'
import cover from '../assets/mysukoon/cover.png'
import foundation from '../assets/mysukoon/screens/foundation.png'
import projects from '../assets/mysukoon/screens/projects.png'
import residentialCampus from '../assets/mysukoon/screens/residential-campus.png'
import aboutUs from '../assets/mysukoon/screens/about-us.png'
import vision2030 from '../assets/mysukoon/screens/vision-2030.png'
import buildSukoon from '../assets/mysukoon/screens/build-sukoon.png'
import teztCover from '../assets/tezt/cover.png'

/**
 * Entries can be listed on the grid without a page ("Coming soon") until their case studies exist.
 * To promote one: fill `caseStudy` and add assets when they are available.
 */
export const others: PortfolioEntry[] = [
 
  {
    slug: 'tezt',
    title: 'Tezt',
    tagline: 'Secure, scalable assessments from exam creation to evaluation.',
    type: 'product',
    industry: ['Education Technology', 'Assessment Technology'],
    capabilities: ['Web', 'API & Integrations', 'UI/UX'],
    accent: '#6558d9',
    liveUrl: 'https://tezt.cc',
    cover: {
      src: teztCover,
      alt: 'Tezt assessment mark on a blue cover',
    },
    caseStudy: {
      overview: [
        'Tezt is an online examination and assessment platform designed for educational institutions, recruiters and organisations. It provides tools to create assessments, manage candidates, conduct examinations and evaluate performance through a centralised system.',
        'The platform supports secure, scalable and automated technical testing for assessment teams that need reliable control over integrity and performance.',
      ],
      challenge:
        'Traditional examination processes require considerable manual effort in question preparation, candidate management, examination monitoring and evaluation. Organisations also need better control over assessment integrity and candidate performance.',
      unify: {
        chips: ['Question preparation', 'Candidate management', 'Live monitoring', 'Evaluation'],
        caption: 'One assessment workflow, from exam design to reviewed results.',
        ariaLabel: 'Question preparation, candidate management, live monitoring and evaluation working as one assessment workflow',
      },
      delivered: [
        {
          id: 'assessment-setup',
          title: 'Assessment setup',
          items: [
            'Centralised organisation management',
            'Examination creation and configuration',
            'Candidate invitation and management',
          ],
        },
        {
          id: 'question-workflow',
          title: 'Question workflow',
          items: [
            'MCQ and multiple-selection question formats',
            'Text analysis and file-upload question formats',
            'Examination workflow design',
          ],
        },
        {
          id: 'integrity-results',
          title: 'Integrity and results',
          items: [
            'Examination monitoring and activity logs',
            'Tab-switch detection',
            'Automated evaluation for objective questions',
            'Results and assessment management',
            'API-based integration capabilities',
          ],
        },
      ],
      screens: [],
      faq: [
        {
          q: 'Who is Tezt for?',
          a: 'Tezt is designed for educational institutions, recruiters and organisations that need to run and evaluate online assessments.',
        },
        {
          q: 'Which question types are supported?',
          a: 'The platform supports MCQ, multiple selection, text analysis and file-upload question formats.',
        },
        {
          q: 'How does Tezt support assessment integrity?',
          a: 'Examination monitoring, tab-switch detection and activity logs give organisations better control over exam integrity and candidate activity.',
        },
        {
          q: 'Can objective questions be evaluated automatically?',
          a: 'Yes. Automated evaluation is provided for objective questions, alongside results and assessment management.',
        },
      ],
      services: [
        'Web application development',
        'Assessment management system',
        'Examination workflow design',
        'API development and integration',
        'UI/UX design',
        'Automated evaluation',
      ],
    },
  },
  {
    slug: 'libstackz',
    title: 'Libstackz',
    tagline: 'Run a library from catalogue to circulation, in one platform.',
    type: 'product',
    industry: ['Library Management Technology'],
    capabilities: ['Web', 'Mobile', 'Cloud & Infra', 'UI/UX'],
    liveUrl: 'https://libstackz.com',
  },
  {
    slug: 'mysukoon',
    title: 'MySukoon',
    tagline: 'A digital platform expanding access to education and empowering underserved communities.',
    type: 'client',
    industry: ['Education', 'Non-profit', 'Community Development'],
    capabilities: ['Web', 'Brand Communication', 'UI/UX'],
    accent: '#6fae18',
    liveUrl: 'https://mysukoon.in',
    cover: {
      src: cover,
      alt: 'Sukoon logo on a teal-to-blue gradient',
    },
    caseStudy: {
      overview: [
        'MySukoon is the digital platform of Sukoon Edu Foundation, a non-profit organisation working to expand access to education and empower underserved communities.',
        "The website presents the foundation's educational initiatives, institutional vision, programmes and opportunities for public participation and support.",
      ],
      challenge:
        'Sukoon Edu Foundation needed a digital presence that could communicate its mission, showcase educational initiatives, share its vision and give visitors clear ways to engage with and support its work.',
      delivered: [
        {
          id: 'foundation-presence',
          title: 'Foundation presence',
          items: [
            'Institutional website design and development',
            'Foundation profile and information architecture',
            'Vision and mission communication',
          ],
        },
        {
          id: 'initiative-storytelling',
          title: 'Initiative storytelling',
          items: [
            'Presentation of educational initiatives',
            'Programme and project pages',
            'Content structuring',
          ],
        },
        {
          id: 'community-engagement',
          title: 'Community engagement',
          items: [
            'Donation-oriented engagement',
            'Contact and enquiry information',
            'Responsive website experience',
          ],
        },
      ],
      screensLayout: 'reel',
      screens: [
        {
          id: 'foundation',
          label: 'Foundation',
          media: {
            src: foundation,
            alt: 'MySukoon foundation introduction page',
          },
          caption: 'A clear foundation introduction that connects Sukoon’s mission with an invitation to help.',
        },
        {
          id: 'projects',
          label: 'Our Projects',
          media: {
            src: projects,
            alt: 'MySukoon projects overview with four initiative cards',
          },
          caption: 'A single view of the foundation’s Residential Campus, Village School, Learning Centres and Sukoon Milan initiatives.',
        },
        {
          id: 'residential-campus',
          label: 'Residential Campus',
          media: {
            src: residentialCampus,
            alt: 'MySukoon Residential Campus page',
          },
          caption: 'The Residential Campus page introduces the school experience, learning environment and core educational priorities.',
        },
        {
          id: 'about-us',
          label: 'About Us',
          media: {
            src: aboutUs,
            alt: 'MySukoon About Us page',
          },
          caption: 'An about page that puts Sukoon’s inclusive education mission alongside real moments of learning.',
        },
        {
          id: 'vision-2030',
          label: 'Vision 2030',
          media: {
            src: vision2030,
            alt: 'MySukoon Vision 2030 page with reach statistics',
          },
          caption: 'Vision 2030 combines the foundation’s rural education ambition with a succinct view of its programme reach.',
        },
        {
          id: 'build-sukoon',
          label: 'Build Sukoon',
          media: {
            src: buildSukoon,
            alt: 'MySukoon donation options page',
          },
          caption: 'A structured support page gives visitors clear ways to contribute, from meals and uniforms to classrooms and IT labs.',
        },
      ],
      services: [
        'Website design and development',
        'Brand communication',
        'UI/UX design',
        'Content structuring',
        'Responsive web development',
      ],
    },
  },
]
