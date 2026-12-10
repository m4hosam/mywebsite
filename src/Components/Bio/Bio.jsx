import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TagSphere from "./TagSphere"
import { motion, useReducedMotion } from "framer-motion"
import Typewriter from 'typewriter-effect';

const roles = [
    'Full Stack Software Engineer',
    'Angular & .NET Developer',
    'Founder of Asnafak',
]

function Role() {
    const reduceMotion = useReducedMotion();
    const style = { marginBottom: '1rem', fontSize: { xs: "18px", lg: '21px' }, minHeight: '1.6em' };

    if (reduceMotion) {
        return <Typography sx={style} variant="h5" color="var(--green1)">{roles[0]}</Typography>;
    }
    return (
        <Typography component="div" sx={style} variant="h5" color="var(--green1)">
            <Typewriter
                options={{
                    strings: roles,
                    autoStart: true,
                    loop: true,
                    delay: 45,
                    deleteSpeed: 25,
                    pauseFor: 2500,
                }}
            />
        </Typography>
    );
}


export default function Bio() {
    const bio = `I build government-sector web platforms with Angular and .NET at 3Pillars,
                and I'm the founder of Asnafak, a multi-tenant SaaS for small businesses.
                I deliver secure, reliable systems end to end, from database design to cloud deployment.`

    const ctaStyle = {
        px: 3,
        textTransform: 'none',
        fontFamily: 'inherit',
        fontSize: '15px',
    }


    return (
        <Box sx={{
            display: 'flex', flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-around', alignItems: 'center'

        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >

                <TagSphere />
            </motion.div>
            <Box
                component={motion.div}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
                sx={{ width: { xs: '90%', md: '40%' }, mt: { xs: 7, md: 0 } }}
            >
                <Typography variant="h5" color="var(--green3)">Hi, I'm</Typography>
                <Typography component="h1" sx={{
                    fontSize: { xs: '35px', sm: '40px' },
                    background: "-webkit-linear-gradient(45deg, #11999e 30%, #cbf3f0 90%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                }}>
                    Mohamed Hosam
                </Typography>
                <Role />
                <Typography variant="h8" color="var(--white3)">{bio}</Typography>
                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                    <Button href="#experience" variant="contained" sx={{
                        ...ctaStyle,
                        color: "white", backgroundColor: "var(--green3)",
                        ':hover': { bgcolor: "var(--green2)", color: "var(--black3)" }
                    }}>
                        View Experience
                    </Button>
                    <Button href="mailto:mohamedhosaam154@gmail.com" variant="outlined" sx={{
                        ...ctaStyle,
                        color: "var(--white1)", borderColor: "var(--green3)",
                        ':hover': { borderColor: "var(--green2)", bgcolor: "var(--black4)" }
                    }}>
                        Contact Me
                    </Button>
                </Stack>
            </Box>

        </Box >

    )
}
