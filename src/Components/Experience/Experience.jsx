import * as React from 'react';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { motion } from "framer-motion"
import { FaRegShareSquare } from "react-icons/fa";


const experienceData = [
    {
        tab: 'Asnafak',
        company: 'Asnafak',
        role: 'Founder, Product & Engineering',
        dates: 'Jan 2026 ‑ Present',
        links: [{ label: 'Asnafak website', href: 'https://asnafak.com' }],
        bullets: [
            'Lead product strategy and development for a multi‑tenant SaaS platform that helps small businesses manage inventory, orders, and online sales, defining feature priorities around stock tracking, order fulfillment, and storefront management.',
            'Built a React and TypeScript ERP dashboard and customer storefront on a shared NestJS REST API with TypeORM and PostgreSQL, centralizing product, inventory, and order logic so both apps follow the same business rules.',
            'Implemented tenant isolation with PostgreSQL row‑level security and role‑based access control; protected inventory updates with transactions and row locks, and made checkout retries safe with idempotency keys.',
            'Designed the cloud setup: Render for the API, Neon for managed PostgreSQL, and Cloudflare Workers and R2 for web hosting, storefront routing, scheduled jobs, and file storage.',
            'Configured GitHub Actions for pull‑request checks and scheduled, encrypted PostgreSQL backups with automated restore verification, and integrated Sentry for error reporting.',
        ],
    },
    {
        tab: '3Pillars',
        company: '3Pillars Digitalization Company',
        role: 'Full Stack Software Engineer',
        dates: 'Feb 2025 ‑ Present',
        location: 'Cairo, Egypt',
        links: [],
        bullets: [
            'Develop and maintain web applications across multiple Saudi government‑sector projects using Angular, TypeScript, C#, ASP.NET Core (.NET 8), Entity Framework Core, and SQL Server.',
            'Build REST APIs with a layered backend architecture and feature‑based Angular frontends.',
            'Write optimized SQL queries, stored procedures, and triggers to improve read performance and overall database efficiency.',
            'Use AI coding agents to deliver two additional projects and shorten delivery time.',
            'Work with designers, QA, and DevOps in Scrum sprints to build, test, and deploy features through CI/CD pipelines.',
        ],
    },
    {
        tab: 'Freelance',
        company: 'Freelance',
        role: 'Full Stack Developer',
        dates: 'Nov 2023 ‑ Jan 2025',
        location: 'Remote',
        links: [
            { label: 'E-commerce store', href: 'https://helwachicken.com/' },
            { label: 'Lighting planner', href: 'https://lighting-planner.vercel.app/' },
        ],
        bullets: [
            'Worked directly with clients to gather requirements and turn them into system specifications aligned with their business goals.',
            'Developed a multi‑language, high‑performance e‑commerce store with WooCommerce, reducing setup costs by 90%, improving performance by 70% through caching, CDN, and image optimization, and deploying it on a Google Cloud VM with full DNS and SSL management.',
            'Created an Intelligent Lighting Distribution Planner that automates lighting layouts based on room dimensions, giving users instant visual feedback.',
        ],
    },
    {
        tab: 'MetalMaker 3D',
        company: 'MetalMaker 3D',
        role: 'Software Engineer | Project Manager (Erasmus Intern)',
        dates: 'Jul 2023 ‑ Nov 2023',
        location: 'Krakow, Poland',
        links: [{ label: 'MetalMaker 3D website', href: 'https://metalmaker3d.com/' }],
        bullets: [
            'Led a team of interns developing a plugin for UltiMaker Cura 3D printing software that automates sprue generation for metal parts, cutting design time from 3‑5 hours to under 5 minutes.',
            'Broke the project into well‑defined tasks with clear ownership for each team member, using Agile practices and GitHub for task management and transparency.',
            "Delivered a tool that advanced the company's 3D printing capabilities and improved efficiency in part production.",
        ],
    },
    {
        tab: 'Kocaeli University',
        company: 'Kocaeli University Labs',
        role: 'Full Stack Developer',
        dates: 'Jun 2022 ‑ Nov 2022',
        location: 'Kocaeli, Turkey',
        links: [{ label: 'Food Scholarship website', href: 'https://yemekbursubasvuru.kocaeli.edu.tr/' }],
        bullets: [
            "Developed the university's Food Scholarship application website using ASP.NET MVC.",
            'Built the student application form with input validation and secured it behind student authentication.',
            'Implemented an application page where students can review, update, or withdraw their submissions.',
            'Resolved post‑deployment bugs and student issues after launch.',
        ],
    },
];


const StyledTab = styled((props) => <Tab disableRipple {...props} />)(
    ({ theme }) => ({
        textTransform: 'none',
        fontWeight: theme.typography.fontWeightRegular,
        fontSize: theme.typography.pxToRem(15),
        fontFamily: 'inherit',
        marginRight: theme.spacing(2),
        color: 'rgba(255, 255, 255, 0.7)',
        '&.Mui-selected': {
            color: '#fff',
        },
        '&.Mui-focusVisible': {
            backgroundColor: 'rgba(20, 20, 20, 0.32)',
        },

    }),
);


function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <Box
            sx={{ width: { xs: '100%', md: '80%' } }}
            role="tabpanel"
            hidden={value !== index}
            id={`vertical-tabpanel-${index}`}
            aria-labelledby={`vertical-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            type: "spring",
                            stiffness: 40,
                            damping: 10
                        }}
                    >
                        {children}
                    </motion.div>
                </Box>
            )}
        </Box>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index) {
    return {
        id: `vertical-tab-${index}`,
        'aria-controls': `vertical-tabpanel-${index}`,
    };
}

export default function VerticalTabs() {
    const smallScreen = useMediaQuery("(max-width: 900px)");

    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Box
            sx={{
                flexGrow: 1,
                bgcolor: "var(--black2)", display: 'flex',
                mx: { xs: 0, md: 10 }, p: 1,
                borderRadius: '5px',
                flexDirection: { xs: 'column', md: 'row' }, minHeight: '22rem'
            }}
        >
            <Tabs
                scrollButtons
                orientation={smallScreen ? "horizontal" : "vertical"}
                variant="scrollable"
                value={value}
                onChange={handleChange}
                aria-label="Work experience"
                TabIndicatorProps={{ style: { background: "#fff" } }}
                sx={{
                    borderRight: 1, borderColor: "var(--black3)", '.MuiTabs-indicator': {
                        left: 0
                    },
                    [`& .${tabsClasses.scrollButtons}`]: {
                        '&.Mui-disabled': { opacity: 0.3 },
                        '&.MuiTabs-scrollButtons': {
                            color: 'white'
                        },
                    },
                }}
            >
                {experienceData.map((job, index) => (
                    <StyledTab key={job.tab} label={job.tab} {...a11yProps(index)} />
                ))}
            </Tabs>

            {experienceData.map((job, index) => (
                <TabPanel key={job.tab} value={value} index={index}>
                    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                        <Typography sx={{ fontFamily: 'inherit' }} variant="h6" color="var(--white1)">
                            {job.role} <span style={{ color: "var(--green3)" }}>@ {job.company}</span>
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, flexShrink: 0 }}>
                            {job.links.map((link) => (
                                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}>
                                    <FaRegShareSquare className='icon' color='white' style={{ fontSize: '20px' }} />
                                </a>
                            ))}
                        </Box>
                    </Box>
                    <Typography sx={{ fontFamily: 'inherit', mt: 0.5 }} color="var(--white2)">
                        {job.dates}{job.location ? ` · ${job.location}` : ''}
                    </Typography>
                    <Box sx={{ my: 3 }}>
                        <ul style={{ color: "var(--white3)", listStyleType: 'square' }}>
                            {job.bullets.map((bullet, i) => (
                                <li key={i} style={{ marginBottom: '0.5rem' }}>{bullet}</li>
                            ))}
                        </ul>
                    </Box>
                </TabPanel>
            ))}
        </Box>
    );
}
