import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Reveal from "../Reveal"

const skillGroups = [
    {
        title: 'Frontend',
        skills: ['Angular', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind CSS', 'Material UI'],
    },
    {
        title: 'Backend',
        skills: ['C#', 'ASP.NET Core (.NET 8)', 'Entity Framework Core', 'NestJS', 'Node.js', 'Express', 'REST APIs', 'Python'],
    },
    {
        title: 'Databases',
        skills: ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'Stored Procedures', 'Row-Level Security', 'TypeORM', 'Prisma'],
    },
    {
        title: 'Cloud, DevOps & Tools',
        skills: ['Docker', 'GitHub Actions', 'CI/CD', 'Google Cloud', 'Cloudflare Workers & R2', 'Render', 'Sentry', 'Git', 'Scrum'],
    },
];

export default function Skills() {
    return (
        <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 3,
            mx: { xs: 1, md: 10 },
        }}>
            {skillGroups.map((group, index) => (
                <Reveal key={group.title} delay={index * 0.08} style={{ height: '100%' }}>
                    <Box sx={{
                        height: '100%',
                        boxSizing: 'border-box',
                        bgcolor: "var(--black2)",
                        border: '1px solid var(--black3)',
                        borderRadius: '10px',
                        p: 3,
                    }}>
                        <Typography component="h3" sx={{ fontFamily: 'inherit', fontSize: '18px', color: "var(--green2)", mb: 2 }}>
                            {group.title}
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {group.skills.map((skill) => (
                                <Chip key={skill} label={skill} sx={{
                                    fontFamily: 'inherit',
                                    color: "var(--white1)",
                                    bgcolor: "var(--black3)",
                                    border: '1px solid var(--black4)',
                                }} />
                            ))}
                        </Box>
                    </Box>
                </Reveal>
            ))}
        </Box>
    )
}
