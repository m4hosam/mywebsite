import React, { useEffect } from "react";
import TagCloud from "TagCloud";
import logo from "../assets/m4h.png";
import useMediaQuery from '@mui/material/useMediaQuery';
import "./sphereStyles.css";

export default function TextShpere() {
    const smallScreen = useMediaQuery("(max-width: 900px)");
    const redius = !smallScreen ? 250 : 180
    // Animation settings for Text Cloud
    useEffect(() => {
        function createSphere() {
            const container = ".tagcloudContainer";
            const texts = [
                "Angular",
                "TypeScript",
                "C#",
                ".NET",
                "SQL Server",
                "PostgreSQL",
                "NestJS",
                "React",
                "Next.js",
                "Node.js",
                "Docker",
                "CI/CD",
                "Python",
                "Git",
                "Scrum",
            ];

            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const options = {
                radius: redius,
                maxSpeed: reduceMotion ? "slow" : "normal",
                initSpeed: reduceMotion ? "slow" : "normal",
                direction: 135,
                keep: true,
            };

            TagCloud(container, texts, options);
        }
        for (let item of document.querySelectorAll('.tagcloud')) {
            item.remove();
        }
        createSphere();
    }, [redius]);


    return (
        <>
            <div className="text-shpere">
                {/* span tag className must be "tagcloud"  */}
                <img className="logo" src={logo} alt="logo" />
                <span className="tagcloudContainer"></span>
            </div>
        </>
    );
};



