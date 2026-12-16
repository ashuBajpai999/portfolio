import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import { Fragment } from "react";
import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import About from "./Modules/About";
import Home from "./Modules/Home";
import ProjectDetails from "./Modules/ProjectDetails";
import Qualification from "./Modules/Qualification";
import Skills from "./Modules/Skills";

function App() {
  return (
    <Fragment>
      <Grid container className="main">
        <Grid size={{ md: 12, xs: 12, sm: 12 }}>
          <Header />
        </Grid>
        <Grid size={{ md: 12, xs: 12, sm: 12 }}>
          <Home />
        </Grid>
      </Grid>
      <About />
      <ProjectDetails />
      <Qualification />
      <Skills />
      <Footer />
    </Fragment>
  );
}

export default App;
