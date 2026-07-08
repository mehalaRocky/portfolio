import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiFigma,
  SiFramer,
} from 'react-icons/si';

import {
  FaShieldAlt,
  FaChartLine,
  FaLightbulb,
  FaHandshake,
  FaWrench,
  FaAws,
  FaMapMarkedAlt,
  FaRegFileAlt,
  FaTasks,
  FaRocket,
  FaCode,
  FaPaintBrush,
} from 'react-icons/fa';

// ── Services ──────────────────────────────────────────────────
export const services = [
  {
    id: 1,
    icon: FaChartLine,
    title: 'Data Analysis',
    shortDesc: 'Turn raw data into actionable insights.',
    description:
      'Transform raw data into meaningful insights using Python, SQL, Excel, and analytical techniques to support better business decisions.',
    tags: ['Python', 'SQL', 'Excel', 'Analytics'],
    features: ['Data Cleaning', 'Data Exploration', 'Trend Analysis', 'Business Insights'],
    color: 'from-violet-500 to-indigo-500',
    featured: true,
  },
  {
    id: 2,
    icon: FaShieldAlt,
    title: 'Data Validation',
    shortDesc: 'Ensure accuracy, reliability, and reporting readiness.',
    description:
      'Ensure high-quality and accurate datasets through validation, verification, quality checks, and error detection for reliable reporting.',
    tags: ['Data Quality', 'QA', 'Verification', 'Error Detection'],
    features: ['Data Quality Checks', 'Error Detection', 'Data Verification', 'Accuracy Improvement'],
    color: 'from-pink-500 to-rose-500',
    featured: true,
  },
  {
    id: 3,
    icon: FaMapMarkedAlt,
    title: 'GIS & Spatial Analysis',
    shortDesc: 'Create maps and location-based insights from spatial data.',
    description:
      'Process and analyze spatial datasets using QGIS, ArcGIS, and LAStools to create maps, terrain models, and location-based insights.',
    tags: ['QGIS', 'ArcGIS', 'LiDAR', 'Spatial Analysis'],
    features: ['GIS Mapping', 'LiDAR Processing', 'DEM Generation', 'Spatial Analysis'],
    color: 'from-emerald-400 to-teal-500',
    featured: false,
  },
  {
    id: 4,
    icon: FaRegFileAlt,
    title: 'Reporting & Dashboards',
    shortDesc: 'Deliver KPI reporting that’s clear and decision-ready.',
    description:
      'Create professional reports and dashboards that present business metrics, trends, and KPIs in a clear and actionable format.',
    tags: ['KPI Reporting', 'Dashboards', 'Excel', 'Performance Tracking'],
    features: ['KPI Reporting', 'Dashboard Design', 'Excel Reports', 'Performance Tracking'],
    color: 'from-cyan-500 to-blue-500',
    featured: false,
  },
  {
    id: 5,
    icon: FaWrench,
    title: 'Process Optimization',
    shortDesc: 'Identify bottlenecks and improve operational efficiency.',
    description:
      'Analyze operational workflows, identify bottlenecks, and improve efficiency through data-driven process optimization.',
    tags: ['Process Analysis', 'Workflow Improvement', 'SLA Monitoring', 'Efficiency'],
    features: ['SLA Monitoring', 'Workflow Improvement', 'Process Analysis', 'Operational Efficiency'],
    color: 'from-amber-400 to-orange-500',
    featured: false,
  },
  {
    id: 6,
    icon: FaTasks,
    title: 'Operations Analytics',
    shortDesc: 'Monitor performance and support continuous improvement.',
    description:
      'Monitor operational performance, resolve issues, analyze customer satisfaction metrics, and support continuous service improvement.',
    tags: ['Operations', 'Issue Resolution', 'SLA Adherence', 'Customer Satisfaction'],
    features: ['SLA Adherence', 'Issue Resolution', 'Performance Monitoring', 'Cross-functional Collaboration'],
    color: 'from-violet-400 to-pink-500',
    featured: true,
  },
];

// ── Process Steps ─────────────────────────────────────────────
export const processSteps = [
  {
    id: 1,
    step: '01',
    icon: FaLightbulb,
    title: 'Data Collection',
    description:
      'Gather data from multiple sources, understand business requirements, and ensure the data is complete, relevant, and ready for analysis.',
  },
  {
    id: 2,
    step: '02',
    icon: FaPaintBrush,
    title: 'Data Processing',
    description:
      'Clean, validate, and organize datasets using SQL, Excel, Python, and analytical tools to improve data quality and consistency.',
  },
  {
    id: 3,
    step: '03',
    icon: FaCode,
    title: 'Data Analysis',
    description:
      'Analyze trends, identify patterns, and generate actionable insights using statistical techniques, GIS tools, and business analytics.',
  },
  {
    id: 4,
    step: '04',
    icon: FaRocket,
    title: 'Reporting & Optimization',
    description:
      'Create clear reports and dashboards, present insights to stakeholders, and recommend process improvements to support data-driven decisions.',
  },
];

// ── Value Propositions ────────────────────────────────────────
export const valuePropositions = [
  {
    id: 1,
    icon: FaHandshake,
    title: 'Partnership Mindset',
    description:
      'I treat every project as a long-term partnership — your success is my success. Transparent communication and honest feedback throughout.',
  },
  {
    id: 2,
    icon: FaRocket,
    title: 'Ship Fast, Ship Right',
    description:
      'Rapid delivery without cutting corners. Iterative releases mean you see real progress every week, not just at the end.',
  },
  {
    id: 3,
    icon: FaShieldAlt,
    title: 'Built to Last',
    description:
      'Scalable architecture, thorough documentation, and clean code that your future team will thank you for. No technical debt by default.',
  },
];

// ── Tech Stack ────────────────────────────────────────────────
export const servicesTechStack = [
  { icon: SiReact,       name: 'React'      },
  { icon: SiNextdotjs,   name: 'Next.js'    },
  { icon: SiTailwindcss, name: 'Tailwind'   },
  { icon: SiNodedotjs,   name: 'Node.js'    },
  { icon: SiMongodb,     name: 'MongoDB'    },
  { icon: SiPostgresql,  name: 'PostgreSQL' },
  { icon: SiFigma,       name: 'Figma'      },
  { icon: SiFramer,      name: 'Framer'     },
  { icon: FaAws,         name: 'AWS'        },
];
