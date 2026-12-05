export const profile = {
    name: 'Sajid Anam Ifti',
    role: 'Back-end Engineer',
    location: 'Dhaka, Bangladesh',
    email: 'info@sajidifti.com',
    summary:
        'Back-end-focused engineer specializing in PHP/Laravel, with experience in Node.js, Python and Go. I build production web applications, RESTful APIs and monitoring tooling for telecom, insurance, government and enterprise clients — owning projects end to end, from architecture to deployment on Linux and Docker.',
    links: [
        { label: 'GitHub', href: 'https://github.com/sajidifti' },
        { label: 'LinkedIn', href: 'https://linkedin.com/in/sajidifti' },
        { label: 'Email', href: 'mailto:info@sajidifti.com' },
    ],
};

export const experience = [
    {
        role: 'Software Engineer',
        company: 'Banglalink Digital Communications',
        note: 'via Frontdesk Bangladesh',
        period: 'Jan 2026 — Present',
        points: [
            'Built an application monitoring platform for Laravel apps: a Laravel + Inertia + React server, a client package, and a host health-reporting agent in Go.',
            'Develop internal apps end to end — agent portals, insurance claim management, tower electricity bill management.',
            'Maintain backward-compatible internal Laravel packages reused across Banglalink applications.',
            'Implemented Microsoft SAML single sign-on across internal systems, and upgrade legacy Laravel apps to current versions.',
        ],
        tech: ['Laravel', 'Inertia', 'React', 'Go', 'SAML', 'Docker'],
    },
    {
        role: 'Jr. Software Engineer',
        company: 'Nextgen Innovation',
        period: 'Sep 2024 — Dec 2025',
        points: [
            'Primary developer of a Laboratory Information Management System for CDIL (DLS) and PRTC (CVASU).',
            'Built QC inspection & reporting for PRAN-RFL’s LQMS, and the E-Health Certification module for the Department of Fisheries with Sonali Pay integration.',
            'RESTful APIs for a project management app used by SFS (bti); contributed to NBR’s Export-Import Hub.',
            'Built an SMS marketing portal and a reusable PDF generation engine.',
        ],
        tech: ['Laravel', 'MySQL', 'Vue.js', 'REST'],
    },
    {
        role: 'Jr. Programmer',
        company: 'Instasure (DNS Group)',
        period: 'Mar 2024 — Aug 2024',
        points: [
            'Full-stack insurance portal and claim management for e-commerce insurance products, with bKash, Nagad and AmarPay integrations.',
            'Automated email reporting for the International Mobile Recharge Platform; helped maintain production servers.',
        ],
        tech: ['Laravel', 'Livewire', 'FastAPI', 'Django'],
    },
];

export const projects = [
    {
        title: 'Laravel Command Center',
        description:
            'A database-independent Laravel package for shared hosting that keeps working when the DB is down. Streams Artisan output live over Server-Sent Events.',
        tech: ['PHP', 'Laravel', 'SSE'],
        href: 'https://packagist.org/packages/sajidifti/laravel-command-center',
    },
    {
        title: 'SupplierHaat',
        description:
            'A B2B marketplace connecting suppliers and manufacturers. Laravel back end and APIs with a Next.js front end — live with its first suppliers.',
        tech: ['Laravel', 'Next.js', 'REST'],
        href: 'https://supplierhaat.com',
    },
    {
        title: 'PDF Generation Service',
        description:
            'High-volume PDF generation: an Express API backed by a pool of headless Chrome workers via Puppeteer Cluster, shipped with Docker.',
        tech: ['Node.js', 'Puppeteer', 'Docker'],
        href: 'https://github.com/sajidifti/pdf-engine-docker-express',
    },
    {
        title: 'Overseas Recruitment Platform',
        description:
            'Labour Asia’s live recruitment platform with candidate, employer and admin portals, a CMS and end-to-end process management.',
        tech: ['Laravel', 'Livewire', 'Bootstrap'],
        href: 'https://labourasia.com',
    },
    {
        title: 'Sign Language Recognition',
        description:
            'Capstone: a Django web app and Android WebView serving I3D models that recognize ASL words and translate them to English.',
        tech: ['Django', 'PyTorch', 'OpenCV'],
        href: 'https://sajidifti.com/wlslt',
    },
];

export const skills = [
    { group: 'Languages', items: ['PHP', 'Go', 'Python', 'JavaScript', 'SQL'] },
    { group: 'Backend', items: ['Laravel', 'Django', 'FastAPI', 'Express', 'Gin'] },
    { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MariaDB', 'SQLite', 'MongoDB', 'Firebase'] },
    { group: 'Frontend', items: ['Inertia', 'React', 'Vue', 'Next.js', 'Livewire', 'Tailwind'] },
    { group: 'Ops', items: ['Linux', 'Docker', 'NGINX', 'Bash', 'OCI'] },
    { group: 'ML', items: ['PyTorch', 'TensorFlow', 'OpenCV'] },
];

export const education = [
    { degree: 'MS in Computer Science', school: 'Jahangirnagar University', period: '2025 — 2026', grade: 'CGPA 3.64' },
    { degree: 'BSc in CSE', school: 'East West University', period: '2020 — 2023', grade: 'CGPA 3.53' },
];

export const publication = {
    title: 'Innovative Method for Alzheimer’s Disease Detection Using Convolutional Neural Networks',
    venue: 'ICIPCN 2023, Springer LNNS vol. 798',
    href: 'https://doi.org/10.1007/978-981-99-7093-3_16',
};
