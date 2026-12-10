import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Reveal from "../Reveal"

const highlights = [
    'GPA 3.5 · Turkey Merit Scholarship holder',
    'Graduation project supported by TÜBİTAK 2209‑B: an AI question answering system using OCR and a fine‑tuned BERTurk model (97.5% classification accuracy)',
    'Contributor at the 6th East Marmara International Project Market 2024',
    'Erasmus+ internship recipient: 3 months at MetalMaker 3D in Krakow, Poland',
];

export default function Education() {
    return (
        <Reveal>
            <Box sx={{
                bgcolor: "var(--black2)",
                border: '1px solid var(--black3)',
                borderRadius: '10px',
                mx: { xs: 1, md: 10 },
                p: { xs: 3, md: 4 },
            }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                    <Typography component="h3" sx={{ fontFamily: 'inherit', fontSize: '20px' }} color="var(--white1)">
                        B.S. in Computer Engineering <span style={{ color: "var(--green3)" }}>@ Kocaeli University</span>
                    </Typography>
                    <Typography sx={{ fontFamily: 'inherit' }} color="var(--white2)">Kocaeli, Turkey</Typography>
                </Box>
                <ul style={{ color: "var(--white3)", listStyleType: 'square', marginBottom: 0 }}>
                    {highlights.map((item) => (
                        <li key={item} style={{ marginBottom: '0.5rem' }}>{item}</li>
                    ))}
                </ul>
                <Box sx={{ mt: 1 }}>
                    <a
                        href="https://smart-question-answering.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--green2)", fontSize: '15px' }}
                    >
                        See the graduation project →
                    </a>
                </Box>
            </Box>
        </Reveal>
    )
}
