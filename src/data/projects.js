export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'GIS', label: 'GIS' },
  { id: 'Analytics', label: 'Analytics' },
  { id: 'Operations', label: 'Operations' },
  { id: 'Data Processing', label: 'Data Processing' },
];

const UNSPLASH_FALLBACK =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80';

export const projects = [
  {
    id: 1,
    title: 'GIS Data Processing & Terrain Analysis',
    subtitle: 'LiDAR Processing, DEM Generation, and Topographic Mapping',
    description:
      'Processed LiDAR point cloud datasets using QGIS, ArcGIS, and LAStools to generate Digital Elevation Models (DEM), terrain models, and topographic maps for geospatial analysis and mapping projects while maintaining high data quality.',
    longDescription:
      'Processed large-scale LiDAR datasets end-to-end: tiling and preprocessing, point classification, DEM/DTM generation, terrain derivatives (slope/contours), and quality assurance. Produced publish-ready topographic outputs to support geospatial analysis and planning deliverables.',
    image:
      'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&auto=format&fit=crop&q=80',
    category: 'GIS',
    featured: true,
    tags: ['Python', 'QGIS', 'ArcGIS', 'LAStools', 'GIS'],
    technologies: ['Python', 'QGIS', 'ArcGIS', 'LAStools', 'GIS'],
    year: '2025',
    gradient: 'from-violet-500 to-purple-700',
    stats: [
      { label: 'Data Quality Checks', value: 'QA/QC' },
      { label: 'Terrain Outputs', value: 'DEM/DTM' },
      { label: 'Geospatial Deliverables', value: 'Maps' },
    ],
  },
  {
    id: 2,
    title: 'LiDAR Data Processing',
    subtitle: 'Terrain Models & Quality Assurance for Mapping Projects',
    description:
      'Processed large-scale LiDAR datasets, generated terrain models, and performed quality checks to support mapping and infrastructure projects.',
    longDescription:
      'Built reliable processing pipelines to standardize LiDAR inputs, generate terrain models (DEM/DTM), validate coverage and elevation accuracy, and prepare consistent layers for GIS visualization and spatial analysis workflows.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80',
    category: 'Data Processing',
    featured: true,
    tags: ['QGIS', 'ArcGIS', 'LAStools', 'Python', 'GIS'],
    technologies: ['QGIS', 'ArcGIS', 'LAStools', 'Python', 'GIS'],
    year: '2024',
    gradient: 'from-emerald-500 to-teal-600',
    stats: [
      { label: 'Inputs', value: 'Large-scale LiDAR' },
      { label: 'Outputs', value: 'Terrain models' },
      { label: 'Validation', value: 'QA checks' },
    ],
  },
  {
    id: 3,
    title: 'AI/ML Data Annotation',
    subtitle: 'Dataset Preparation, Validation, and Consistency QA',
    description:
      'Prepared, validated, and annotated datasets for AI/ML applications while maintaining high accuracy and consistency across large datasets.',
    longDescription:
      'Designed dataset preparation routines including schema validation, data cleaning, labeling consistency rules, and export workflows. Ensured traceability and quality across large annotated corpora to support downstream ML training and evaluation.',
    image:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1200&auto=format&fit=crop&q=80',
    category: 'Analytics',
    featured: true,
    tags: ['Python', 'SQL', 'MS Excel', 'Data Validation', 'AI Annotation'],
    technologies: ['Python', 'SQL', 'MS Excel', 'Data Validation', 'Data Analysis'],
    year: '2024',
    gradient: 'from-cyan-500 to-blue-600',
    stats: [
      { label: 'Validation Rules', value: 'Consistency' },
      { label: 'Workflows', value: 'Clean → Label → Export' },
      { label: 'Tooling', value: 'Python/SQL/Excel' },
    ],
  },
  {
    id: 4,
    title: 'Operations Analytics Dashboard',
    subtitle: 'SLA Monitoring, KPI Reporting, and Workflow Optimization',
    description:
      'Analyzed SLA performance, operational metrics, and customer satisfaction data to improve workflow efficiency and support data-driven decision-making.',
    longDescription:
      'Produced operational analytics with a focus on SLA adherence and performance drivers. Built KPI reporting views, tracked trends across periods, and delivered insights used to optimize operational workflows and reduce bottlenecks.',
    image:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&auto=format&fit=crop&q=80',
    category: 'Operations',
    featured: true,
    tags: ['SQL', 'Excel', 'Reporting', 'SLA Monitoring', 'Workflow Optimization'],
    technologies: ['SQL', 'MS Excel', 'Reporting', 'SLA Monitoring', 'Workflow Optimization'],
    year: '2023',
    gradient: 'from-pink-500 to-rose-600',
    stats: [
      { label: 'KPIs', value: 'SLA + Ops Metrics' },
      { label: 'Reporting Cadence', value: 'Weekly/Monthly' },
      { label: 'Outcome', value: 'Workflow improvements' },
    ],
  },
  {
    id: 5,
    title: 'GIS Mapping & Spatial Analysis',
    subtitle: 'Topographic Maps & Location-Based Insights',
    description:
      'Performed spatial analysis and created topographic maps using GIS technologies to support planning, visualization, and location-based business insights.',
    longDescription:
      'Conducted spatial analysis and generated topographic visualizations in GIS tools to support planning and decision-making. Produced map outputs tailored for stakeholder presentations and data-driven location insights.',
    image:
      'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&auto=format&fit=crop&q=80',
    category: 'GIS',
    featured: false,
    tags: ['ArcGIS', 'QGIS', 'Spatial Analysis', 'Mapping', 'GIS'],
    technologies: ['ArcGIS', 'QGIS', 'Spatial Analysis', 'GIS', 'Data Analysis'],
    year: '2023',
    gradient: 'from-amber-400 to-orange-500',
    stats: [
      { label: 'Analysis', value: 'Spatial analysis' },
      { label: 'Outputs', value: 'Topographic maps' },
      { label: 'Use', value: 'Planning & insights' },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const projectFallbackImage = UNSPLASH_FALLBACK;


