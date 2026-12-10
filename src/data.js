export const NAV = [
  ['Services', 'services'],
  ['About', 'about'],
  ['Portfolio', 'portfolio'],
  ['Process', 'process'],
  ['Testimonials', 'testimonials'],
  ['Contact', 'contact'],
]

export const HOT = [
  { icon: 'Zap', title: 'Web Automation', text: 'Automate lead capture, data scraping, form filling and multi-step web workflows so your team never touches a repetitive click again.', tag: '10x faster than manual work' },
  { icon: 'MessageCircle', title: 'WhatsApp Automation', text: 'Automated WhatsApp flows for lead qualification, order updates, customer support and campaigns, with full CRM integration.', tag: '24/7 instant replies' },
  { icon: 'Phone', title: 'AI Voice Receptionist', text: 'A human-sounding receptionist that answers calls, books meetings and qualifies leads, day or night.', tag: 'Never miss another lead' },
  { icon: 'Search', title: 'AEO and GEO Optimization', text: 'Get your brand cited by ChatGPT, Claude, Gemini and Perplexity, not only ranked on Google.', tag: 'Own the AI answer layer' },
]

export const SERVICES = [
  { icon: 'Bot', title: 'AI Agents and Assistants', text: 'Custom agents that handle support, lead qualification and complex workflows on their own.' },
  { icon: 'Workflow', title: 'Business Automation', text: 'End-to-end workflow automation that removes repetitive tasks and saves hundreds of hours a month.' },
  { icon: 'LayoutDashboard', title: 'CRM and Transaction Systems', text: 'Pipelines, client records, deals and reporting shaped around how your team works.' },
  { icon: 'Globe', title: 'Web Development', text: 'High-performance websites and web apps built with modern frameworks that turn visitors into clients.' },
  { icon: 'Smartphone', title: 'Mobile App Development', text: 'Native and cross-platform apps for iOS and Android with a smooth user experience.' },
  { icon: 'ShoppingCart', title: 'E-commerce Solutions', text: 'Online stores engineered for conversion, fast load times and seamless checkout.' },
  { icon: 'Cloud', title: 'Cloud and DevOps', text: 'Serverless APIs, databases, CI/CD pipelines and zero-downtime deployments on AWS and Azure.' },
  { icon: 'PenTool', title: 'UI/UX Design', text: 'Conversion-focused interfaces designed to engage users and drive measurable results.' },
  { icon: 'Megaphone', title: 'Social Media Marketing', text: 'Strategy, content and growth campaigns across the major platforms.' },
]

export const TECH = ['React', 'Next.js', 'React Native', 'Node.js', 'Python', 'PostgreSQL', 'DynamoDB', 'AWS', 'Microsoft Azure', 'OpenAI', 'Claude API', 'LangChain', 'n8n', 'TensorFlow']

export const FILTERS = ['All', 'AI', 'Automation', 'Web and apps', 'E-commerce', 'Cloud and data', 'Community']

export const PROJECTS = [
  { tag: 'Real estate · Chicago, USA', title: 'TKG CRM: client and transaction management', abbr: 'TKG', text: 'A complete custom CRM for The Kohler Group, built to replace manual processes: client records, deals and transaction management in one place. Includes the TKG Property Suite, a subscription ticket system US property owners use for monitoring, maintenance requests and tenant communication.', stack: ['React', 'Node.js', 'PostgreSQL', 'DynamoDB', 'AWS'], links: [['https://tkgcrm.com', 'https://tkgcrm.com']], cats: ['Web and apps', 'Cloud and data'], hue: 'violet' },
  { tag: 'Real estate · Chicago, USA', title: 'Sales-RE: TKG company website', abbr: 'RE', text: 'The company website for TKG, a Chicago real estate business, designed and built to present its services online and sit alongside its CRM.', stack: ['Web development', 'UI design'], links: [['https://sales-re.com', 'https://sales-re.com']], cats: ['Web and apps'], hue: 'blue' },
  { tag: 'E-commerce · Malta', title: '6th-Space online store', text: 'A full-stack online store for a Malta-based company: storefront, customer accounts and the backend that runs it, built for the European market.', stack: ['Storefront', 'Accounts', 'Backend'], links: [['https://6th-space.com', 'https://6th-space.com']], cats: ['E-commerce', 'Web and apps'], hue: 'amber' },
  { tag: 'AI · B2B sales', title: 'LeadFlow AI', text: 'An AI lead generation and nurturing system for a B2B sales agency. It qualifies inbound leads in conversation, books discovery calls and sends personalised follow-ups.', stack: ['OpenAI API', 'LangChain', 'Node.js'], links: [], cats: ['AI', 'Automation'], hue: 'blue' },
  { tag: 'Automation · E-commerce', title: 'OptiOps Automation', text: 'A process automation suite for a mid-sized e-commerce company: orders, inventory alerts, supplier emails, refunds and weekly reports. Cut manual admin by over 80%, saving 200+ hours a month.', stack: ['n8n', 'Python', 'OpenAI API'], links: [], cats: ['Automation', 'AI'], hue: 'teal' },
  { tag: 'AI product · Fitness', title: 'VorexFit AI', text: 'Our own AI exercise coach, offered by subscription to gyms. It gives real-time form correction for yoga, boxing, push-ups, pull-ups and squats.', stack: ['Python', 'TensorFlow', 'React Native'], links: [], cats: ['AI', 'Web and apps'], hue: 'pink' },
  { tag: 'Data and analytics · USA', title: 'Oracle Cloud to Power BI for ScrapWare', abbr: 'OR', text: 'For ScrapWare Corporation, a US company: opened secure access to its Oracle 19c database in Oracle Cloud with a VPN-restricted ingress rule on the Security List, connected the database to Microsoft Power BI, and enabled read-only access to its tables for reporting.', stack: ['Oracle Cloud', 'Oracle 19c', 'Power BI', 'VPN'], links: [], cats: ['Cloud and data'], hue: 'amber' },
  { tag: 'Community · Non-profit', title: 'Girls for Change', abbr: 'GC', text: 'A website for a youth-led initiative that empowers girls and young women through education, awareness and community service. Includes its menstrual health education programme, a team and partners section, donations and an AI assistant that answers questions on menstrual health.', stack: ['Web app', 'AI assistant', 'Vercel'], links: [['https://girlsforchange.vercel.app/', 'https://girlsforchange.vercel.app/']], cats: ['Community', 'Web and apps', 'AI'], hue: 'pink' },
  { tag: 'Community · Non-profit', title: 'Financial Youth Club', abbr: 'FY', text: 'A website for a global, hybrid non-profit working to narrow the wealth gap for the next generation through youth-led financial education, mentorship and community outreach.', stack: ['Web app', 'Vercel'], links: [['https://financialyouthclub-dun.vercel.app/', 'https://financialyouthclub-dun.vercel.app/']], cats: ['Community', 'Web and apps'], hue: 'teal' },
  { tag: 'E-commerce · Pakistan', title: 'Ash Vapers store and POS', abbr: 'AV', text: 'An online store with a complete point-of-sale system built alongside it, connected to WhatsApp and other integrations so orders, sales and customer messages run from one setup.', stack: ['Storefront', 'POS', 'WhatsApp'], links: [['https://www.ashvapers.store/', 'https://www.ashvapers.store/']], cats: ['E-commerce', 'Automation', 'Web and apps'], hue: 'amber' },
]

export const STEPS = [
  ['Discovery', 'We understand your vision, users and data before any code is written.'],
  ['Planning', 'Architecture and a technical roadmap with clear milestones.'],
  ['Design', 'UI/UX prototyping and iteration until it feels right.'],
  ['Development', 'Agile sprints with continuous delivery and working releases.'],
  ['Testing', 'Rigorous QA and performance testing.'],
  ['Deployment', 'Launch with a zero-downtime strategy on AWS or Azure.'],
  ['Maintenance', 'Ongoing support, documentation and optimization.'],
]

export const TESTIMONIALS = [
  { name: 'Lisa Singer', role: 'Founder, IndTimes.news', featured: true, quote: 'Vorexcore has been an absolute pleasure to work with. Skilled, fast and detail-oriented, with clean, well-structured code and clear, quick communication. They are proactive, often suggesting improvements I had not thought of, and have exceeded expectations at every milestone over several months. Highly recommended, and I will definitely work with them on future phases, including the mobile app.' },
  { name: 'Joe Floam', role: 'ScrapWare Corporation, United States', stars: 5, quote: 'Excellent freelancer and a pleasure to work with.', note: 'Oracle Cloud to Power BI project (Upwork)' },
  { name: 'Kamran Rauf', role: '6th Space', quote: 'Excellent services, highly recommended.' },
  { name: 'Ali', role: 'TKG', quote: 'Vorexcore handled everything, from backend to frontend and beyond.' },
  { name: 'Hooriya', role: 'Girls for Change', quote: 'It was great working with the Vorexcore team.', note: 'Community website' },
  { name: 'Adan', role: 'Financial Youth Club', stars: 5, quote: 'Highly satisfied with the work.', note: 'Community website' },
  { name: 'Khwaja Taimoor', role: 'Ash Vapers', quote: 'Highly recommended.', note: 'Online store and POS system' },
]

export const VOTE_TABS = ['Your ballot', 'Compare', 'Live results']
export const VOTE_RACES = [['U.S. Senate', 'Federal'], ['Governor', 'Statewide'], ['U.S. House', 'Federal'], ['State Senate', 'Legislature'], ['State House', 'Legislature'], ['School board', 'Local'], ['Ballot measure', 'Yes / No']]
export const VOTE_STEPS = [
  ['Enter your address', 'The guide finds your congressional, state senate and state house districts automatically.'],
  ['See your ballot', 'Every race you vote on, from federal to boards and ballot measures, and nothing you will not.'],
  ['Compare and decide', 'Candidates side by side on the issues their office handles, with a source for every answer.'],
]
export const VOTE_FEATURES = ['Side-by-side comparison from candidates\' own words', 'Ask the assistant, answered only from verified data', 'Live election results on election night', 'Every party on equal footing, ballot measures explained', 'Manager portal with Excel exports', 'Pages for every state, readable by search and AI']

export const CLOUDS = [
  { name: 'Amazon Web Services', short: 'AWS', text: 'Our main platform. Serverless backends, databases, storage and hosting for production apps.', tags: ['Lambda', 'API Gateway', 'EC2', 'RDS', 'DynamoDB', 'S3', 'Amplify', 'Redshift'] },
  { name: 'Microsoft Azure', short: 'Azure', text: 'Hosting, databases and delivery pipelines for teams that already work in the Microsoft ecosystem.', tags: ['App hosting', 'Databases', 'CI/CD'] },
  { name: 'Oracle Cloud', short: 'OCI', text: 'Database infrastructure set up and connected to Power BI for business reporting.', tags: ['Oracle databases', 'Power BI'] },
  { name: 'Vercel', short: 'Vercel', text: 'Fast global hosting and deployments for modern web apps and websites.', tags: ['Next.js', 'React', 'Edge hosting'] },
]
export const DATA_WORK = [
  ['Database', 'Databases that fit the job', 'PostgreSQL for relational data and DynamoDB for fast, serverless scale.'],
  ['ArrowRightLeft', 'Migrations to managed services', 'Move databases to managed cloud services with planning, testing and little to no downtime.'],
  ['BarChart3', 'Warehousing and reporting', 'Warehouse-backed reporting with Redshift and live dashboards in Power BI.'],
  ['ShieldCheck', 'Security and backup', 'Access controls, encrypted storage, automated backups and monitoring.'],
  ['LifeBuoy', 'Documented recovery', 'Written runbooks so your team knows exactly how to restore if something goes wrong.'],
  ['Rocket', 'Pipelines and deployment', 'CI/CD pipelines and zero-downtime releases, so shipping is routine.'],
]
