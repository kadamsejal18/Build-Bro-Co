export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Industrial'
  | 'Civil & Infrastructure'
  | 'Renovation';

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  image: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  status: 'Completed' | 'In Progress' | 'Sample Showcase';
  isSample: boolean;
  featuredSize: 'large' | 'standard';
  shortDescription: string;
  overview: string;
  scopeOfWork: string[];
  specifications: { label: string; value: string }[];
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrOrg: string;
  projectType: string;
  quote: string;
  isSample: boolean;
}

/**
 * EDITABLE COMPANY CONFIGURATION
 * Update contact numbers, addresses, statistics, and legal identifiers below.
 */
export const COMPANY_INFO = {
  name: 'BUILD BRO CO.',
  subtitle: 'Engineers & Contractors',
  establishedYear: '2020',
  tagline: 'BUILDING WITH PURPOSE. DELIVERING WITH PRIDE.',
  vision:
    'To create resilient homes and spaces where communities and businesses thrive securely and with lasting structural integrity.',
  mission:
    'To protect client investments with engineered concrete solutions, strict multi-point quality control of materials, disciplined workmanship, and transparent project delivery.',
  phoneDisplay: '+91 97731 98965',
  phoneHref: 'tel:+919773198965',
  whatsappNumber: '919773198965',
  whatsappDisplay: '+91 97731 98965',
  email: 'buildbroco@gmail.com',
  addressLine1: 'Room No. 4, Shree Sai Krupa Soc., Someshwar Nagar',
  addressLine2: 'Parksite, Vikhroli West, Mumbai – 400079, Maharashtra',
  gstNumber: '27AWGPA9688Q1ZJ',
  operatingRegions: ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Nashik', 'Khopoli', 'Ratnagiri', 'Gujarat'],
  socialLinks: [
    { label: 'LinkedIn', href: '#linkedin-placeholder' },
    { label: 'Instagram', href: '#instagram-placeholder' },
    { label: 'Facebook', href: '#facebook-placeholder' },
  ],
};

export const COMPANY_METRICS = [
  { label: 'Projects Completed', value: 'XX+', note: 'Editable portfolio count' },
  { label: 'Years of Experience', value: 'XX+', note: 'Established 2020' },
  { label: 'Satisfied Clients', value: 'XX+', note: 'Housing societies & private owners' },
  { label: 'Professional Team Members', value: 'XX+', note: 'Engineers, supervisors & site crew' },
];

export const CORE_STAFF_BREAKDOWN = [
  { role: 'Project Managers', count: '02' },
  { role: 'Project Incharge', count: '02' },
  { role: 'Technical Support Staff', count: '04' },
  { role: 'Office & Coordination Team', count: '08' },
];

export const EQUIPMENT_INVENTORY = [
  { item: 'Concrete Mixer', qty: '01 Unit' },
  { item: 'Material Lift Machines', qty: '03 Units' },
  { item: 'Guniting Machines', qty: '02 Units' },
  { item: 'Concrete Vibrators', qty: '10 Units' },
  { item: 'Steel Shuttering Plates', qty: '1,500 Nos.' },
  { item: 'Ply Shuttering', qty: '10,000 Sq. Ft.' },
  { item: 'Steel Props & M.S. Spans', qty: '1,200 Nos.' },
  { item: 'M.S. H-Frame Scaffolding', qty: '300 Sets' },
  { item: 'Bamboo Scaffolding', qty: '20,000 Nos.' },
  { item: 'Theodolite Survey Instrument', qty: '01 Unit' },
  { item: 'Welding & Dewatering Pumps', qty: '06 Units' },
];

export const APPROVED_BRANDS = [
  { name: 'Asian Paints', status: 'Authorized Applicator' },
  { name: 'AkzoNobel / ICI Dulux', status: 'Registered Applicator' },
  { name: 'Pidilite / Dr. Fixit', status: 'Registered Applicator' },
  { name: 'Astral Pipes', status: 'Approved Plumbing Partner' },
  { name: 'Prince Piping Systems', status: 'Approved Plumbing Partner' },
  { name: 'Berger Paints', status: 'Technical Associate' },
  { name: 'Jotun Coatings', status: 'Technical Associate' },
  { name: 'Nerolac Paints', status: 'Technical Associate' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    slug: 'residential-construction',
    number: '01',
    title: 'RESIDENTIAL CONSTRUCTION',
    shortDescription: 'Homes, apartments, villas and residential developments.',
    fullDescription:
      'From independent custom residences and coastal villas to multi-storey cooperative housing developments, we execute RCC framing, masonry, waterproofing, and complete finishing under strict engineering supervision.',
    deliverables: [
      'Independent bungalows, villas & row houses',
      'Multi-storey residential apartment blocks',
      'RCC substructure, superstructure & brickwork',
      'End-to-end plumbing, electrical & weatherproof finishes',
    ],
    image: '/images/service-residential.jpg',
  },
  {
    id: 'commercial',
    slug: 'commercial-construction',
    number: '02',
    title: 'COMMERCIAL CONSTRUCTION',
    shortDescription: 'Offices, retail spaces, business complexes and commercial buildings.',
    fullDescription:
      'High-durability commercial facilities engineered for operational efficiency, code compliance, and architectural presence across corporate offices, retail showrooms, and mixed-use business complexes.',
    deliverables: [
      'Corporate offices & commercial complexes',
      'Retail showrooms & hospitality structures',
      'High-load structural slabs & service cores',
      'Facade glazing prep, cladding & external finishes',
    ],
    image: '/images/service-commercial.jpg',
  },
  {
    id: 'industrial',
    slug: 'industrial-construction',
    number: '03',
    title: 'INDUSTRIAL CONSTRUCTION',
    shortDescription: 'Factories, warehouses, industrial facilities and specialized structures.',
    fullDescription:
      'Purpose-built industrial structures featuring heavy-duty RCC industrial flooring, wide-span structural steel, machine foundations, and safety-compliant utility infrastructure.',
    deliverables: [
      'Factories, processing plants & workshops',
      'Logistics warehouses & storage bays',
      'Heavy-load concrete slabs & machine plinths',
      'Industrial epoxy coatings & protective waterproofing',
    ],
    image: '/images/service-industrial.jpg',
  },
  {
    id: 'civil-engineering',
    slug: 'civil-engineering-works',
    number: '04',
    title: 'CIVIL ENGINEERING WORKS',
    shortDescription: 'Structural works, foundations, concrete works and general civil construction.',
    fullDescription:
      'Core structural and civil execution backed by in-house shuttering, vibrators, guniting equipment, and multi-point material testing—delivering precision foundations, RCC recasting, and structural strengthening.',
    deliverables: [
      'Deep & shallow foundations, plinths & retaining walls',
      'RCC member recasting, jacketing & micro-concrete',
      'Guniting, polymer mortar & injection grouting',
      'Structural surveys, crack stabilization & brickwork',
    ],
    image: '/images/service-civil.jpg',
  },
  {
    id: 'infrastructure',
    slug: 'infrastructure-development',
    number: '05',
    title: 'INFRASTRUCTURE DEVELOPMENT',
    shortDescription: 'Roads, site development, drainage and infrastructure-related construction.',
    fullDescription:
      'Durable groundworks and site infrastructure including PCC/RCC internal roads, interlocking concrete paver blocks, stormwater drainage channels, and compound perimeter works.',
    deliverables: [
      'Internal concrete roads & heavy-duty driveways',
      'Interlocking paver blocks & edge restraint systems',
      'Stormwater drainage, chambers & site grading',
      'Compound walls, security gates & utility trenches',
    ],
    image: '/images/service-infrastructure.jpg',
  },
  {
    id: 'renovation',
    slug: 'renovation-and-remodeling',
    number: '06',
    title: 'RENOVATION & REMODELING',
    shortDescription: 'Building upgrades, restoration, renovation and modernization.',
    fullDescription:
      'Comprehensive structural rehabilitation, high-rise facade restoration, terrace brickbat coba waterproofing, and old GI-to-UPVC pipeline replacement to extend building life and safety.',
    deliverables: [
      'Full structural audit & defect mapping',
      'High-rise scaffolding, plastering & crack repair',
      'Terrace waterproofing & ponding-tested roof systems',
      'External elastomeric & weather-resistant painting',
    ],
    image: '/images/service-renovation.jpg',
  },
  {
    id: 'interiors',
    slug: 'interior-and-finishing-works',
    number: '07',
    title: 'INTERIOR & FINISHING WORKS',
    shortDescription: 'Interior execution, flooring, painting, ceilings and finishing solutions.',
    fullDescription:
      'Precision interior execution bringing architectural surfaces to life through stone and tile flooring, false ceilings, decorative and textured coatings, wood polish, and wet-room waterproofing.',
    deliverables: [
      'Flooring, tiling, stone cladding & skirting',
      'Gypsum & modular false ceiling installations',
      'Decorative, textured & enamel paint finishes',
      'Bathroom & kitchen waterproofing and sanitary fit-outs',
    ],
    image: '/images/service-interiors.jpg',
  },
  {
    id: 'turnkey',
    slug: 'turnkey-projects',
    number: '08',
    title: 'TURNKEY PROJECTS',
    shortDescription: 'Complete project execution from planning and coordination to final handover.',
    fullDescription:
      'Single-point accountability from site survey and cost estimation through material procurement, structural execution, MEP coordination, and final quality inspection—delivered ready to occupy.',
    deliverables: [
      'Single-contract design-build coordination',
      'Transparent BOQ estimation & milestone scheduling',
      'Dedicated site engineer & HSE safety supervision',
      'Final snag-list clearance & documented handover',
    ],
    image: '/images/service-turnkey.jpg',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'QUALITY CRAFTSMANSHIP',
    description: 'Careful execution and multi-point quality inspection across materials and workmanship.',
    icon: 'compass',
  },
  {
    title: 'PROFESSIONAL EXECUTION',
    description: 'Organized planning, in-house equipment deployment, and coordinated site management.',
    icon: 'layers',
  },
  {
    title: 'TRANSPARENT COMMUNICATION',
    description: 'Clear contract specifications, documented BOQs, and regular site progress updates.',
    icon: 'fileCheck',
  },
  {
    title: 'RELIABLE DELIVERY',
    description: 'Realistic milestone schedules built around disciplined execution and timely completion.',
    icon: 'clock',
  },
  {
    title: 'SAFETY FIRST',
    description: 'Dedicated in-house HSE policy, OSHA-aligned crew briefings, and daily site housekeeping.',
    icon: 'shield',
  },
  {
    title: 'COMPLETE SOLUTIONS',
    description: 'Civil works, structural repairs, waterproofing, MEP plumbing, and finishing under one roof.',
    icon: 'building',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'CONSULTATION',
    shortDesc: "Understand the client's requirements and project vision.",
    detailedDesc:
      'We begin with a structured technical briefing to understand your functional goals, architectural expectations, structural challenges, and target timeline.',
    deliverables: ['Requirement brief', 'Preliminary feasibility check', 'Scope alignment'],
  },
  {
    step: '02',
    title: 'SITE INSPECTION',
    shortDesc: 'Evaluate the site, conditions and project requirements.',
    detailedDesc:
      'Our engineers conduct an on-site structural and dimensional survey—identifying soil, access, moisture, cracks, or existing utility constraints before quoting.',
    deliverables: ['Site measurement audit', 'Structural condition mapping', 'Utility & access review'],
  },
  {
    step: '03',
    title: 'PLANNING & ESTIMATION',
    shortDesc: 'Prepare project scope, planning and cost estimates.',
    detailedDesc:
      'We prepare a clear, itemized Bill of Quantities (BOQ), material specification sheet with approved brands, and a realistic execution schedule.',
    deliverables: ['Itemized BOQ & cost estimate', 'Material specification schedule', 'Milestone timeline'],
  },
  {
    step: '04',
    title: 'APPROVAL & PREPARATION',
    shortDesc: 'Finalize specifications, approvals and execution planning.',
    detailedDesc:
      'Upon contract sign-off, we mobilize scaffolding, shuttering, safety gear, and certified materials while establishing site HSE protocols.',
    deliverables: ['Written contract & warranty terms', 'Equipment & crew mobilization', 'HSE safety setup'],
  },
  {
    step: '05',
    title: 'CONSTRUCTION & EXECUTION',
    shortDesc: 'Manage construction activities, quality and progress.',
    detailedDesc:
      'Site supervisors and project managers oversee daily civil, structural, waterproofing, and finishing activities with continuous curing, testing, and 30-minute end-of-day housekeeping.',
    deliverables: ['Daily supervision & quality checks', 'Ponding & structural integrity tests', 'Client progress updates'],
  },
  {
    step: '06',
    title: 'FINAL INSPECTION & HANDOVER',
    shortDesc: 'Review completed work and hand over the project.',
    detailedDesc:
      'Every surface, joint, slope, and utility line undergoes a final walkthrough against specifications before clean site demobilization and formal handover.',
    deliverables: ['Joint final quality walkthrough', 'Snag-free completion check', 'Formal handover & documentation'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mayflower-thane',
    slug: 'mayflower-chsl-thane',
    title: 'MAYFLOWER CHSL. TOWER RESTORATION',
    category: 'Renovation',
    location: 'Thane (W), Maharashtra',
    status: 'Completed',
    isSample: false,
    featuredSize: 'large',
    shortDescription:
      'Full-height scaffolding, structural RCC crack rehabilitation, and weatherproof exterior coating for a high-rise residential society.',
    overview:
      'Executed comprehensive external structural repair, polymer mortar treatment, and multi-coat elastomeric weatherproof painting across the high-rise facade of Mayflower Co-operative Housing Society.',
    scopeOfWork: [
      'Full-elevation heavy-duty bamboo scaffolding erection',
      'Structural RCC spalling repair & polymer crack filling',
      'Jet-wash surface preparation & waterproof primer base coat',
      'Multi-coat exterior weather-shield paint application',
    ],
    specifications: [
      { label: 'Project Type', value: 'High-Rise Residential Rehabilitation' },
      { label: 'Location', value: 'Thane West' },
      { label: 'Status', value: 'Completed' },
      { label: 'Key Systems', value: 'Polymer Mortar & Elastomeric Coating' },
    ],
    image: '/images/project-tower.jpg',
  },
  {
    id: 'swati-complex-khopoli',
    slug: 'swati-complex-khopoli',
    title: 'SWATI COMPLEX VILLA & PREMISES',
    category: 'Residential',
    location: 'Khopoli, Maharashtra',
    status: 'Completed',
    isSample: false,
    featuredSize: 'large',
    shortDescription:
      'Complete villa modernization, concrete driveway laying, interlocking stone pavers, and landscaped premises development.',
    overview:
      'Delivered end-to-end civil upgrades, ready-mix concrete road laying, natural stone pathways, interlocking paver driveways, and exterior architectural finishing at Swati Complex, Khopoli.',
    scopeOfWork: [
      'Machine-mixed & vibrated concrete driveway slab execution',
      'Interlocking paver block courtyard & edge restraint installation',
      'Exterior facade restoration, roofing trim & weatherproofing',
      'Garden hardscaping & stormwater perimeter drainage',
    ],
    specifications: [
      { label: 'Project Type', value: 'Residential Villa & Premises Civil Works' },
      { label: 'Location', value: 'Khopoli' },
      { label: 'Status', value: 'Completed' },
      { label: 'Key Systems', value: 'RCC Paving & Interlocking Blocks' },
    ],
    image: '/images/project-khopoli.jpg',
  },
  {
    id: 'dhirajdream-bhandup',
    slug: 'dhirajdream-bldg-03-bhandup',
    title: 'DHIRAJDREAM BLDG. 03 REHABILITATION',
    category: 'Renovation',
    location: 'Bhandup (W), Mumbai',
    status: 'Completed',
    isSample: false,
    featuredSize: 'standard',
    shortDescription:
      'High-rise facade repair, terrace waterproofing, and exterior protective coating for a multi-storey residential tower.',
    overview:
      'Comprehensive structural restoration and moisture protection for Building No. 03 at Dhirajdream, including external plastering, joint sealing, and weather-resistant facade finishing.',
    scopeOfWork: [
      'High-rise scaffolding & external elevation audit',
      'Damaged plaster removal & micro-concrete patch repair',
      'Window sill & external plumbing shaft waterproofing',
      'Two-tone architectural exterior coating',
    ],
    specifications: [
      { label: 'Project Type', value: 'Multi-Storey Facade Restoration' },
      { label: 'Location', value: 'Bhandup West, Mumbai' },
      { label: 'Status', value: 'Completed' },
      { label: 'Key Systems', value: 'Micro-Concrete & Waterproof Paint' },
    ],
    image: '/images/service-renovation.jpg',
  },
  {
    id: 'sukhswati-mulund',
    slug: 'sukhswati-chsl-mulund',
    title: 'SUKHSWATI CHSL. PREMISES & DRAINAGE',
    category: 'Civil & Infrastructure',
    location: 'Mulund (W), Mumbai',
    status: 'Completed',
    isSample: false,
    featuredSize: 'standard',
    shortDescription:
      'Heavy-duty checkered paver block compound flooring and stormwater trench grating installation.',
    overview:
      'Upgraded the entire society compound premises with compacted bedding sand, edge restraints, high-strength interlocking concrete tiles, and heavy-duty stormwater drainage channels.',
    scopeOfWork: [
      'Existing damaged compound surface excavation & leveling',
      'Compacted bedding sand & edge restraint curb installation',
      'High-density checkered interlocking paver laying',
      'Stormwater trench channel & cast-iron grating work',
    ],
    specifications: [
      { label: 'Project Type', value: 'Premises Civil & Drainage Works' },
      { label: 'Location', value: 'Mulund West, Mumbai' },
      { label: 'Status', value: 'Completed' },
      { label: 'Key Systems', value: 'Interlocking Pavers & Trench Drains' },
    ],
    image: '/images/project-pavers.jpg',
  },
  {
    id: 'vijay-dalvi-ratnagiri',
    slug: 'residential-villas-ratnagiri',
    title: 'COASTAL RESIDENCES — RATNAGIRI',
    category: 'Residential',
    location: 'Ratnagiri, Maharashtra',
    status: 'In Progress',
    isSample: false,
    featuredSize: 'standard',
    shortDescription:
      'Ground-up independent laterite/brick masonry residences built for coastal durability and monsoon resilience.',
    overview:
      'Active residential construction projects (Vijay Dalvi & Suresh Zore residences) featuring reinforced concrete frames, traditional laterite masonry, compound walls, and coastal weatherproofing.',
    scopeOfWork: [
      'Foundation excavation, PCC & RCC plinth construction',
      'Precision brick & coastal masonry walling',
      'Sloped RCC porch slabs, parapets & compound walls',
      'External plastering & moisture-barrier priming',
    ],
    specifications: [
      { label: 'Project Type', value: 'New Residential Construction' },
      { label: 'Location', value: 'Ratnagiri' },
      { label: 'Status', value: 'In Progress' },
      { label: 'Key Systems', value: 'RCC Frame & Masonry Construction' },
    ],
    image: '/images/service-residential.jpg',
  },
  {
    id: 'sample-commercial-hub',
    slug: 'sample-commercial-business-complex',
    title: 'NEXUS COMMERCIAL BUSINESS HUB [SAMPLE]',
    category: 'Commercial',
    location: 'Navi Mumbai / MMR [Sample Location]',
    status: 'Sample Showcase',
    isSample: true,
    featuredSize: 'standard',
    shortDescription:
      'Sample commercial blueprint showcasing multi-storey office shell-and-core construction, facade prep, and interior fit-out readiness.',
    overview:
      'Representative sample portfolio entry illustrating BUILD BRO CO.’s capability across modern commercial office developments, structural cores, and turnkey finishing packages.',
    scopeOfWork: [
      'Multi-level RCC frame & post-tensioned floor slabs [Sample]',
      'Basement waterproofing & utility service shafts [Sample]',
      'Facade preparation & commercial lobby finishing [Sample]',
      'Fire-safe MEP coordination & plumbing risers [Sample]',
    ],
    specifications: [
      { label: 'Project Type', value: 'Commercial Office Complex (Sample)' },
      { label: 'Location', value: 'Placeholder — MMR Region' },
      { label: 'Status', value: 'Sample Portfolio Entry' },
      { label: 'Delivery Model', value: 'Turnkey Contracting' },
    ],
    image: '/images/service-commercial.jpg',
  },
  {
    id: 'sample-industrial-facility',
    slug: 'sample-industrial-logistics-warehouse',
    title: 'APEX LOGISTICS & INDUSTRIAL BAY [SAMPLE]',
    category: 'Industrial',
    location: 'MIDC Industrial Belt [Sample Location]',
    status: 'Sample Showcase',
    isSample: true,
    featuredSize: 'standard',
    shortDescription:
      'Sample industrial portfolio entry demonstrating heavy-duty slab engineering, warehouse civil foundations, and loading bay infrastructure.',
    overview:
      'Representative sample entry illustrating our civil engineering, heavy concrete flooring, and perimeter infrastructure capabilities for warehouses and manufacturing units.',
    scopeOfWork: [
      'Heavy-load RCC machine foundations & column footings [Sample]',
      'Laser-leveled industrial concrete floor slab [Sample]',
      'External loading apron & stormwater drainage [Sample]',
      'Industrial protective coating & utility piping [Sample]',
    ],
    specifications: [
      { label: 'Project Type', value: 'Industrial Warehouse (Sample)' },
      { label: 'Location', value: 'Placeholder — Industrial Zone' },
      { label: 'Status', value: 'Sample Portfolio Entry' },
      { label: 'Delivery Model', value: 'Civil & Structural Execution' },
    ],
    image: '/images/service-industrial.jpg',
  },
  {
    id: 'vijay-tower-thane',
    slug: 'vijay-tower-thane-east',
    title: 'VIJAY TOWER STRUCTURAL WORKS',
    category: 'Renovation',
    location: 'Thane (E), Maharashtra',
    status: 'In Progress',
    isSample: false,
    featuredSize: 'standard',
    shortDescription:
      'Ongoing high-rise residential tower structural repair, UPVC plumbing replacement, and external protective restoration.',
    overview:
      'Active high-rise rehabilitation contract covering full-tower scaffolding, corroded RCC element recasting, GI-to-UPVC pipeline upgrades, and weatherproof facade finishing.',
    scopeOfWork: [
      'High-rise scaffolding & structural distress survey',
      'RCC member jacketing & anti-corrosion reinforcement treatment',
      'Vertical plumbing stack replacement with UPVC lines',
      'External plastering & multi-coat elastomeric paint',
    ],
    specifications: [
      { label: 'Project Type', value: 'Active High-Rise Rehabilitation' },
      { label: 'Location', value: 'Thane East' },
      { label: 'Status', value: 'In Progress' },
      { label: 'Key Systems', value: 'RCC Recasting & UPVC Plumbing' },
    ],
    image: '/images/service-civil.jpg',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    clientName: 'Client Representative Placeholder — Society Managing Committee',
    roleOrOrg: 'Co-operative Housing Society, Thane',
    projectType: 'High-Rise Structural Repair & Exterior Painting',
    quote:
      '[Sample Testimonial] BUILD BRO CO. managed our entire building rehabilitation with disciplined site safety, clear material documentation, and timely milestone execution.',
    isSample: true,
  },
  {
    id: 't2',
    clientName: 'Client Name Placeholder — Private Property Owner',
    roleOrOrg: 'Residential Development, Mumbai Metropolitan Region',
    projectType: 'Residential Construction & Turnkey Finishing',
    quote:
      '[Sample Testimonial] From foundation work to final interior finishes, their engineers kept communication transparent and delivered solid workmanship without compromise.',
    isSample: true,
  },
  {
    id: 't3',
    clientName: 'Client Name Placeholder — Commercial / Facility Director',
    roleOrOrg: 'Commercial & Premises Infrastructure',
    projectType: 'Civil Engineering & Waterproofing Works',
    quote:
      '[Sample Testimonial] Their diagnostic approach to waterproofing and civil drainage solved long-standing structural issues cleanly and within the agreed schedule.',
    isSample: true,
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Bhagesh Shankar Aakhade',
    role: 'Founder & Managing Contractor',
    note: 'Leads company operations, client commitments, structural quality control, and project delivery across Maharashtra & Gujarat.',
    isPlaceholder: false,
  },
  {
    name: 'Senior Project Manager [Editable Slot]',
    role: 'Civil Execution & BOQ Control',
    note: 'Placeholder profile — update with individual engineer credentials, qualifications, and years of experience.',
    isPlaceholder: true,
  },
  {
    name: 'Site Safety & QA Lead [Editable Slot]',
    role: 'HSE Compliance & Quality Audits',
    note: 'Placeholder profile — oversees OSHA-aligned safety briefings, material testing, and daily housekeeping standards.',
    isPlaceholder: true,
  },
];
