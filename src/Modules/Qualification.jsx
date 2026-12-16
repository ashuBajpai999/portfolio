import { Box, Typography } from "@mui/material";

import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded";
import HistoryEduRoundedIcon from "@mui/icons-material/HistoryEduRounded";

import "../Assets/CSS/Qualification.css";

const qualifications = [
  {
    id: 1,
    icon: <SchoolRoundedIcon />,
    degree: "Post Graduation (MCA)",
    college: "Dr. VSICS, Kanpur",
    year: "2021 - 2023",
    badge: "PG",
  },
  {
    id: 2,
    icon: <SchoolRoundedIcon />,
    degree: "Graduation (BCA)",
    college: "Dr. VSICS, Kanpur",
    year: "2018 - 2021",
    badge: "UG",
  },
  {
    id: 3,
    icon: <MenuBookRoundedIcon />,
    degree: "Intermediate",
    college: "B.N.S.D Inter College",
    year: "2016 - 2018",
    badge: "12th",
  },
  {
    id: 4,
    icon: <AccountBalanceRoundedIcon />,
    degree: "High School",
    college: "B.N.S.D Inter College",
    year: "2014 - 2016",
    badge: "10th",
  },
];

const Qualification = () => {
  return (
    <Box
      component="section"
      id="qualification"
      className="qualification-section"
    >
      <Box className="qualification-container">
        <Box className="qualification-heading">
          <Typography className="qualification-eyebrow">
            <span /> EDUCATION JOURNEY
          </Typography>

          <Typography component="h2" className="qualification-title">
            My <span>Qualification</span>
          </Typography>

          <Typography className="qualification-subtitle">
            My academic journey and educational achievements.
          </Typography>
        </Box>

        <Box className="qualification-timeline">
          <Box className="timeline-line" />

          {qualifications.map((item) => (
            <Box className="qualification-item" key={item.id}>
              <Box className="timeline-node">
                <span />
              </Box>

              <Box className="qualification-card">
                <Box className="qualification-icon">{item.icon}</Box>

                <Typography className="qualification-degree">
                  {item.degree}
                </Typography>

                <Typography className="qualification-college">
                  {item.college}
                </Typography>

                <Typography className="qualification-year">
                  {item.year}
                </Typography>

                <Box className="qualification-badge">{item.badge}</Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Qualification;
