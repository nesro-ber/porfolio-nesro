import { motion } from "framer-motion";
import { Code, Database, Smartphone, Globe, Palette, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/use-language";

export default function SkillsSection() {
  const { t } = useLanguage();

  const frontendSkills = ["HTML/CSS", "JavaScript", "React", "TypeScript"];
  const backendSkills = ["Python", "Firebase", "SQL", "Git/GitHub"];
  const mobileSkills = ["React Native"];

  const skillCategories = [
    {
      icon: Code,
      title: t("skills.frontend"),
      description: t("skills.frontend.desc"),
      skills: frontendSkills,
      color: "text-blue-500"
    },
    {
      icon: Database,
      title: t("skills.backend"),
      description: t("skills.backend.desc"),
      skills: backendSkills,
      color: "text-green-500"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
            Skills
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("skills.title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t("skills.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card h-full hover:shadow-xl transition-all duration-300">
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4`}>
                    <category.icon className={`w-8 h-8 ${category.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{category.title}</CardTitle>
                  <CardDescription className="text-base">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.2 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Badge variant="outline" className="text-sm py-1 px-3 border-accent/20 hover:border-accent hover:bg-accent/10 transition-colors">
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Mobile Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="glass-card hover:shadow-xl transition-all duration-300">
            <CardHeader className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-purple-500" />
              </div>
              <CardTitle className="text-2xl">Mobile Development</CardTitle>
              <CardDescription className="text-base">
                Building cross-platform mobile applications with modern frameworks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 justify-center">
                {mobileSkills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 + skillIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Badge variant="outline" className="text-sm py-1 px-3 border-accent/20 hover:border-accent hover:bg-accent/10 transition-colors">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}