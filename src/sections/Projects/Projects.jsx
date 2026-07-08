import { useState } from "react";
import Container from "../../components/shared/Container/Container";
import SectionTitle from "../../components/ui/SectionTitle/SectionTitle";
import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";
import ProjectModal from "./ProjectModal";
import FeaturedProject from "./FeaturedProject";

const Projects = () => {
  const filteredProjects = projects;
  const [selectedProject, setSelectedProject] = useState(null);
  const featured = projects.find((project) => project.featured);

  return (
    <section id="projects" className="section">
      <Container>
        <SectionTitle subtitle="Projects" title="Featured Projects" />

        <FeaturedProject project={featured} />

        <ProjectFilter />

        <div className="grid gap-5 sm:gap-8 sm:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              openModal={setSelectedProject}
            />
          ))}
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Container>
    </section>
  );
};

export default Projects;
