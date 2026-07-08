// ── Blog cover images (Unsplash) ────────────────────────────────
// Landscape 16:9 images. Lazy loading + fallback handled by <BlogImage />.
const blog1 = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80';
const blog2 = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80';
const blog3 = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&auto=format&fit=crop&q=80';
const blog4 = 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200&auto=format&fit=crop&q=80';

// ── Categories ─────────────────────────────────────────────────
export const blogCategories = [
  { id: 'all',                 label: 'All Posts'             },
  { id: 'featured',           label: 'Featured Article'     },
  { id: 'Data Analysis',     label: 'Data Analysis'         },
  { id: 'GIS',                label: 'GIS'                   },
  { id: 'SQL',                label: 'SQL'                   },
  { id: 'Operations',        label: 'Operations'           },
];

// ── Posts ──────────────────────────────────────────────────────
export const blogs = [
  {
    id: 1,
    title: 'Turning Data into Actionable Business Insights',
    excerpt:
      'Discover how data analysis, visualization, SQL, Python, and business intelligence help organizations make informed decisions, improve operational efficiency, and uncover valuable insights.',
    content:
      'Analytics turns raw datasets into decisions. In this post, we cover data preparation, visualization, metric design, and BI reporting that teams can act on.',

    image: blog1,
    category: 'Featured Article',
    tags: ['Data Analysis', 'SQL', 'Python', 'Business Intelligence'],
    author: {
      name: 'Data Analyst',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      role: 'Data Analyst',
    },
    date: 'June 2026',
    dateISO: '2026-06-15',
    readTime: '6 min read',
    views: 4820,
    likes: 312,
    featured: true,
    slug: 'turning-data-into-actionable-business-insights',
    gradient: 'from-violet-500 to-purple-700',
  },

  {
    id: 2,
    title: 'Data Cleaning: The Foundation of Reliable Analytics',
    excerpt:
      'Learn how proper data cleaning, validation, and preprocessing improve data quality and ensure accurate business insights.',
    content:
      'Great insights depend on trustworthy inputs. Learn practical techniques for validation rules, missing data handling, normalization, and reproducible preprocessing that keep dashboards accurate over time.',
    image: blog2,
    category: 'Data Analysis',
    tags: ['Data Cleaning', 'Data Quality', 'Validation', 'Preprocessing'],
    author: {
      name: 'Data Analytics',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      role: 'Data Analyst',
    },
    date: 'June 2026',
    dateISO: '2026-06-01',
    readTime: '5 min read',
    views: 6130,
    likes: 487,
    featured: false,
    slug: 'data-cleaning-foundation-of-reliable-analytics',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    id: 3,
    title: 'Understanding GIS and Spatial Data Analysis',
    excerpt:
      'Explore how GIS technologies, spatial analysis, and mapping help organizations solve real-world location-based problems.',
    content:
      'Spatial thinking unlocks patterns hidden in traditional tables. We’ll cover geocoding basics, spatial joins, spatial autocorrelation, and how to design maps that communicate uncertainty.',
    image: blog3,
    category: 'GIS',
    tags: ['GIS', 'Spatial Analysis', 'Mapping', 'Geospatial Data'],
    author: {
      name: 'Data Analytics',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      role: 'Data Analyst',
    },
    date: 'May 2026',
    dateISO: '2026-05-10',
    readTime: '7 min read',
    views: 3940,
    likes: 276,
    featured: false,
    slug: 'understanding-gis-and-spatial-data-analysis',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 4,
    title: 'SQL Techniques Every Data Analyst Should Know',
    excerpt:
      'Master SQL queries, joins, filtering, aggregation, and reporting techniques used in everyday data analysis.',
    content:
      'You’ll learn query patterns for reliable reporting: writing readable joins, handling edge cases, building analytics-ready views, and using window functions to derive KPIs.',
    image: blog4,
    category: 'SQL',
    tags: ['SQL', 'Joins', 'Aggregation', 'Analytics'],
    author: {
      name: 'Data Analytics',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      role: 'Data Analyst',
    },
    date: 'May 2026',
    dateISO: '2026-05-05',
    readTime: '6 min read',
    views: 5210,
    likes: 394,
    featured: false,
    slug: 'sql-techniques-every-data-analyst-should-know',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 5,
    title: 'Improving Business Performance with Operational Analytics',

    excerpt:
      'Understand how SLA monitoring, KPI reporting, and workflow optimization help organizations improve efficiency.',
    content:
      'Operational analytics connects metrics to outcomes. Learn how to monitor SLAs, track KPIs over time, run root-cause analysis, and support process optimization decisions.',
    image: blog1,
    category: 'Operations',
    tags: ['Operational Analytics', 'KPIs', 'SLA Monitoring', 'Process Optimization'],
    author: {
      name: 'Data Analytics',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      role: 'Data Analyst',
    },
    date: 'April 2026',
    dateISO: '2026-04-20',
    readTime: '5 min read',
    views: 2890,
    likes: 210,
    featured: false,
    slug: 'operational-analytics-improving-business-performance',
    gradient: 'from-emerald-500 to-teal-600',
  },
];

export const featuredBlogs = blogs.filter((b) => b.featured);
export const latestBlogs = [...blogs].sort((a, b) => new Date(b.dateISO) - new Date(a.dateISO));

