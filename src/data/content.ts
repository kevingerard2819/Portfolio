export type SocialLink = {
	label: string;
	url: string;
};

export type Project = {
	name: string;
	description: string;
	tech: string[];
	imageUrl?: string;
	imageAlt?: string;
	repoUrl?: string;
	liveUrl?: string;
};

export type HighlightStat = {
	value: string;
	label: string;
	detail: string;
};

export type FocusArea = {
	title: string;
	description: string;
	points: string[];
	accent: 'cyan' | 'emerald' | 'fuchsia';
};

export type ExperienceItem = {
	period: string;
	title: string;
	org: string;
	summary: string;
	highlights: string[];
	accent: 'cyan' | 'emerald' | 'fuchsia';
};

export const site = {
	name: 'Kevin Gerard Thomas',
	title: 'Software Developer',
	description:
		'Software developer building full-stack, DevOps, and AI-powered products with a focus on scalable systems and clean user experiences.',
	bio: `Hi, I’m Kevin — a Software Engineer with a passion for building scalable systems, intelligent applications, and clean user experiences. I specialize in full-stack development, DevOps, and AI-powered solutions, combining strong engineering fundamentals with modern technologies.

Currently pursuing my Master’s at San Jose State University, I’ve gained hands-on experience designing CI/CD pipelines, cloud-native applications, and machine learning systems. During my internship, I improved build efficiency by 35% by automating Unity deployment pipelines and built tools to simplify debugging using AI.

I’ve worked on projects ranging from real-time traffic optimization platforms to LLM-based assistants and security analytics dashboards, focusing on performance, scalability, and real-world impact.

I enjoy solving complex problems, learning new technologies, and building products that make a difference.`,
	email: 'kevingerard2819@gmail.com',
	phone: '+14088293563',
	phoneDisplay: '(408) 829-3563',
	social: [
		{ label: 'GitHub', url: 'https://github.com/kevingerard2819' },
		{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/kevin-thomas-340323204' }
	] satisfies SocialLink[]
};

export const skills = [
	'JavaScript',
	'TypeScript',
	'Python',
	'HTML',
	'CSS',
	'React',
	'Node.js',
	'Astro',
	'Tailwind CSS',
	'REST APIs',
	'SQL',
	'Data Analysis',
	'Machine Learning',
	'Time Series Forecasting',
	'Streamlit',
	'CI/CD',
	'GitHub Actions',
	'Docker',
	'Cloud-Native Apps',
	'DevOps',
	'Security Analytics',
	'Optimization'
] as const;

export const stats: HighlightStat[] = [
	{
		value: '35%',
		label: 'Build efficiency gain',
		detail: 'Improved Unity deployment pipeline efficiency during internship work.'
	},
	{
		value: '4',
		label: 'Flagship portfolio builds',
		detail: 'Projects spanning security analytics, machine learning, optimization, and e-commerce.'
	},
	{
		value: '22+',
		label: 'Core tools and platforms',
		detail: 'Across full-stack development, DevOps automation, and AI workflows.'
	},
	{
		value: 'SJSU',
		label: 'Graduate program',
		detail: "Currently pursuing a Master's at San Jose State University."
	}
];

export const focusAreas: FocusArea[] = [
	{
		title: 'Full-Stack Product Work',
		description:
			'I like building software that feels polished from the interface down to the data and deployment layers.',
		points: ['React, Node.js, Astro, and REST APIs', 'Responsive UI with clean user journeys', 'Reusable components and maintainable architecture'],
		accent: 'cyan'
	},
	{
		title: 'DevOps and Automation',
		description:
			'I enjoy streamlining engineering workflows so teams ship faster with less manual overhead.',
		points: ['CI/CD pipelines and GitHub Actions', 'Docker and cloud-native workflows', 'Build and release automation with measurable efficiency gains'],
		accent: 'emerald'
	},
	{
		title: 'AI and Analytics',
		description:
			'I build data-driven tools that turn models and signals into useful product experiences.',
		points: ['Python, machine learning, and time series forecasting', 'Security analytics dashboards and triage flows', 'LLM-assisted tools and practical experimentation'],
		accent: 'fuchsia'
	}
];

export const experience: ExperienceItem[] = [
	{
		period: 'Current',
		title: "Master's Student",
		org: 'San Jose State University',
		summary:
			'Pursuing graduate studies while continuing to sharpen systems thinking, full-stack engineering, and applied AI skills through hands-on builds.',
		highlights: [
			'Deepening experience across software engineering, cloud-native systems, and machine learning workflows',
			'Balancing graduate work with practical portfolio projects built for real-world use cases',
			'Using academic and project work together to strengthen both technical depth and product thinking'
		],
		accent: 'cyan'
	},
	{
		period: 'Recent',
		title: 'Software Engineering Intern',
		org: 'Internship Experience',
		summary:
			'Built automation and internal tools that reduced manual engineering effort and made debugging workflows easier for the team.',
		highlights: [
			'Improved Unity deployment pipeline efficiency by 35% through automation',
			'Designed tooling to simplify debugging workflows using AI-assisted support',
			'Worked close to release, build, and developer-experience problems where reliability mattered'
		],
		accent: 'emerald'
	},
	{
		period: 'Ongoing',
		title: 'Independent Builder',
		org: 'Projects and Portfolio Work',
		summary:
			'Continuously building projects that connect engineering fundamentals with practical product outcomes across analytics, optimization, and intelligent systems.',
		highlights: [
			'Shipped projects in security analytics, e-commerce, route optimization, and ML-based forecasting',
			'Focused on scalable architecture, clean interfaces, and measurable user value',
			'Used personal projects to explore full-stack development, DevOps, and AI-powered applications'
		],
		accent: 'fuchsia'
	}
];

export const projects: Project[] = [
	{
		name: 'Threat Detection App',
		description:
			'A threat detection dashboard that surfaces suspicious activity signals and security insights from event data. Built to support fast triage with clear visualizations, filtering, and an analysis workflow focused on real-world impact.',
		tech: ['Security Analytics', 'Full-Stack', 'Dashboards'],
		imageUrl: '/projects/threat-detection.jpg',
		imageAlt: 'Threat Detection App preview',
		repoUrl: 'https://github.com/kevingerard2819/Threat-Detection-App'
	},
	{
		name: 'BitSmart',
		description:
			'A machine learning project for Bitcoin price prediction and swing trading insights, delivered as an interactive Streamlit app. Includes exploratory data analysis, model experimentation, and an end-user console for exploring predictions (educational use only; not financial advice).',
		tech: ['Machine Learning', 'Time Series', 'Streamlit'],
		imageUrl: '/projects/bits.png',
		imageAlt: 'BitSmart preview',
		repoUrl: 'https://github.com/kevingerard2819/Bitsmart-app',
		liveUrl: 'https://bitsmart-console.streamlit.app'
	},
	{
		name: 'Traffic Route Optimizer',
		description:
			'A route optimization platform that models traffic conditions to recommend faster, more efficient paths. Designed around performance and scalability, with a focus on real-time decision-making and practical routing constraints.',
		tech: ['Optimization', 'Real-Time Systems', 'Data'],
		imageUrl: '/projects/maps.png',
		imageAlt: 'Traffic Route Optimizer preview',
		repoUrl: 'https://github.com/kevingerard2819/traffic-route-optimizer'
	},
	{
		name: 'E-Commerce Web App',
		description:
			'An end-to-end e-commerce web application with product browsing, cart flows, and a clean storefront UI. Built with a focus on responsive design, reusable components, and a smooth user journey from discovery to checkout.',
		tech: ['Full-Stack', 'E-Commerce', 'Web App'],
		imageUrl: '/projects/ecom.png',
		imageAlt: 'E-Commerce Web App preview',
		repoUrl: 'https://github.com/kevingerard2819/ecom-web'
	}
];
