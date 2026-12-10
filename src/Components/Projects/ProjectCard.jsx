import * as React from 'react';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import Reveal from "../Reveal"
import Chip from '@mui/material/Chip';
import { FaRegShareSquare } from "react-icons/fa";
import { AiFillGithub } from "react-icons/ai";
import './styles.css'

function Skill(props) {
    return (
        <Chip label={props.label} sx={{
            color: "var(--white1)",
            bgcolor: "var(--black5)", mr: 1
        }} />

    )
}



export default function ProjectCard(props) {
    const smallScreen = useMediaQuery("(max-width: 900px)");

    return (
        <Reveal style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <Box sx={{
            display: 'flex', flexDirection: { xs: 'column', md: props.flexDirection },
            mb: 10, justifyContent: 'center', maxWidth: { xs: '95%', md: '100%' },
            alignItems: 'center'
        }}>
            {/* Text Card Details Section */}
            <Box sx={{
                bgcolor: "var(--black2)", width: { xs: '81%', md: '50%' },
                mx: { xs: 0, md: 5 }, px: 4, pt: 4, pb: 2, borderRadius: '10px',
                position: 'relative',
                border: '1px solid var(--black3)',
                transition: 'transform 0.3s ease-out, box-shadow 0.3s ease-out, border-color 0.3s ease-out',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: 'var(--black4)',
                    boxShadow: '0 14px 30px rgba(0, 0, 0, 0.5)',
                },
                '@media (prefers-reduced-motion: reduce)': {
                    transition: 'none',
                    '&:hover': { transform: 'none' },
                },
            }}>
                {/* On small screen show transparent Image background */}
                {smallScreen ?
                    <a href={props.data.preview} target="_blank" rel="noopener noreferrer" aria-label={`Open ${props.data.title}`}>
                        <img src={props.data.image} alt={props.data.title} className='projectImage' />
                    </a>
                    : null}

                <Typography variant="h7" color="var(--white2)">{props.data.projectType}</Typography>
                <Typography sx={{ fontSize: { xs: "19px", lg: '21px' } }} variant="h5" color="var(--white1)">{props.data.title}</Typography>
                <a href={props.data.preview} target="_blank" rel="noopener noreferrer" aria-label={`Open ${props.data.title}`}>
                    <FaRegShareSquare className='icon' color='white' style={{ fontSize: '20px', position: 'absolute', right: 40, top: 32 }} />
                </a>
                {props.data.github ?
                    <a href={props.data.github} target="_blank" rel="noopener noreferrer" aria-label={`${props.data.title} source code on GitHub`}>
                        <AiFillGithub className='icon' color='white' style={{ fontSize: '20px', position: 'absolute', right: 80, top: 32 }} />
                    </a>
                    : null}
                <Box sx={{ my: 5 }}>
                    <ul style={{ color: "var(--white3)", listStyleType: 'square' }}>
                        {props.data.description.map((item, index) =>
                            <li key={index}>{item}</li>
                        )}

                    </ul>
                </Box>
                <Tabs
                    variant="scrollable"
                    scrollButtons="auto"
                    aria-label={`${props.data.title} technologies`}
                    value={false}
                    sx={{
                        [`& .${tabsClasses.scrollButtons}`]: {
                            '&.Mui-disabled': { opacity: 0.3 },
                            '&.MuiTabs-scrollButtons': {
                                color: 'white'
                            },
                        },
                    }}
                >
                    {props.data.skills.map((item, index) =>
                        <Skill label={item} key={index} />
                    )}

                </Tabs>
            </Box>
            {/* Right or left Part (Image Section) */}
            {!smallScreen ?
                <Box sx={{ width: '30%', my: 6 }}>
                    <a href={props.data.preview} target="_blank" rel="noopener noreferrer" aria-label={`Open ${props.data.title}`}>
                        <Box sx={{
                            overflow: 'hidden',
                            borderRadius: '10px',
                            lineHeight: 0,
                            border: '1px solid var(--black3)',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                            '& img': {
                                width: '100%',
                                transition: 'transform 0.5s ease-out, opacity 0.5s ease-out',
                                opacity: 0.85,
                            },
                            '&:hover img': { transform: 'scale(1.06)', opacity: 1 },
                            '@media (prefers-reduced-motion: reduce)': {
                                '& img': { transition: 'none' },
                                '&:hover img': { transform: 'none' },
                            },
                        }}>
                            <img src={props.data.image} alt={`${props.data.title} screenshot`} />
                        </Box>
                    </a>
                </Box>

                : null
            }

        </Box>
        </Reveal>
    );
}
