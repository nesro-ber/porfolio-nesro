import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Server, Cloud } from "lucide-react";
import { SiReact, SiJavascript, SiPython, SiFirebase, SiGit, SiTailwindcss, SiTypescript, SiHtml5, SiCss3 } from "react-icons/si";

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { icon: SiHtml5, name: "HTML", color: "#E34F26", delay: 0 },
    { icon: SiCss3, name: "CSS", color: "#1572B6", delay: 0.1 },
    { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E", delay: 0.2 },
    { icon: SiPython, name: "Python", color: "#3776AB", delay: 0.3 },
    { icon: SiReact, name: "React", color: "#61DAFB", delay: 0.4 },
    { icon: SiTypescript, name: "TypeScript", color: "#3178C6", delay: 0.5 },
    { icon: SiTailwindcss, name: "Tailwind CSS", color: "#06B6D4", delay: 0.6 },
    { icon: SiFirebase, name: "Firebase", color: "#FFCA28", delay: 0.7 },
    { icon: Code, name: "SQL", color: "#336791", delay: 0.8 },
    { icon: SiGit, name: "Git/GitHub", color: "#F05032", delay: 0.9 },
    { icon: Code, name: "React Native", color: "#61DAFB", delay: 1.0 },
  ];

  const categories = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Creating responsive, interactive user interfaces with modern frameworks and best practices",
      delay: 0,
    },
    {
      icon: Server,
      title: "Backend Development", 
      description: "Building scalable APIs and server-side applications with robust architecture",
      delay: 0.2,
    },
  ];

  return (
    <section id="skills" className="py-20 bg-primary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Skills & Technologies</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-16">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: skill.delay }}
                  whileHover={{ scale: 1.1, y: -10 }}
                  className="skill-badge glass-effect p-4 rounded-xl text-center cursor-pointer border border-accent/20 hover:border-accent/50 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ rotateY: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <IconComponent 
                      className="w-10 h-10 mb-3 mx-auto transition-colors duration-300" 
                      style={{ color: skill.color }}
                    />
                  </motion.div>
                  <h4 className="font-medium text-sm">{skill.name}</h4>
                </motion.div>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.8, delay: category.delay }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{category.title}</h3>
                  <p className="text-muted-foreground">{category.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
