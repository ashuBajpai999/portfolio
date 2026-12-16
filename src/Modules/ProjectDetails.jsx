import { Box, Typography, Card, CardMedia, Chip } from "@mui/material";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";

import "../Assets/CSS/Projects.css";

import AshutoshCard from "../Assets/Images/AshutoshCard.webp";
import FitnessCard from "../Assets/Images/FitnessClub.webp";
import MygstCafeCard from "../Assets/Images/myGSTcafe.webp";

const projects = [
  {
    id: "mygst",
    image: MygstCafeCard,
    title: "myGSTcafe",
    category: "Web Application",
    description:
      "Offline GST return filing software that simplifies GST calculations, Excel data uploads and one-click reconciliation.",
    technologies: ["React JS", "JavaScript", "Material UI"],
    link: "https://books.mygstcafe.com/",
  },
  {
    id: "fitness",
    image: FitnessCard,
    title: "Fitness Club",
    category: "Responsive Website",
    description:
      "A modern fitness and gym website featuring energetic visuals, responsive layouts and user-friendly navigation.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    link: "https://ashubajpai999.github.io/fitnessClub/",
  },
  {
    id: "portfolio",
    image: AshutoshCard,
    title: "Portfolio",
    category: "Personal Portfolio",
    description:
      "A personal portfolio showcasing modern UI design, responsive layouts, animations and interactive experiences.",
    technologies: ["React JS", "MUI", "CSS3"],
    link: "https://ashubajpai999.github.io/portfolio/",
  },
];

const ProjectDetails = () => {
  return (
    <Box component="section" id="project" className="projects-section">
      <Box className="projects-container">
        {/* Section Heading */}
        <Box className="projects-heading">
          <Typography className="projects-eyebrow">
            <span />
            SELECTED WORK
          </Typography>

          <Typography component="h2" className="projects-title">
            Projects <span>That I've Built</span>
          </Typography>

          <Typography className="projects-subtitle">
            A showcase of my selected work and practical web experiences.
          </Typography>
        </Box>

        {/* Project Cards */}
        <Box className="projects-grid">
          {projects.map((project) => (
            <Card className="project-card" key={project.id}>
              <Box className="project-image-wrapper">
                <CardMedia
                  component="img"
                  image={project.image}
                  alt={project.title}
                  className="project-image"
                />

                <Box className="project-image-overlay" />
              </Box>

              <Box className="project-card-content">
                <Box className="project-category">
                  <CodeRoundedIcon />
                  <Typography>{project.category}</Typography>
                </Box>

                <Typography component="h3" className="project-card-title">
                  {project.title}
                </Typography>

                <Typography className="project-description">
                  {project.description}
                </Typography>

                <Box className="project-technologies">
                  {project.technologies.map((technology) => (
                    <Chip
                      key={technology}
                      label={technology}
                      className="project-tech-chip"
                    />
                  ))}
                </Box>

                <Box
                  component="a"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  aria-label={`View ${project.title} project`}
                >
                  View Project
                  <LaunchRoundedIcon />
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default ProjectDetails;
