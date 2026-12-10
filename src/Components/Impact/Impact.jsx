import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { animate, useInView, useReducedMotion } from "framer-motion"
import Reveal from "../Reveal"

const impactData = [
    { value: 90, suffix: '%', label: 'lower setup cost', context: 'WooCommerce store, freelance' },
    { value: 70, suffix: '%', label: 'faster site performance', context: 'Caching, CDN & image optimization' },
    { value: 5, prefix: '< ', suffix: ' min', label: 'sprue design, down from 3‑5 hours', context: 'Cura plugin, MetalMaker 3D' },
    { value: 97.5, suffix: '%', decimals: 1, label: 'question classification accuracy', context: 'BERTurk graduation project' },
];

function CountUp({ value, decimals = 0, prefix = '', suffix = '' }) {
    const ref = React.useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const reduceMotion = useReducedMotion();
    const [display, setDisplay] = React.useState(reduceMotion ? value : 0);

    React.useEffect(() => {
        if (!inView) return;
        if (reduceMotion) {
            setDisplay(value);
            return;
        }
        const controls = animate(0, value, {
            duration: 1.6,
            ease: "easeOut",
            onUpdate: (latest) => setDisplay(latest),
        });
        return () => controls.stop();
    }, [inView, reduceMotion, value]);

    return (
        <span ref={ref}>
            {prefix}{display.toFixed(decimals)}{suffix}
        </span>
    );
}

export default function Impact() {
    return (
        <Box
            component="section"
            aria-label="Impact highlights"
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
                gap: { xs: 2, md: 3 },
                mx: { xs: 1, md: 10 },
                mt: { xs: 8, md: 6 },
            }}
        >
            {impactData.map((item, index) => (
                <Reveal key={item.label} delay={index * 0.1} style={{ height: '100%' }}>
                    <Box sx={{
                        height: '100%',
                        boxSizing: 'border-box',
                        bgcolor: "var(--black2)",
                        border: '1px solid var(--black3)',
                        borderRadius: '10px',
                        p: { xs: 2, md: 3 },
                        textAlign: 'center',
                    }}>
                        <Typography sx={{
                            fontSize: { xs: '28px', md: '36px' },
                            fontWeight: 600,
                            color: "var(--green2)",
                            fontVariantNumeric: 'tabular-nums',
                        }}>
                            <CountUp {...item} />
                        </Typography>
                        <Typography sx={{ fontFamily: 'inherit', color: "var(--white1)", mt: 0.5 }}>
                            {item.label}
                        </Typography>
                        <Typography sx={{ fontFamily: 'inherit', fontSize: '13px', color: "var(--white3)", mt: 0.5 }}>
                            {item.context}
                        </Typography>
                    </Box>
                </Reveal>
            ))}
        </Box>
    )
}
