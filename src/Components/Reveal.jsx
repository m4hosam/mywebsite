import React from 'react'
import { motion } from "framer-motion"

// Fades content in with a small upward movement the first time it scrolls into view.
export default function Reveal({ children, delay = 0, y = 24, style }) {
    return (
        <motion.div
            style={style}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: "easeOut", delay }}
        >
            {children}
        </motion.div>
    )
}
