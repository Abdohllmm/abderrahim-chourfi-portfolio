import { Code, Database, Cloud, Wrench, Globe } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: "Langages",
      skills: ["Java", "C++", "Python", "SQL", "HTML", "CSS", "JavaScript"]
    },
    {
      icon: Wrench,
      title: "Frameworks",
      skills: ["Spring Boot", "JEE"]
    },
    {
      icon: Database,
      title: "Bases de Données",
      skills: ["Oracle", "MySQL"]
    },
    {
      icon: Cloud,
      title: "DevOps & Cloud",
      skills: ["Git", "Jenkins", "Azure", "Docker", "Kubernetes", "Terraform", "Ansible"]
    },
    {
      icon: Globe,
      title: "Langues",
      skills: [
        { name: "Arabe", level: "Langue maternelle" },
        { name: "Français", level: "Courant" },
        { name: "Anglais", level: "Avancé" }
      ]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container-custom">
        <h2 className="fade-in text-center mb-4">
          <span className="text-gradient">Compétences</span>
        </h2>
        <p className="fade-in-delay-1 text-center text-lg mb-12" style={{ color: 'hsl(var(--muted-foreground))' }}>
          Technologies et outils maîtrisés
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="card-professional fade-in-delay-2"
            >
              <div 
                className="w-14 h-14 mb-4 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--gradient-primary)' }}
              >
                <category.icon size={28} style={{ color: 'white' }} />
              </div>
              
              <h3 className="text-xl mb-4">{category.title}</h3>
              
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  typeof skill === 'string' ? (
                    <div 
                      key={skillIndex}
                      className="px-4 py-2 rounded-lg"
                      style={{ background: 'hsl(var(--secondary))' }}
                    >
                      {skill}
                    </div>
                  ) : (
                    <div 
                      key={skillIndex}
                      className="px-4 py-2 rounded-lg"
                      style={{ background: 'hsl(var(--secondary))' }}
                    >
                      <div className="font-medium">{skill.name}</div>
                      <div className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        {skill.level}
                      </div>
                    </div>
                  )
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
