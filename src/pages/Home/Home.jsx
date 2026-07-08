import Navbar from "../../components/navigation/Navbar/Navbar";

import Hero from "../../sections/Hero/Hero";
import About from "../../sections/About/About";
import Skills from "../../sections/Skills/Skills";
import Services from "../../sections/Services/Services";
import Experience from "../../sections/Experience/Experience";
import Projects from "../../sections/Projects/Projects";
import Blog from "../../sections/Blog/Blog";
import Contact from "../../sections/Contact/Contact";
import Footer from "../../sections/Footer/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <Projects />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;