/* ==========================================================
   THE THREE CAREER LENSES — copy, capabilities, proof, models.
   `metrics` ids refer to SITE.METRICS. `story` ids refer to SITE.CAREER.
   ========================================================== */
window.SITE = window.SITE || {};

SITE.BUILD_WALL = [
  'companies', 'operating models', 'People functions', 'teams', 'systems', 'dashboards',
  'processes', 'brands', 'presentations', 'technology workflows', 'programs', 'infrastructure'
];

SITE.LENSES = {
  ops: {
    card: { keywords: 'Operations • P&L • Growth • Execution', blurb: 'I build the operating infrastructure that turns strategy into scalable execution.', cta: 'EXPLORE OPERATIONS →' },
    workFilter: 'ops',
    id: 'ops', num: '01',
    does: [['Business & Operations', 'Operational assessments, process improvement, workflows, SOPs, dashboards, automation, systems, accountability and scaling.'], ['Business Strategy', 'Strategic planning, executive support, organizational design, financial and operational analysis, and decision support.'], ['Startups & Growth', '0-to-1 business builds, launch planning, operating models, market positioning, implementation and go-to-market support.']],
    title: 'Build & Scale the Business', sub: 'Executive Operations',
    short: 'Operations',
    positioning: 'I turn strategy into an operating business.',
    intro: 'Strategy is cheap until someone owns the P&L, the vendors, the systems and the Monday meeting. I build the structure that makes a plan run without heroics.',
    heroLine: 'Operating models, P&L discipline and multi-site growth: the structure that lets a plan actually run.',
    ctaWork: 'Explore the operations work',
    ctaTalk: 'Looking for an operations leader? Let’s talk.',
    resumeKey: 'coo', resumeLabel: 'Download the COO resume',
    capabilities: ['P&L leadership', 'Business operations', 'Operating model design', 'Strategic planning', 'Business transformation', 'Growth strategy', 'Multi-site operations', '0-to-1 startups', 'Organizational scaling', 'Financial modeling', 'Budgeting', 'Forecasting', 'Profitability analysis', 'KPI dashboards', 'Executive reporting', 'Operating cadence', 'Leadership accountability', 'Vendor management', 'Systems implementation', 'ERP migration', 'Capacity planning', 'Workforce planning', 'Process redesign', 'Cross-functional execution', 'Client / patient operations', 'Revenue cycle', 'Billing', 'New-site launch', 'Project delivery', 'Integration', 'M&A transition', 'Offshore teams', 'AI + automation', 'Technology implementation'],
    proof: [
      { name: 'The Wave International', story: 'wave' }, { name: 'SEC Global', story: 'sec' },
      { name: 'Spiro Senior', story: 'spiro' }, { name: 'Coca-Cola', story: 'coke' },
      { name: 'Synergy Medical Centers', story: 'synergy' }
    ],
    metrics: ['growth', 'opex', 'revlift', 'locations', 'workforce', 'projects', 'timelines', 'payroll', 'launches'],
    framework: ['Diagnose', 'Design', 'Systemize', 'Automate', 'Measure', 'Scale'],
    frameworkNote: ['Go to the work. Find the real constraint, not the loudest one.', 'Define ownership, decision rights and the target model.', 'Write the SOP and playbook that survive personnel changes.', 'Remove manual work with systems, integrations and AI, reviewed by people.', 'KPI dashboards and an operating cadence leaders actually use.', 'Replicate what works at the next site, market or team.'],
    quote: 'The goal is not a better workaround. It is a better operating model.',
    roles: ['Chief Operating Officer', 'VP Operations', 'Healthcare COO', 'Chief of Staff', 'Head of Business Operations'],
    startHere: ['operating-dashboard', 'scaling-case-study', 'wave-site-launch-playbook']
  },
  people: {
    card: { keywords: 'HR • Talent • Culture • Organizational Design', blurb: 'I create the people systems, structures, and leadership practices organizations need to grow.', cta: 'EXPLORE PEOPLE LEADERSHIP →' },
    workFilter: 'people',
    id: 'people', num: '02',
    does: [['Workforce strategy', 'Headcount, capacity and hiring plans tied to where the business is going.'], ['Organizational structure', 'Org design, roles, decision rights and the HR operating model.'], ['HR infrastructure', 'HRIS, payroll, benefits, compliance, policies and SOPs that hold up.'], ['Employee processes + people systems', 'Onboarding, performance, pay, ER and the systems that run them.']],
    title: 'Build High-Performing Teams', sub: 'People + Organization',
    short: 'People',
    positioning: 'I build People systems that scale with the business.',
    intro: 'Hiring, pay, compliance, culture and leadership should hold up when the company doubles. I build the structure first, then make it feel human.',
    heroLine: 'HR from zero, People systems that scale and teams that stay: structure without bureaucracy.',
    ctaWork: 'Explore the people-leadership work',
    ctaTalk: 'Looking for a People leader? Let’s talk.',
    resumeKey: 'hr', resumeLabel: 'Download the People + HR resume',
    capabilities: ['People strategy', 'HR operations', 'HR business partnership', 'Workforce planning', 'Headcount planning', 'Org design', 'Talent acquisition', 'Recruiting', 'Onboarding', 'Employee relations', 'Performance management', 'Compensation', 'Total rewards', 'Benefits', 'Payroll', '401(k)', 'Succession planning', '9-box calibration', 'HiPo programs', 'Leadership development', 'Engagement', 'Culture', 'People analytics', 'HRIS', 'HR automation', 'Immigration', 'Multi-state compliance', 'PEO / EOR', 'Change management', 'Executive coaching', 'Manager development', 'Site-launch workforce planning'],
    proof: [
      { name: 'The Wave International', story: 'wave' }, { name: 'SEC Global', story: 'sec' },
      { name: 'Synergy Medical Centers', story: 'synergy' }, { name: 'Collabera Solutions', story: 'collabera' },
      { name: 'Mission Critical Technologies', story: 'mct' }, { name: 'Coca-Cola', story: 'coke' },
      { name: 'Spiro Senior', story: 'spiro' }
    ],
    metrics: ['years', 'workforce', 'india', 'employees450', 'turnover', 'comp', 'hris', 'launchesPeople', 'integration'],
    framework: ['Strategy', 'Structure', 'Talent', 'Rewards', 'Culture', 'Measure'],
    frameworkNote: ['Tie the People plan to where the business is going.', 'Org design, roles, decision rights and the HR operating model.', 'Recruit, onboard and develop for the plan, not the last one.', 'Pay, benefits and total rewards that are fair and defensible.', 'Manager habits and rituals that make the culture real.', 'People analytics that show what is working and what isn’t.'],
    quote: 'Build the structure first. Then make it feel human.',
    roles: ['VP People / CHRO', 'Chief People Officer', 'Head of People Operations', 'People Ops builder (0-to-1)', 'Healthcare HR executive'],
    startHere: ['hris-implementation-plan', 'ca-hr-90-day-roadmap', 'onboarding-kit']
  },
  transform: {
    card: { keywords: 'Process • Technology • Integration • Optimization', blurb: 'I find what is slowing the organization down, redesign it, and build systems that perform.', cta: 'EXPLORE TRANSFORMATION →' },
    workFilter: 'transform',
    id: 'transform', num: '03',
    does: [['Process + workflow redesign', 'Operational assessments, workflow mapping, SOPs, escalation paths and accountability, rebuilt so the work runs without heroics.'], ['Technology implementation', 'ERP, HRIS, EHR, CRM and payroll implementations and migrations, from selection and data cleanup to go-live and training.'], ['Integration', 'Acquisitions, new sites, offshore teams and cross-functional workstreams brought into one operating model.'], ['Automation + AI', 'Reporting, onboarding and approval workflows automated, and AI-assisted work with a person reviewing every output.']],
    title: 'Make the Business Work Better', sub: 'Systems + Transformation',
    short: 'Systems',
    positioning: 'I find what is slowing the organization down, redesign it, and build systems that perform.',
    intro: 'Growth exposes every manual workaround. I trace the constraint to its source, redesign the process, implement the technology and make the change stick.',
    heroLine: 'Process redesign, technology implementation and integration: systems that perform as the organization grows.',
    ctaWork: 'Explore the transformation work',
    ctaTalk: 'Looking for a transformation leader? Let’s talk.',
    resumeKey: 'businessOps', resumeLabel: 'Download the Business Operations resume',
    capabilities: ['Process redesign', 'Workflow design', 'SOP libraries', 'Operational assessments', 'ERP migration', 'HRIS implementation', 'EHR / EMR systems', 'CRM configuration', 'Payroll systems', 'Data migration', 'Systems implementation', 'Technology implementation', 'Vendor management', 'Integration', 'M&A transition', 'Offshore teams', 'KPI dashboards', 'Executive reporting', 'Revenue-cycle workflows', 'Billing workflows', 'Credentialing workflows', 'Reporting automation', 'AI-assisted workflows', 'Agentic workflows', 'Change management'],
    proof: [
      { name: 'SEC Global', story: 'sec' }, { name: 'The Wave International', story: 'wave' },
      { name: 'Spiro Senior', story: 'spiro' }, { name: 'Collabera Solutions', story: 'collabera' }
    ],
    metrics: ['opex', 'timelines', 'payroll', 'revlift', 'projects', 'hris'],
    framework: ['Diagnose', 'Redesign', 'Implement', 'Integrate', 'Automate', 'Optimize'],
    frameworkNote: ['Find the real constraint, not the loudest complaint.', 'Rebuild the process and its ownership before buying software.', 'Configure, migrate and train, with a parallel run before go-live.', 'Connect people, data and vendors into one operating model.', 'Remove manual work with systems and AI, reviewed by people.', 'Measure it, tune it and hand it off so it outlasts me.'],
    quote: 'The goal is not a better workaround. It is a better operating model.',
    roles: ['Chief Operating Officer', 'VP Operations', 'Head of Business Systems', 'Chief of Staff', 'Integration leader'],
    startHere: ['sec-duke-bartow-workflow', 'hris-implementation-plan', 'peo-to-adp-playbook']
  },
  /* Added lenses. Every line is drawn from the resumes and the rest of this site. */
  strategy: {
    workFilter: 'ops',
    card: { keywords: 'Strategy • Executive Partnership • Governance • Execution', blurb: 'I turn executive priorities into decisions, plans and cross-functional follow-through.', cta: 'EXPLORE CHIEF OF STAFF →' },
    id: 'strategy', num: '04',
    does: [['Executive Decision Support', 'Business cases, financial and operational analysis, and the briefing a leader needs before the decision.'], ['Strategic Planning', 'Strategic planning, organizational design and 30/60/90-day operating plans.'], ['Operating Cadence + Governance', 'KPI dashboards, operating reviews and leadership accountability the executive team actually uses.'], ['Cross-Functional Execution', 'Launches, integrations and special projects carried across finance, people, technology and vendors.']],
    title: 'Be the CEO’s Right Hand', sub: 'Chief of Staff + Strategy',
    short: 'Chief of Staff',
    positioning: 'I turn the CEO’s priorities into decisions that get executed.',
    intro: 'Decision support, governance visibility and cross-functional execution alongside the CEO and board. As a COO I have owned operations, finance, HR, technology, compliance and marketing, so I know what each function has to deliver.',
    heroLine: 'Decision support, governance and cross-functional execution alongside the CEO and board.',
    ctaWork: 'Explore the operating work',
    ctaTalk: 'Looking for a Chief of Staff? Let’s talk.',
    resumeKey: 'coo', resumeLabel: 'Download the Executive resume',
    capabilities: ['Strategic planning', 'Executive support', 'Decision support', 'Business cases', 'Financial modeling', 'Budgeting', 'Forecasting', 'Organizational design', 'Operating cadence', 'Executive reporting', 'KPI dashboards', 'Leadership accountability', 'Cross-functional execution', 'Integration', 'M&A transition', 'Change management', 'Vendor management', '30/60/90-day plans', 'Investor + board presentations'],
    proof: [{ name: 'The Wave International', story: 'wave' }, { name: 'SEC Global', story: 'sec' }, { name: 'Spiro Senior', story: 'spiro' }],
    metrics: ['years', 'growth', 'projects', 'locations', 'opex', 'integration'],
    framework: ['Listen', 'Prioritize', 'Plan', 'Align', 'Execute', 'Report'],
    frameworkNote: ['Learn what the CEO and the business actually need.', 'Sort the urgent from the important and name the owner.', 'Turn the priority into a plan with dates and decision points.', 'Get finance, people, technology and vendors moving together.', 'Carry the work across functions until it is done.', 'Keep leadership and the board looking at the same numbers.'],
    quote: 'Strategy has to survive contact with the work.',
    roles: ['Chief of Staff', 'Head of Strategy + Operations', 'Strategy + Growth leader', 'Head of Business Operations'],
    startHere: ['management-review', 'acquisition-integration', 'everbloom-investor-deck']
  },
  healthcare: {
    workFilter: 'healthcare',
    card: { keywords: 'Licensing • Credentialing • Revenue Cycle • Compliance', blurb: 'I open, scale and run care organizations with licensing, credentialing and compliance built in.', cta: 'EXPLORE HEALTHCARE →' },
    id: 'healthcare', num: '05',
    does: [['Clinical Operations + Patient Access', 'Operating models, SOPs, intake, scheduling, quality, escalation and patient experience across levels of care.'], ['Revenue Cycle + Compliance', 'Billing, clean claims, credentialing, provider enrollment, licensing, HIPAA / CMS and compliance frameworks.'], ['Growth + Multi-Site Expansion', '0-to-1 builds, acquisitions and integrations, site launches, capacity planning and opening-day readiness.'], ['Systems + Intelligence', 'EHR / EMR, HRIS, KPI dashboards, workflow automation and AI-enabled process design.']],
    title: 'Launch & Run Care Organizations', sub: 'Healthcare Operations + Compliance',
    short: 'Healthcare',
    positioning: 'I build care organizations that grow without losing quality.',
    intro: 'Behavioral health, geriatric in-residence care and multi-site clinic networks, with hands-on ownership of licensing, credentialing, payer readiness, billing, EHR and compliance.',
    heroLine: 'Licensing, credentialing, revenue cycle and compliance, built into the operating model.',
    ctaWork: 'Explore the healthcare work',
    ctaTalk: 'Looking for a healthcare operator? Let’s talk.',
    resumeKey: 'healthcare', resumeLabel: 'Download the Healthcare CV',
    capabilities: ['Behavioral health', 'Residential · PHP · IOP', 'Geriatric in-residence care', 'Multi-site clinics', 'Revenue cycle', 'Billing', 'Credentialing', 'Payer enrollment', 'CAQH · PECOS · Medicare', 'HIPAA · CMS', 'Licensing', 'Intake + access', 'EHR / EMR', 'Workforce capacity', 'Compliance programs', 'New-site launch', 'Joint Commission readiness'],
    proof: [{ name: 'The Wave International', story: 'wave' }, { name: 'Spiro Senior', story: 'spiro' }, { name: 'Synergy Medical Centers', story: 'synergy' }],
    metrics: ['growth', 'locations', 'launches', 'revlift', 'opex', 'employees450'],
    framework: ['Diagnose', 'Design', 'Systemize', 'Automate', 'Measure', 'Scale'],
    frameworkNote: ['Go to the work. Find the real constraint, not the loudest one.', 'Define ownership, decision rights and the target model.', 'Write the SOP and playbook that survive personnel changes.', 'Remove manual work with systems, integrations and AI, reviewed by people.', 'KPI dashboards and an operating cadence leaders actually use.', 'Replicate what works at the next site, market or team.'],
    quote: 'I build regulatory readiness into the operating model from the beginning.',
    roles: ['Healthcare COO', 'Chief Compliance Officer', 'VP Operations, Healthcare', 'Healthcare HR executive'],
    startHere: ['operating-dashboard', 'wave-site-launch-playbook', 'custom-lms-healthcare']
  },
  brand: {
    workFilter: 'brand',
    card: { keywords: 'Brand • Story • Digital • Creative Direction', blurb: 'I connect business strategy with brand and experience so what an organization delivers matches how it shows up.', cta: 'EXPLORE BRAND WORK →' },
    id: 'brand', num: '06',
    does: [['Brand strategy + visual identity', 'Positioning, naming, logo systems and the identity built around them.'], ['Creative direction', 'One point of view across every touchpoint, from deck to storefront.'], ['Marketing collateral, presentations + digital assets', 'Investor decks, brochures, social, landing pages and web.'], ['Brand systems', 'Guidelines and templates so the brand stays consistent without me.'], ['Logo, product design + packaging', 'Marks, labels and packaging that earn a second look.'], ['Event design + branding', 'Signage, collateral and experience design for launches and events.']],
    title: 'Make the Business Stand Out', sub: 'Brand + Creative Strategy',
    short: 'Brand',
    positioning: 'I turn business ideas into brands people can understand, trust and remember.',
    intro: 'A brand is an operating decision: what you say, how it looks, and whether the experience matches. I design all three, from the logo to the deck to the landing page.',
    heroLine: 'Brand identity, decks, healthcare collateral and web: ideas people can understand, trust and remember.',
    ctaWork: 'Explore the brand work',
    ctaTalk: 'Looking for a brand and creative leader? Let’s talk.',
    resumeKey: 'creative', resumeLabel: 'Download the creative portfolio',
    capabilities: ['Brand strategy', 'Brand positioning', 'Naming', 'Logo systems', 'Visual identity', 'Brand guidelines', 'Marketing collateral', 'Healthcare collateral', 'Investor decks', 'Pitch decks', 'Executive presentations', 'Training decks', 'Social media assets', 'LinkedIn carousels', 'Business cards', 'Brochures', 'Referral forms', 'Letterhead', 'Employee communications', 'Employee handbooks', 'Onboarding kits', 'Logo design', 'Product design', 'Packaging', 'Event design', 'Event branding', 'Websites', 'Landing pages', 'HTML', 'CSS', 'Digital assets', 'Presentation systems', 'Infographics', 'Business storytelling', 'Executive portfolios'],
    proof: [{ name: 'Snow Story Studios', story: 'sss' }, { name: 'Spiro Senior launch brand', story: 'spiro' }],
    metrics: [],
    framework: ['Discover', 'Position', 'Name', 'Design', 'Systemize', 'Launch'],
    frameworkNote: ['Learn the business, the audience and what has to be true.', 'Say one clear thing, and say it better than anyone nearby.', 'Names and taglines that survive a skim.', 'Logo, palette, type and layout with a reason behind each.', 'Guidelines and templates so the brand stays consistent without me.', 'Web, collateral and decks, out the door and in use.'],
    quote: 'A good brand makes the next decision easier for everyone who touches it.',
    roles: ['Brand strategist', 'Marketing + brand lead', 'Head of Brand + Creative', 'Executive presentation strategy', 'Healthcare marketing leadership'],
    startHere: ['everwell-brand-launch', 'tidewell-hospitality-brand', 'harbourlight-brochure']
  }
};

/* Display order of the six areas. */
SITE.LENS_ORDER = ['ops', 'people', 'transform', 'strategy', 'healthcare', 'brand'];
