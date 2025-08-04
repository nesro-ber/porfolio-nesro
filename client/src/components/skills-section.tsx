import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Server, Cloud } from "lucide-react";
import { SiReact, SiVuedotjs, SiJavascript, SiNodedotjs, SiPython, SiMongodb, SiAmazon, SiDocker, SiGit, SiSass, SiFirebase } from "react-icons/si";

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { icon: SiReact, name: "React", delay: 0 },
    { icon: SiVuedotjs, name: "Vue.js", delay: 0.1 },
    { icon: SiJavascript, name: "JavaScript", delay: 0.2 },
    { icon: SiNodedotjs, name: "Node.js", delay: 0.3 },
    { icon: SiPython, name: "Python", delay: 0.4 },
    { icon: SiMongodb, name: "MongoDB", delay: 0.5 },
    { icon: SiAmazon, name: "AWS", delay: 0.6 },
    { icon: SiDocker, name: "Docker", delay: 0.7 },
    { icon: SiGit, name: "Git", delay: 0.8 },
    { icon: SiSass, name: "Sass", delay: 0.9 },
    { icon: Code, name: "React Native", delay: 1.0 },
    { icon: SiFirebase, name: "Firebase", delay: 1.1 },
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
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      description: "Deploying and managing applications with modern cloud infrastructure and CI/CD",
      delay: 0.4,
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
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.5, delay: skill.delay }}
                  className="skill-badge glass-effect p-6 rounded-xl text-center hover:bg-accent/10 cursor-pointer border border-accent/20"
                >
                  <IconComponent className="w-12 h-12 text-accent mb-3 mx-auto" />
                  <h4 className="font-medium">{skill.name}</h4>
                </motion.div>
              );
            })}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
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
