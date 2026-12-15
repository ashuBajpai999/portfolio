import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import LightbulbRoundedIcon from "@mui/icons-material/LightbulbRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import { Box, Stack, Typography } from "@mui/material";
import { useState } from "react";
import "../Assets/CSS/About.css";

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const strengths = [
    {
      icon: <CodeRoundedIcon />,
      title: "Clean Code",
      description: "Reusable and maintainable solutions",
    },
    {
      icon: <LightbulbRoundedIcon />,
      title: "Problem Solving",
      description: "Practical solutions to complex problems",
    },
    {
      icon: <GroupsRoundedIcon />,
      title: "Team Collaboration",
      description: "Building better products together",
    },
    {
      icon: <TrendingUpRoundedIcon />,
      title: "Continuous Learning",
      description: "Always improving and exploring",
    },
  ];

  const focusItems = [
    "Scalable web applications",
    "Clean and reusable architecture",
    "Performance optimization",
    "Modern user interfaces",
  ];

  return (
    <Box component="section" id="about" className="about-section">
      <Box className="about-container">
        {/* Section Heading */}
        <Box className="about-heading">
          <Typography className="about-eyebrow">
            <span />
            ABOUT ME
          </Typography>

          <Typography component="h2" className="about-title">
            Building Scalable
            <span> Web Solutions</span>
          </Typography>
        </Box>

        {/* Main About Content */}
        <Box className="about-main">
          {/* LEFT */}
          <Box className="about-content">
            <Typography className="about-description">
              Hello! I’m <span>Ashutosh Bajpai</span>, a passionate Web
              Application Developer from <span>Unnao, Uttar Pradesh</span>,
              focused on building modern, responsive and user-friendly web
              applications.
            </Typography>

            <Typography className="about-description">
              Since <span>March 2023</span>, I’ve been working at{" "}
              <span>Opticodes Technologies Private Limited</span>, where I
              develop interactive interfaces using{" "}
              <span>React JS, JavaScript, HTML5, CSS3</span> and{" "}
              <span>Material UI</span>.
            </Typography>

            <Typography className="about-description">
              I work with <span>React Hooks</span> for component state and side
              effects, integrate <span>RESTful APIs</span>, and contribute to
              backend development using <span>C# and .NET</span>. My database
              experience includes <span>PostgreSQL</span> and{" "}
              <span>FirebirdSQL</span>.
            </Typography>

            <Typography
              className={`about-description about-expandable ${isExpanded ? "show" : ""}`}
            >
              I also work with <span>Firebase</span> for real-time functionality
              and lightweight backend services. My regular development workflow
              includes{" "}
              <span>Visual Studio, VS Code, Postman, Git and GitHub</span>.
            </Typography>

            <Typography
              className={`about-description about-expandable ${isExpanded ? "show" : ""}`}
            >
              I enjoy transforming ideas into meaningful digital experiences,
              with particular interest in <span>clean UI development</span>,
              performance, maintainable code and practical problem solving.
            </Typography>

            <Typography
              className={`about-description about-expandable ${isExpanded ? "show" : ""}`}
            >
              My professional goal is to continue growing as a{" "}
              <span>Full Stack Developer</span> while developing deeper
              expertise in{" "}
              <span>backend technologies, scalable architecture </span>
              and <span>cloud-based systems</span>.
            </Typography>
            <Box
              component="button"
              className="about-read-more"
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              {isExpanded ? "Read Less" : "Read More"}
            </Box>
          </Box>

          {/* RIGHT — NO DUPLICATE PHOTO */}
          <Box className="about-visual">
            <Box className="focus-decoration">
              <Box className="focus-orbit-dot focus-dot-one" />
              <Box className="focus-orbit-dot focus-dot-two" />
              <Box className="focus-orbit-dot focus-dot-three" />

              <Typography className="focus-code-symbol">{"</>"}</Typography>

              <Typography className="focus-api-symbol">API</Typography>
            </Box>

            {/* My Focus */}
            <Box className="about-focus-card">
              <Box className="focus-title">
                <DescriptionOutlinedIcon />

                <Typography component="span">My Focus</Typography>
              </Box>

              <Stack className="focus-list">
                {focusItems.map((item) => (
                  <Box className="focus-item" key={item}>
                    <CheckCircleRoundedIcon />

                    <Typography>{item}</Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Box>
        </Box>

        {/* Strengths */}
        <Box className="about-strengths">
          {strengths.map((item) => (
            <Box className="strength-item" key={item.title}>
              <Box className="strength-icon">{item.icon}</Box>

              <Box>
                <Typography className="strength-title">{item.title}</Typography>

                <Typography className="strength-description">
                  {item.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default About;
