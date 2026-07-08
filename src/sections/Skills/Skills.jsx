import {
  useMemo,
  useState,
} from "react";

import { AnimatePresence, motion } from "framer-motion";

import Container from "../../components/shared/Container/Container";
import SectionTitle from "../../components/ui/SectionTitle/SectionTitle";

import { skills } from "../../data/skills";

import SkillCard from "./SkillCard";
import SkillsFilter from "./SkillsFilter";
import SkillsStats from "./SkillsStats";

const Skills = () => {
  const [
    activeCategory,
    setActiveCategory,
  ] = useState("programming");



  const filteredSkills = useMemo(() => {
    return skills.filter(
      (skill) =>
        skill.category ===
        activeCategory
    );
  }, [activeCategory]);

  return (

    <section
      id="skills"
      className="section bg-radial w-full max-w-[1400px] mx-auto h-auto overflow-visible px-0"
    >
      <Container>
        <div className="w-full h-auto overflow-visible px-8 sm:px-[2rem]">
          <SectionTitle
            subtitle="Expertise"
            title="Skills & Technologies"
          />

          <SkillsFilter
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />

          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid grid-cols-1 gap-8 w-full md:grid-cols-2 lg:grid-cols-3 auto-rows-fr"
            >
              {filteredSkills.map((skill) => (
                <SkillCard key={skill.id} {...skill} />
              ))}
            </motion.div>
          </AnimatePresence>

          <SkillsStats />

        </div>
      </Container>
    </section>
  );
};


export default Skills;

