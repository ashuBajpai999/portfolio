import { Box, Typography } from "@mui/material";

import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";

import "../Assets/CSS/Skills.css";

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    icon: <CodeRoundedIcon />,
    skills: [
      { name: "React.js", percentage: 90 },
      { name: "JavaScript", percentage: 90 },
      { name: "HTML5", percentage: 95 },
      { name: "CSS3", percentage: 90 },
      { name: "Redux Toolkit", percentage: 85 },
      { name: "React Router", percentage: 85 },
      { name: "Material UI", percentage: 90 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: <StorageRoundedIcon />,
    skills: [
      { name: "C#", percentage: 90 },
      { name: "ASP.NET Core", percentage: 90 },
      { name: ".NET Framework", percentage: 90 },
      { name: "Java (Basic)", percentage: 65 },
      { name: "Java Advanced (Basic)", percentage: 55 },
    ],
  },
  {
    id: "database",
    title: "Database & Services",
    icon: <DataObjectRoundedIcon />,
    skills: [
      { name: "PostgreSQL", percentage: 85 },
      { name: "FirebirdSQL", percentage: 85 },
      { name: "Firebase", percentage: 50 },
      { name: "Redis", percentage: 75 },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    icon: <BuildRoundedIcon />,
    skills: [
      { name: "Git", percentage: 90 },
      { name: "GitHub", percentage: 90 },
      { name: "TortoiseSVN", percentage: 85 },
      { name: "Postman", percentage: 90 },
      { name: "DBeaver", percentage: 75 },
      { name: "Nginx", percentage: 55 },
      { name: "Visual Studio", percentage: 90 },
      { name: "VS Code", percentage: 90 },
    ],
  },
];

const Skills = () => {
  return (
    <Box component="section" id="skills" className="skills-section">
      <Box className="skills-container">
        {/* Section Heading */}
        <Box className="skills-heading">
          <Typography className="skills-eyebrow">
            <span />
            TECHNICAL TOOLKIT
          </Typography>

          <Typography component="h2" className="skills-title">
            Skills & <span>Technologies</span>
          </Typography>

          <Typography className="skills-subtitle">
            Tools and technologies I use to build modern web applications.
          </Typography>
        </Box>

        {/* Skills Grid */}
        <Box className="skills-grid">
          {skillCategories.map((category) => (
            <Box className="skill-category-card" key={category.id}>
              {/* Left Icon Area */}
              <Box className="skill-category-icon">{category.icon}</Box>

              {/* Vertical Separator */}
              <Box className="skill-category-divider" />

              {/* Right Skills Area */}
              <Box className="skill-category-content">
                <Typography component="h3" className="skill-category-title">
                  {category.title}
                </Typography>

                <Box className="individual-skills">
                  {category.skills.map((skill) => (
                    <Box className="individual-skill" key={skill.name}>
                      <Box className="individual-skill-info">
                        <Typography className="individual-skill-name">
                          {skill.name}
                        </Typography>

                        <Typography className="individual-skill-percentage">
                          {skill.percentage}%
                        </Typography>
                      </Box>

                      <Box className="skill-progress-track">
                        <Box
                          className="skill-progress-fill"
                          style={{
                            width: `${skill.percentage}%`,
                          }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Skills;
