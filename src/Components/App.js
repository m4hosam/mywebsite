import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Navbar from "./Navbar/Navbar"
import Bio from "./Bio/Bio"
import Impact from "./Impact/Impact"
import Experience from "./Experience/Experience"
import Skills from "./Skills/Skills"
import Projects from "./Projects/Projects"
import Education from "./Education/Education"
import Divider from "./Header"
import About from "./About/About"
import Footer from "./Footer"
import Reveal from "./Reveal"
import React from "react"
import { MotionConfig } from "framer-motion"


function App() {
  return (
    // Respect the visitor's "reduce motion" system setting for every animation.
    <MotionConfig reducedMotion="user">
      <Container fixed>
        <Navbar />
        <Bio />
        <Impact />

        <Box id="about" sx={{ pt: 1 }}>
          <Reveal>
            <Divider label="About Me" />
            <About />
          </Reveal>
        </Box>

        <Box id="experience" sx={{ pt: 1, mb: 10 }}>
          <Reveal>
            <Divider label="Experience" />
            <Experience />
          </Reveal>
        </Box>

        <Box id="skills" sx={{ pt: 1, mb: 10 }}>
          <Reveal>
            <Divider label="Skills" />
          </Reveal>
          <Skills />
        </Box>

        <Projects />

        <Box id="education" sx={{ pt: 1, mb: 10 }}>
          <Reveal>
            <Divider label="Education" />
          </Reveal>
          <Education />
        </Box>

      </Container>
      <Footer />
    </MotionConfig>
  )
}

export default App;
