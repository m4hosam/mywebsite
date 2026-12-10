import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { motion } from "framer-motion"
import personalImg from '../assets/photoID.png'


function Span(props) {
    return (
        <span style={{ fontSize: '17px', color: "var(--green3)" }}>
            {props.text}
        </span>

    )
}



export default function About() {


    return (
        <Box sx={{
            display: 'flex', flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-evenly', alignItems: 'center',
            mb: 10
        }} >

            <Box sx={{ width: { xs: '90%', md: '40%' } }}>
                <Typography sx={{ fontFamily: 'inherit', fontSize: '17px', mb: 1 }} color="var(--white3)">
                    I'm Mohamed Hosam, a Full Stack Software Engineer and Computer Engineering
                    graduate of Kocaeli University. At 3Pillars Digitalization Company, I build
                    and maintain web applications for Saudi government-sector projects, from REST
                    APIs and database work to feature-based frontends.
                </Typography>
                <Typography sx={{ fontFamily: 'inherit', fontSize: '17px', mb: 1 }} color="var(--white3)">
                    I work across the stack with <Span text="Angular" />, <Span text="TypeScript" />,{' '}
                    <Span text="C# / .NET" />, <Span text="SQL Server" />, <Span text="React" />,{' '}
                    <Span text="NestJS" />, <Span text="PostgreSQL" /> and <Span text="Docker" />.
                    As the founder of Asnafak, I also own a multi-tenant SaaS product end to end:
                    tenant isolation with row-level security, safe inventory and checkout flows,
                    cloud deployment, and automated backups.
                </Typography>

                <Typography sx={{ fontFamily: 'inherit', fontSize: '17px', mb: 1 }} color="var(--white3)">
                    Earlier, I led a team of interns on an Erasmus+ internship in Poland and built a
                    TÜBİTAK-supported AI question answering system for my graduation project. I speak
                    Arabic, English, and Turkish, and I enjoy turning business requirements into
                    clean, dependable software.
                </Typography>

            </Box>


            <motion.div
                style={{ height: '320px', borderRadius: '7px' }}
                initial={{ opacity: '0', rotate: 320, scale: 0 }}
                animate={{ opacity: '0.7', rotate: 360, scale: 1 }}
                whileHover={{
                    scale: 1.05,
                    opacity: '1',
                    x: -10,
                    boxShadow: "10px 10px 10px rgba(105, 105,105, 0.3)",
                    transition: { duration: .5 },
                }}

                transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20
                }}
            >

                <img src={personalImg} alt='Mohamed Hosam' style={{ width: '20rem', borderRadius: '7px' }} />
            </motion.div>

        </Box>

    )
}
