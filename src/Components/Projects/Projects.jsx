import * as React from 'react';
import Box from '@mui/material/Box';
import Header from "../Header";
import ProjectCard from "./ProjectCard.jsx";

import asnafak from '../assets/asnafak.png';
import ecommerce from '../assets/ecommerce.jpg';
import lightingPlanner from '../assets/nextjs-lighting2.png';
import webScrap from '../assets/webScrap.png';
import interactiveCommentSection from '../assets/interactiveCommentSection.png';
import bankMangementSystem from '../assets/bankMangementSystem.png';

const projectsData = [
    {
        title: 'Asnafak',
        projectType: 'SaaS · Full Stack',
        preview: 'https://asnafak.com',
        skills: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'Cloudflare Workers', 'GitHub Actions', 'Sentry'],
        image: asnafak,
        description: ['Multi‑tenant SaaS that helps small businesses manage inventory, orders, and online sales, with an ERP dashboard and a customer storefront built on one shared NestJS REST API.',
            'Tenant isolation with PostgreSQL row‑level security and role‑based access control.',
            'Transaction‑safe inventory updates with row locks, idempotent checkout retries, and scheduled encrypted backups with automated restore checks.',
        ]
    },
    {
        title: 'E-Commerce Store (WordPress)',
        projectType: 'Full Stack',
        preview: 'https://helwachicken.com/',
        skills: ['WordPress', 'WooCommerce', 'Caching', 'CSS', 'Google Cloud Platform'],
        image: ecommerce,
        description: ['Developed and launched a bilingual WooCommerce store with optimized UI/UX, implementing custom payment gateways and automated order processing systems',
            'Cut setup costs by 90% through strategic resource management and Google Cloud deployment, while maintaining enterprise‑level security standards and backup systems',
            'Boosted site performance by 70% via CDN implementation, caching, and image optimization, resulting in 40% increase in customer retention',
        ]
    },
    {
        title: 'Intelligent Lighting Distribution Planner',
        projectType: 'Next.js Full Stack',
        preview: 'https://lighting-planner.vercel.app/',
        skills: ['Next.js', 'TypeScript', 'MySQL', 'Tailwind CSS', 'Prisma'],
        image: lightingPlanner,
        description: ['Interactive lighting planner that visualizes room‑specific bulb distribution from user‑provided dimensions and room type.',
            'Dynamic placement algorithm that instantly recalculates the bulb layout whenever the room size changes.',
            'Room‑specific layouts, including a ring distribution for living rooms with central chandeliers, with bulb count and lumen requirements.',
            'Printable lighting chart with a detailed specifications table.'
        ]
    },
    {
        title: 'Price Comparison E-Commerce Website',
        projectType: 'MERN Full Stack',
        preview: 'https://webscrapingcimri.netlify.app/',
        github: 'https://github.com/m4hosam/Web-Scraping-E-Commerce',
        skills: ['React', 'Puppeteer', 'MongoDB', 'Node.js'],
        image: webScrap,
        description: ['Scraped 4 e‑commerce websites and matched listings to show the same laptop across different sellers.',
            'Built a dynamic search for laptops or specific sellers.',
            'Implemented an admin section to add and remove products.'
        ]
    },
    {
        title: 'Interactive Comment Section',
        projectType: 'Node.js Full Stack',
        preview: 'https://interactivecomment.onrender.com/',
        github: 'https://github.com/m4hosam/interactive-comment-section',
        skills: ['EJS', 'Express', 'Mongoose', 'MongoDB', 'Node.js'],
        image: interactiveCommentSection,
        description: ['Fully functional comment section where users can add, reply to, like, and delete comments.',
            'Responsive design for desktop and mobile.'
        ]
    },
    {
        title: 'Bank Management System',
        projectType: 'Desktop Application',
        preview: 'https://github.com/m4hosam/bank-managment-system',
        github: 'https://github.com/m4hosam/bank-managment-system',
        skills: ['Python', 'PyQt', 'SQL'],
        image: bankMangementSystem,
        description: ['Bank management system with client, clerk, and manager interfaces backed by a normalized database.',
            'Clients request account opening or closure through clerks; managers assign clients to clerks and manage currency rates.',
            'Loan management with an interest calculator over the requested loan term.'
        ]
    }
];

export default function Projects(props) {
    return (
        <Box id="projects" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Header label="Projects" />
            {projectsData.map((project, index) => (
                <ProjectCard key={project.title} flexDirection={index % 2 === 1 ? 'row-reverse' : 'row'} right={index % 2 === 0} data={project} />
            ))}
        </Box>
    );
}
